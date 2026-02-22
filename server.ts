import express from "express";
import { createServer as createViteServer } from "vite";
import session from "express-session";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());
  
  // Mock database for users (in-memory for this example)
  const users: any[] = [];
  const sales: any[] = [];

  app.use(
    session({
      secret: process.env.SESSION_SECRET || "safe-drop-secret",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: true,
        sameSite: "none",
        httpOnly: true,
      },
    })
  );

  // Auth Routes
  app.get("/auth/callback", async (req, res) => {
    const { code } = req.query;
    if (!code) return res.status(400).send("No code provided");

    try {
      const clientId = process.env.GOOGLE_CLIENT_ID;
      const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
      const redirectUri = `${process.env.APP_URL || 'http://localhost:3000'}/auth/callback`;

      const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code: code as string,
          client_id: clientId!,
          client_secret: clientSecret!,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
      });

      const tokens = await tokenResponse.json();
      if (tokens.error) throw new Error(tokens.error_description || tokens.error);

      const userResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      const user = await userResponse.json();

      // Store user in session
      (req.session as any).user = user;

      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', user: ${JSON.stringify(user)} }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("OAuth Error:", error);
      res.status(500).send(`Authentication failed: ${error.message}`);
    }
  });

  app.get("/api/auth/me", (req, res) => {
    res.json({ user: (req.session as any).user || null });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      (req.session as any).user = userWithoutPassword;
      res.json({ success: true, user: userWithoutPassword });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  });

  app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: "User already exists" });
    }
    
    const newUser = { 
      id: Date.now().toString(), 
      email, 
      password, 
      name, 
      given_name: name.split(' ')[0],
      picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
    };
    users.push(newUser);
    
    const { password: _, ...userWithoutPassword } = newUser;
    (req.session as any).user = userWithoutPassword;
    res.json({ success: true, user: userWithoutPassword });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  // Checkout API with Card Validation
  app.post("/api/checkout", async (req, res) => {
    const { cart, checkoutForm, user } = req.body;
    
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const { fullName, address, cardNumber, expiry, cvv } = checkoutForm;

    // 1. Strict Address Validation (Simulated Global Check)
    // In a real production app, we would use Google Places API or Loqate here.
    if (!address || address.length < 10 || !address.includes(' ')) {
      return res.status(400).json({ error: "Invalid shipping address. Please provide a full, valid global address including street, city, and country." });
    }

    // 2. Strict Card Validation (Server-side)
    const total = cart.reduce((sum: number, item: any) => sum + item.price_sell, 0);
    
    // Simulate a "Global Financial Network" check
    // We check if the card is "valid" and has "funds"
    const isCardValid = cardNumber.length >= 13 && cardNumber.length <= 19;
    const isCvvValid = cvv.length >= 3 && cvv.length <= 4;
    
    if (!isCardValid || !isCvvValid) {
      return res.status(400).json({ error: "Financial network rejected the card details. Please check your card information." });
    }

    // Simulate a balance check
    const isBalanceSufficient = Math.random() > 0.15; // 85% success rate for demo

    if (!isBalanceSufficient) {
      return res.status(400).json({ error: "Transaction declined: Insufficient funds or credit limit reached." });
    }

    // Record the sale
    const sale = {
      id: Date.now().toString(),
      user: user.email,
      items: cart.map((p: any) => p.id),
      total,
      profit: cart.reduce((sum: number, item: any) => sum + (item.price_sell - item.price_cost), 0),
      timestamp: new Date().toISOString(),
      shippingAddress: address
    };
    sales.push(sale);

    console.log(`💰 NEW SALE! Total: ₪${total}, Profit: ₪${sale.profit}. User: ${user.email}. Shipping to: ${address}`);
    
    res.json({ 
      success: true, 
      message: "Order verified and payment authorized.",
      orderId: sale.id
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
