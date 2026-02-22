import { Type } from "@google/genai";

export interface Product {
  id: string;
  price_cost: number; // in ILS
  price_sell: number; // in ILS
  rating: number;
  reviews: number;
  image: string;
  translations: {
    [key: string]: {
      name: string;
      description: string;
      category: string;
    };
  };
}

export const LANGUAGES = [
  { code: 'he', name: 'עברית', dir: 'rtl' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'zh', name: '中文', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    price_cost: 18,
    price_sell: 32,
    rating: 4.8,
    reviews: 1250,
    image: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Mini Portable LED Flashlight', description: 'Powerful pocket-sized flashlight with USB charging.', category: 'Electronics' },
      he: { name: 'פנס לד מיני נייד', description: 'פנס כיס עוצמתי עם טעינת USB.', category: 'אלקטרוניקה' },
      ar: { name: 'مصباح LED صغير محمول', description: 'مصباح جيب قوي مع شحن USB.', category: 'إلكترونيات' },
      zh: { name: '迷你便携式LED手电筒', description: '带USB充电功能的强力口袋手电筒。', category: '电子产品' },
      es: { name: 'Mini Linterna LED Portátil', description: 'Potente linterna de bolsillo con carga USB.', category: 'Electrónica' },
      fr: { name: 'Mini Lampe de Poche LED', description: 'Puissante lampe de poche avec chargement USB.', category: 'Électronique' }
    }
  },
  {
    id: '2',
    price_cost: 20,
    price_sell: 35,
    rating: 4.9,
    reviews: 850,
    image: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Silicone Kitchen Utensil Set', description: 'Heat-resistant silicone spatula and brush.', category: 'Kitchen' },
      he: { name: 'סט כלי מטבח מסיליקון', description: 'מרית ומברשת סיליקון עמידים בחום.', category: 'מטבח' },
      ar: { name: 'طقم أدوات مطبخ سيليكون', description: 'ملعقة وفرشاة سيليكون مقاومة للحرارة.', category: 'مطبخ' },
      zh: { name: '硅胶厨房用具套装', description: '耐热硅胶铲和刷子。', category: '厨房' },
      es: { name: 'Juego de Utensilios de Cocina de Silicona', description: 'Espátula y cepillo de silicona resistentes al calor.', category: 'Cocina' },
      fr: { name: 'Ensemble d\'Ustensiles de Cuisine en Silicone', description: 'Spatule et pinceau en silicone résistants à la chaleur.', category: 'Cuisine' }
    }
  },
  {
    id: '3',
    price_cost: 15,
    price_sell: 25,
    rating: 4.7,
    reviews: 2100,
    image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Universal Phone Stand', description: 'Adjustable aluminum stand for smartphones and tablets.', category: 'Accessories' },
      he: { name: 'מעמד אוניברסלי לטלפון', description: 'מעמד אלומיניום מתכוונן לסמארטפונים וטאבלטים.', category: 'אביזרים' },
      ar: { name: 'حامل هاتف عالمي', description: 'حامل ألومنيوم قابل للتعديل للهواتف الذكية والأجهزة اللوحية.', category: 'إكسسوارات' },
      zh: { name: '通用手机支架', description: '适用于智能手机和平板电脑的可调节铝制支架。', category: '配件' },
      es: { name: 'Soporte Universal para Teléfono', description: 'Soporte de aluminio ajustable para smartphones y tablets.', category: 'Accesorios' },
      fr: { name: 'Support de Téléphone Universel', description: 'Support en aluminium réglable pour smartphones et tablettes.', category: 'Accessoires' }
    }
  },
  {
    id: '4',
    price_cost: 19,
    price_sell: 34,
    rating: 4.6,
    reviews: 450,
    image: 'https://images.unsplash.com/photo-1591465001581-2c579089965d?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Digital Kitchen Scale', description: 'High precision scale for cooking and baking.', category: 'Kitchen' },
      he: { name: 'משקל מטבח דיגיטלי', description: 'משקל דיוק גבוה לבישול ואפייה.', category: 'מטבח' },
      ar: { name: 'ميزان مطبخ رقمي', description: 'ميزان عالي الدقة للطبخ والخبز.', category: 'مطبخ' },
      zh: { name: '数字厨房秤', description: '用于烹饪和烘焙的高精度秤。', category: '厨房' },
      es: { name: 'Báscula de Cocina Digital', description: 'Báscula de alta precisión para cocinar y hornear.', category: 'Cocina' },
      fr: { name: 'Balance de Cuisine Numérique', description: 'Balance de haute précision pour la cuisine et la pâtisserie.', category: 'Cuisine' }
    }
  },
  {
    id: '5',
    price_cost: 17,
    price_sell: 30,
    rating: 4.8,
    reviews: 1100,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Wireless Bluetooth Earbuds', description: 'Compact earbuds with charging case and clear sound.', category: 'Audio' },
      he: { name: 'אוזניות בלוטות\' אלחוטיות', description: 'אוזניות קומפקטיות עם נרתיק טעינה וסאונד צלול.', category: 'אודיו' },
      ar: { name: 'سماعات بلوتوث لاسلكية', description: 'سماعات مدمجة مع علبة شحن وصوت نقي.', category: 'صوتيات' },
      zh: { name: '无线蓝牙耳机', description: '带充电盒且音质清晰的紧凑型耳机。', category: '音频' },
      es: { name: 'Auriculares Bluetooth Inalámbricos', description: 'Auriculares compactos con estuche de carga y sonido claro.', category: 'Audio' },
      fr: { name: 'Écouteurs Bluetooth Sans Fil', description: 'Écouteurs compacts avec boîtier de charge et son clair.', category: 'Audio' }
    }
  },
  {
    id: '6',
    price_cost: 16,
    price_sell: 28,
    rating: 4.5,
    reviews: 600,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Reusable Coffee Filter', description: 'Eco-friendly stainless steel mesh filter.', category: 'Kitchen' },
      he: { name: 'מסנן קפה רב פעמי', description: 'מסנן רשת מנירוסטה ידידותי לסביבה.', category: 'מטבח' },
      ar: { name: 'فلتر قهوة قابل لإعادة الاستخدام', description: 'فلتر شبكي من الفولاذ المقاوم للصدأ صديق للبيئة.', category: 'مطبخ' },
      zh: { name: '可重复使用的咖啡过滤器', description: '环保不锈钢网状过滤器。', category: '厨房' },
      es: { name: 'Filtro de Café Reutilizable', description: 'Filtro de malla de acero inoxidable ecológico.', category: 'Cocina' },
      fr: { name: 'Filtre à Café Réutilisable', description: 'Filtre en maille d\'acier inoxydable respectueux de l\'environnement.', category: 'Cuisine' }
    }
  },
  {
    id: '7',
    price_cost: 20,
    price_sell: 35,
    rating: 4.9,
    reviews: 3200,
    image: 'https://images.unsplash.com/photo-1598289431512-b97b0917a63e?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Resistance Bands Set', description: 'Set of 5 bands for home workouts.', category: 'Fitness' },
      he: { name: 'סט גומיות התנגדות', description: 'סט של 5 גומיות לאימון ביתי.', category: 'כושר' },
      ar: { name: 'مجموعة أحزمة المقاومة', description: 'مجموعة من 5 أحزمة للتمارين المنزلية.', category: 'لياقة بدنية' },
      zh: { name: '阻力带套装', description: '一套 5 条用于家庭锻炼的阻力带。', category: '健身' },
      es: { name: 'Juego de Bandas de Resistencia', description: 'Juego de 5 bandas para entrenamientos en casa.', category: 'Fitness' },
      fr: { name: 'Ensemble de Bandes de Résistance', description: 'Ensemble de 5 bandes pour les entraînements à domicile.', category: 'Fitness' }
    }
  },
  {
    id: '8',
    price_cost: 14,
    price_sell: 24,
    rating: 4.7,
    reviews: 150,
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Cable Organizer Bag', description: 'Travel pouch for electronics and chargers.', category: 'Travel' },
      he: { name: 'תיק ארגונית לכבלים', description: 'נרתיק נסיעות לאלקטרוניקה ומטענים.', category: 'נסיעות' },
      ar: { name: 'حقيبة تنظيم الكابلات', description: 'حقيبة سفر للإلكترونيات والشواحن.', category: 'سفر' },
      zh: { name: '电缆收纳袋', description: '用于电子产品和充电器的旅行袋。', category: '旅行' },
      es: { name: 'Bolsa Organizadora de Cables', description: 'Estuche de viaje para electrónica y cargadores.', category: 'Viajes' },
      fr: { name: 'Sac de Rangement pour Câbles', description: 'Pochette de voyage pour l\'électronique et les chargeurs.', category: 'Voyage' }
    }
  },
  {
    id: '9',
    price_cost: 18,
    price_sell: 33,
    rating: 4.8,
    reviews: 900,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Electric Milk Frother', description: 'Handheld foam maker for coffee and lattes.', category: 'Kitchen' },
      he: { name: 'מקציף חלב חשמלי', description: 'מקציף ידני לקפה ולאטה.', category: 'מטבח' },
      ar: { name: 'خفاقة حليب كهربائية', description: 'صانع رغوة يدوي للقهوة واللاتيه.', category: 'مطبخ' },
      zh: { name: '电动奶泡器', description: '用于咖啡和拿铁的手持式泡沫制造机。', category: '厨房' },
      es: { name: 'Espumador de Leche Eléctrico', description: 'Espumador de mano para café y lattes.', category: 'Cocina' },
      fr: { name: 'Mousseur à Lait Électrique', description: 'Mousseur à main pour le café et les lattes.', category: 'Cuisine' }
    }
  },
  {
    id: '10',
    price_cost: 15,
    price_sell: 26,
    rating: 4.6,
    reviews: 550,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Microfiber Cleaning Cloths', description: 'Pack of 5 ultra-soft cloths for all surfaces.', category: 'Home' },
      he: { name: 'מטליות ניקוי מיקרופייבר', description: 'מארז של 5 מטליות רכות במיוחד לכל המשטחים.', category: 'בית' },
      ar: { name: 'أقمشة تنظيف من الألياف الدقيقة', description: 'عبوة من 5 أقمشة ناعمة للغاية لجميع الأسطح.', category: 'منزل' },
      zh: { name: '超细纤维清洁布', description: '5 块适用于所有表面的超柔软清洁布。', category: '家居' },
      es: { name: 'Paños de Limpieza de Microfibra', description: 'Pack de 5 paños ultrasuaves para todas las superficies.', category: 'Hogar' },
      fr: { name: 'Chiffons de Nettoyage en Microfibre', description: 'Lot de 5 chiffons ultra-doux pour toutes les surfaces.', category: 'Maison' }
    }
  },
  {
    id: '11',
    price_cost: 19,
    price_sell: 34,
    rating: 4.7,
    reviews: 1200,
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Yoga Mat Towel', description: 'Non-slip microfiber towel for yoga sessions.', category: 'Fitness' },
      he: { name: 'מגבת למזרן יוגה', description: 'מגבת מיקרופייבר מונעת החלקה לשיעורי יוגה.', category: 'כושר' },
      ar: { name: 'منشفة سجادة اليوغا', description: 'منشفة من الألياف الدقيقة غير قابلة للانزلاق لجلسات اليوغا.', category: 'لياقة بدنية' },
      zh: { name: '瑜伽垫毛巾', description: '用于瑜伽课程的防滑超细纤维毛巾。', category: '健身' },
      es: { name: 'Toalla para Esterilla de Yoga', description: 'Toalla de microfibra antideslizante para sesiones de yoga.', category: 'Fitness' },
      fr: { name: 'Serviette pour Tapis de Yoga', description: 'Serviette en microfibre antidérapante pour les séances de yoga.', category: 'Fitness' }
    }
  },
  {
    id: '12',
    price_cost: 17,
    price_sell: 31,
    rating: 4.8,
    reviews: 780,
    image: 'https://images.unsplash.com/photo-1591871937573-74dbba515c4c?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Car Phone Holder', description: 'Magnetic dashboard mount for safe driving.', category: 'Automotive' },
      he: { name: 'מעמד לטלפון לרכב', description: 'תושבת מגנטית ללוח המחוונים לנהיגה בטוחה.', category: 'רכב' },
      ar: { name: 'حامل هاتف للسيارة', description: 'حامل مغناطيسي للوحة القيادة لقيادة آمنة.', category: 'سيارات' },
      zh: { name: '汽车手机支架', description: '用于安全驾驶的磁性仪表板支架。', category: '汽车' },
      es: { name: 'Soporte de Teléfono para Coche', description: 'Soporte magnético para salpicadero para una conducción segura.', category: 'Automotriz' },
      fr: { name: 'Support de Téléphone pour Voiture', description: 'Support magnétique pour tableau de bord pour une conduite sûre.', category: 'Automobile' }
    }
  },
  {
    id: '13',
    price_cost: 16,
    price_sell: 29,
    rating: 4.5,
    reviews: 340,
    image: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Portable Lint Remover', description: 'Manual fuzz shaver for clothes and furniture.', category: 'Home' },
      he: { name: 'מסיר מוך נייד', description: 'מכונת גילוח ידנית לבגדים ורהיטים.', category: 'בית' },
      ar: { name: 'مزيل الوبر المحمول', description: 'ماكينة حلاقة يدوية للوبر للملابس والأثاث.', category: 'منزل' },
      zh: { name: '便携式去毛器', description: '用于衣服和家具的手动去毛器。', category: '家居' },
      es: { name: 'Removedor de Pelusa Portátil', description: 'Afeitadora manual de pelusa para ropa y muebles.', category: 'Hogar' },
      fr: { name: 'Rasoir Anti-Bouloche Portable', description: 'Rasoir manuel anti-bouloche pour vêtements et meubles.', category: 'Maison' }
    }
  },
  {
    id: '14',
    price_cost: 20,
    price_sell: 35,
    rating: 4.9,
    reviews: 1800,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Stainless Steel Water Bottle', description: 'Insulated 500ml bottle for hot and cold drinks.', category: 'Lifestyle' },
      he: { name: 'בקבוק מים מנירוסטה', description: 'בקבוק מבודד 500 מ"ל למשקאות חמים וקרים.', category: 'לייף סטייל' },
      ar: { name: 'زجاجة مياه من الفولاذ المقاوم للصدأ', description: 'زجاجة معزولة سعة 500 مل للمشروبات الساخنة والباردة.', category: 'نمط حياة' },
      zh: { name: '不锈钢水瓶', description: '500 毫升保温瓶，适用于冷热饮品。', category: '生活方式' },
      es: { name: 'Botella de Agua de Acero Inoxidable', description: 'Botella aislada de 500 ml para bebidas frías y calientes.', category: 'Estilo de vida' },
      fr: { name: 'Gourde en Acier Inoxydable', description: 'Bouteille isotherme de 500 ml pour boissons chaudes et froides.', category: 'Style de vie' }
    }
  },
  {
    id: '15',
    price_cost: 15,
    price_sell: 27,
    rating: 4.7,
    reviews: 420,
    image: 'https://images.unsplash.com/photo-1585131236038-fe0819f9768e?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Desktop Humidifier', description: 'Mini USB humidifier with colorful night light.', category: 'Home' },
      he: { name: 'מכשיר אדים לשולחן העבודה', description: 'מכשיר אדים מיני USB עם תאורת לילה צבעונית.', category: 'בית' },
      ar: { name: 'مرطب سطح المكتب', description: 'مرطب USB صغير مع ضوء ليلي ملون.', category: 'منزل' },
      zh: { name: '桌面加湿器', description: '带彩色夜灯的迷你 USB 加湿器。', category: '家居' },
      es: { name: 'Humidificador de Escritorio', description: 'Mini humidificador USB con luz nocturna de colores.', category: 'Hogar' },
      fr: { name: 'Humidificateur de Bureau', description: 'Mini humidificateur USB avec veilleuse colorée.', category: 'Maison' }
    }
  },
  {
    id: '16',
    price_cost: 18,
    price_sell: 32,
    rating: 4.8,
    reviews: 950,
    image: 'https://images.unsplash.com/photo-1585832770484-2ba055c18139?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Automatic Soap Dispenser', description: 'Touchless infrared sensor dispenser.', category: 'Home' },
      he: { name: 'דיספנסר סבון אוטומטי', description: 'דיספנסר עם חיישן אינפרא אדום ללא מגע.', category: 'בית' },
      ar: { name: 'موزع صابون أوتوماتيكي', description: 'موزع بمستشعر الأشعة تحت الحمراء بدون لمس.', category: 'منزل' },
      zh: { name: '自动给皂机', description: '非接触式红外传感器分配器。', category: '家居' },
      es: { name: 'Dispensador de Jabón Automático', description: 'Dispensador con sensor infrarrojo sin contacto.', category: 'Hogar' },
      fr: { name: 'Distributeur de Savon Automatique', description: 'Distributeur à capteur infrarouge sans contact.', category: 'Maison' }
    }
  },
  {
    id: '17',
    price_cost: 19,
    price_sell: 34,
    rating: 4.6,
    reviews: 280,
    image: 'https://images.unsplash.com/photo-1587202392491-5a97abc94442?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Laptop Cooling Pad', description: 'Slim stand with quiet cooling fans.', category: 'Electronics' },
      he: { name: 'משטח קירור ללפטופ', description: 'מעמד דק עם מאווררי קירור שקטים.', category: 'אלקטרוניקה' },
      ar: { name: 'وسادة تبريد اللابتوب', description: 'حامل رفيع مع مراوح تبريد هادئة.', category: 'إلكترونيات' },
      zh: { name: '笔记本电脑散热垫', description: '带静音散热风扇的超薄支架。', category: '电子产品' },
      es: { name: 'Base de Refrigeración para Portátil', description: 'Soporte delgado con ventiladores de refrigeración silenciosos.', category: 'Electrónica' },
      fr: { name: 'Support de Refroidissement pour Ordinateur Portable', description: 'Support mince avec ventilateurs de refroidissement silencieux.', category: 'Électronique' }
    }
  },
  {
    id: '18',
    price_cost: 14,
    price_sell: 25,
    rating: 4.7,
    reviews: 670,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Travel Toiletry Bag', description: 'Waterproof hanging organizer for travel.', category: 'Travel' },
      he: { name: 'תיק כלי רחצה לנסיעות', description: 'ארגונית תלויה עמידה למים לנסיעות.', category: 'נסיעות' },
      ar: { name: 'حقيبة أدوات الزينة للسفر', description: 'منظم معلق مقاوم للماء للسفر.', category: 'سفر' },
      zh: { name: '旅行洗漱包', description: '防水挂式旅行收纳袋。', category: '旅行' },
      es: { name: 'Neceser de Viaje', description: 'Organizador colgante impermeable para viajes.', category: 'Viajes' },
      fr: { name: 'Trousse de Toilette de Voyage', description: 'Organisateur suspendu imperméable pour le voyage.', category: 'Voyage' }
    }
  },
  {
    id: '19',
    price_cost: 17,
    price_sell: 30,
    rating: 4.8,
    reviews: 1100,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Headphone Stand', description: 'Sturdy aluminum holder for over-ear headphones.', category: 'Accessories' },
      he: { name: 'מעמד לאוזניות', description: 'מחזיק אלומיניום יציב לאוזניות קשת.', category: 'אביזרים' },
      ar: { name: 'حامل سماعات الرأس', description: 'حامل ألومنيوم قوي لسماعات الرأس فوق الأذن.', category: 'إكسسوارات' },
      zh: { name: '耳机支架', description: '坚固的铝制耳罩式耳机支架。', category: '配件' },
      es: { name: 'Soporte para Auriculares', description: 'Soporte de aluminio resistente para auriculares de diadema.', category: 'Accesorios' },
      fr: { name: 'Support de Casque', description: 'Support en aluminium robuste pour casques supra-auriculaires.', category: 'Accessoires' }
    }
  },
  {
    id: '20',
    price_cost: 16,
    price_sell: 28,
    rating: 4.5,
    reviews: 150,
    image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Adjustable Tablet Stand', description: 'Foldable stand for iPads and tablets.', category: 'Accessories' },
      he: { name: 'מעמד מתכוונן לטאבלט', description: 'מעמד מתקפל לאייפדים וטאבלטים.', category: 'אביזרים' },
      ar: { name: 'حامل تابلت قابل للتعديل', description: 'حامل قابل للطي لأجهزة الآيباد والأجهزة اللوحية.', category: 'إكسسوارات' },
      zh: { name: '可调节平板电脑支架', description: '适用于 iPad 和平板电脑的折叠支架。', category: '配件' },
      es: { name: 'Soporte Ajustable para Tablet', description: 'Soporte plegable para iPads y tablets.', category: 'Accesorios' },
      fr: { name: 'Support de Tablette Réglable', description: 'Support pliable pour iPads et tablettes.', category: 'Accessoires' }
    }
  },
  {
    id: '21',
    price_cost: 20,
    price_sell: 35,
    rating: 4.9,
    reviews: 2500,
    image: 'https://images.unsplash.com/photo-1586816832793-e30a5abbfb73?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Fast Wireless Charger', description: '15W Qi-certified charging pad.', category: 'Electronics' },
      he: { name: 'מטען אלחוטי מהיר', description: 'משטח טעינה 15W באישור Qi.', category: 'אלקטרוניקה' },
      ar: { name: 'شاحن لاسلكي سريع', description: 'لوحة شحن 15 واط معتمدة من Qi.', category: 'إلكترونيات' },
      zh: { name: '快速无线充电器', description: '15W Qi 认证充电板。', category: '电子产品' },
      es: { name: 'Cargador Inalámbrico Rápido', description: 'Base de carga de 15W con certificación Qi.', category: 'Electrónica' },
      fr: { name: 'Chargeur Sans Fil Rapide', description: 'Support de charge 15W certifié Qi.', category: 'Électronique' }
    }
  },
  {
    id: '22',
    price_cost: 15,
    price_sell: 26,
    rating: 4.7,
    reviews: 390,
    image: 'https://images.unsplash.com/photo-1590779033100-9f60e05a013d?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Reusable Food Storage Bags', description: 'Set of 6 silicone bags for fresh food.', category: 'Kitchen' },
      he: { name: 'שקיות אחסון מזון רב פעמיות', description: 'סט של 6 שקיות סיליקון למזון טרי.', category: 'מטבח' },
      ar: { name: 'أكياس تخزين طعام قابلة لإعادة الاستخدام', description: 'مجموعة من 6 أكياس سيليكون للطعام الطازج.', category: 'مطبخ' },
      zh: { name: '可重复使用的食品储藏袋', description: '一套 6 个用于新鲜食品的硅胶袋。', category: '厨房' },
      es: { name: 'Bolsas Reutilizables de Almacenamiento de Alimentos', description: 'Juego de 6 bolsas de silicona para alimentos frescos.', category: 'Cocina' },
      fr: { name: 'Sacs de Conservation Réutilisables', description: 'Ensemble de 6 sacs en silicone pour aliments frais.', category: 'Cuisine' }
    }
  },
  {
    id: '23',
    price_cost: 18,
    price_sell: 33,
    rating: 4.8,
    reviews: 820,
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Digital Alarm Clock', description: 'LED clock with temperature and humidity display.', category: 'Home' },
      he: { name: 'שעון מעורר דיגיטלי', description: 'שעון LED עם תצוגת טמפרטורה ולחות.', category: 'בית' },
      ar: { name: 'ساعة منبه رقمية', description: 'ساعة LED مع عرض درجة الحرارة والرطوبة.', category: 'منزل' },
      zh: { name: '数字闹钟', description: '带温度和湿度显示的 LED 时钟。', category: '家居' },
      es: { name: 'Reloj Despertador Digital', description: 'Reloj LED con visualización de temperatura y humedad.', category: 'Hogar' },
      fr: { name: 'Réveil Numérique', description: 'Horloge LED avec affichage de la température et de l\'humidité.', category: 'Maison' }
    }
  },
  {
    id: '24',
    price_cost: 19,
    price_sell: 34,
    rating: 4.6,
    reviews: 460,
    image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Electric Toothbrush Holder', description: 'Wall-mounted organizer for toothbrushes.', category: 'Home' },
      he: { name: 'מחזיק מברשת שיניים חשמלית', description: 'ארגונית לתלייה על הקיר למברשות שיניים.', category: 'בית' },
      ar: { name: 'حامل فرشاة أسنان كهربائية', description: 'منظم مثبت على الحائط لفراشي الأسنان.', category: 'منزل' },
      zh: { name: '电动牙刷架', description: '壁挂式牙刷收纳架。', category: '家居' },
      es: { name: 'Soporte para Cepillo de Dientes Eléctrico', description: 'Organizador de pared para cepillos de dientes.', category: 'Hogar' },
      fr: { name: 'Support de Brosse à Dents Électrique', description: 'Organisateur mural pour brosses à dents.', category: 'Maison' }
    }
  },
  {
    id: '25',
    price_cost: 17,
    price_sell: 30,
    rating: 4.8,
    reviews: 1300,
    image: 'https://images.unsplash.com/photo-1609091839311-d5364f512c58?auto=format&fit=crop&w=400&h=400',
    translations: {
      en: { name: 'Portable Power Bank', description: '10000mAh slim battery for mobile devices.', category: 'Electronics' },
      he: { name: 'מטען נייד (Power Bank)', description: 'סוללה דקה 10000mAh למכשירים ניידים.', category: 'אלקטרוניקה' },
      ar: { name: 'بنك طاقة محمول', description: 'بطارية رفيعة بسعة 10000 مللي أمبير للأجهزة المحمولة.', category: 'إلكترونيات' },
      zh: { name: '便携式移动电源', description: '适用于移动设备的 10000mAh 超薄电池。', category: '电子产品' },
      es: { name: 'Power Bank Portátil', description: 'Batería delgada de 10000mAh para dispositivos móviles.', category: 'Electrónica' },
      fr: { name: 'Batterie Externe Portable', description: 'Batterie mince de 10000mAh pour appareils mobiles.', category: 'Électronique' }
    }
  }
];

export const BLOG_POSTS = [
  {
    id: '1',
    translations: {
      he: {
        title: 'איך לבחור את המוצר המושלם לדרופשיפינג',
        excerpt: 'מדריך מקיף למציאת מוצרים מנצחים ב-AliExpress שימכרו כמו לחמניות חמות.',
        content: 'כאן יופיע התוכן המלא של המאמר שלך...'
      },
      en: {
        title: 'How to Choose the Perfect Dropshipping Product',
        excerpt: 'A comprehensive guide to finding winning products on AliExpress that sell like hotcakes.',
        content: 'Your full article content will go here...'
      }
    },
    image: 'https://picsum.photos/seed/blog1/800/600',
    date: '2024-02-21'
  }
];

export const UI_TEXT = {
  he: {
    title: 'Safe Drop Shipping',
    subtitle: 'מוצרים איכותיים מ-AliExpress במחירים ללא תחרות',
    addToCart: 'הוסף לסל',
    checkout: 'לקופה',
    cart: 'סל קניות',
    emptyCart: 'הסל שלך ריק',
    total: 'סה"כ',
    buyNow: 'קנה עכשיו',
    fullName: 'שם מלא',
    address: 'כתובת',
    cardNumber: 'מספר כרטיס אשראי',
    expiry: 'תוקף',
    cvv: 'CVV',
    placeOrder: 'בצע הזמנה',
    processing: 'מעבד הזמנה...',
    success: 'ההזמנה בוצעה בהצלחה! הפרטים נשלחו ל-AliExpress.',
    rating: 'דירוג',
    reviews: 'ביקורות',
    chatTitle: 'עוזר חכם Safe Drop',
    chatPlaceholder: 'איך אני יכול לעזור?',
    chatWelcome: 'שלום! אני העוזר החכם של Safe Drop Shipping. איך אוכל לעזור לך היום?',
    cookiePolicyTitle: 'מדיניות עוגיות ותנאים משפטיים',
    cookiePolicyText: 'על ידי לחיצה על "אני מאשר", אתה מסכים לשימוש בעוגיות. בנוסף, אתה מאשר כי Safe Drop Shipping הוא שירות תיווך בלבד. המשתמש מוותר על כל זכות לתביעה נגד האתר בגין איכות המוצר, זכויות יוצרים של צד שלישי או עיכובים במשלוח. כל האחריות חלה על הספק המקורי ב-AliExpress.',
    copyrightNotice: 'כל התמונות והתיאורים הם למטרות המחשה בלבד ושייכים לבעליהם החוקיים.',
    latestNews: 'מאמרים ועדכונים',
    readMore: 'קרא עוד'
  },
  ar: {
    title: 'Safe Drop Shipping',
    subtitle: 'منتجات عالية الجودة من AliExpress بأسعار لا تقبل المنافسة',
    addToCart: 'أضف إلى السلة',
    checkout: 'إتمام الشراء',
    cart: 'سلة التسوق',
    emptyCart: 'سلتك فارغة',
    total: 'المجموع',
    buyNow: 'اشتري الآن',
    fullName: 'الاسم الكامل',
    address: 'العنوان',
    cardNumber: 'رقم بطاقة الائتمان',
    expiry: 'تاريخ الانتهاء',
    cvv: 'CVV',
    placeOrder: 'إتمام الطلب',
    processing: 'جاري معالجة الطلب...',
    success: 'تم تقديم الطلب بنجاح! تم إرسال التفاصيل إلى AliExpress.',
    rating: 'التقييم',
    reviews: 'المراجعات',
    chatTitle: 'مساعد Safe Drop الذكي',
    chatPlaceholder: 'كيف يمكنني مساعدتك؟',
    chatWelcome: 'مرحباً! أنا مساعد Safe Drop Shipping الذكي. كيف يمكنني مساعدتك اليوم؟'
  },
  en: {
    title: 'Safe Drop Shipping',
    subtitle: 'High-quality products from AliExpress at unbeatable prices',
    addToCart: 'Add to Cart',
    checkout: 'Checkout',
    cart: 'Shopping Cart',
    emptyCart: 'Your cart is empty',
    total: 'Total',
    buyNow: 'Buy Now',
    fullName: 'Full Name',
    address: 'Address',
    cardNumber: 'Credit Card Number',
    expiry: 'Expiry Date',
    cvv: 'CVV',
    placeOrder: 'Place Order',
    processing: 'Processing order...',
    success: 'Order placed successfully! Details sent to AliExpress.',
    rating: 'Rating',
    reviews: 'Reviews',
    chatTitle: 'Safe Drop AI Assistant',
    chatPlaceholder: 'How can I help?',
    chatWelcome: 'Hello! I am the Safe Drop Shipping AI assistant. How can I help you today?'
  },
  zh: {
    title: 'Safe Drop Shipping',
    subtitle: '来自全球速卖通的高品质产品，价格无与伦比',
    addToCart: '加入购物车',
    checkout: '结账',
    cart: '购物车',
    emptyCart: '您的购物车是空的',
    total: '总计',
    buyNow: '立即购买',
    fullName: '全名',
    address: '地址',
    cardNumber: '信用卡号',
    expiry: '有效期',
    cvv: 'CVV',
    placeOrder: '下订单',
    processing: '正在处理订单...',
    success: '订单下达成功！详情已发送至全球速卖通。',
    rating: '评分',
    reviews: '评论',
    chatTitle: 'Safe Drop AI 助手',
    chatPlaceholder: '我该如何提供帮助？',
    chatWelcome: '您好！我是 Safe Drop Shipping AI 助手。今天我能为您提供什么帮助？'
  },
  es: {
    title: 'Safe Drop Shipping',
    subtitle: 'Productos de alta calidad de AliExpress a precios inmejorables',
    addToCart: 'Añadir al carrito',
    checkout: 'Pagar',
    cart: 'Carrito de compras',
    emptyCart: 'Tu carrito está vacío',
    total: 'Total',
    buyNow: 'Comprar ahora',
    fullName: 'Nombre completo',
    address: 'Dirección',
    cardNumber: 'Número de tarjeta de crédito',
    expiry: 'Fecha de caducidad',
    cvv: 'CVV',
    placeOrder: 'Realizar pedido',
    processing: 'Procesando pedido...',
    success: '¡Pedido realizado con éxito! Detalles enviados a AliExpress.',
    rating: 'Calificación',
    reviews: 'Reseñas',
    chatTitle: 'Asistente AI de Safe Drop',
    chatPlaceholder: '¿Cómo puedo ayudar?',
    chatWelcome: '¡Hola! Soy el asistente de IA de Safe Drop Shipping. ¿Cómo puedo ayudarte hoy?'
  },
  fr: {
    title: 'Safe Drop Shipping',
    subtitle: 'Produits de haute qualité d\'AliExpress à des prix imbattables',
    addToCart: 'Ajouter au panier',
    checkout: 'Paiement',
    cart: 'Panier',
    emptyCart: 'Votre panier est vide',
    total: 'Total',
    buyNow: 'Acheter maintenant',
    fullName: 'Nom complet',
    address: 'Adresse',
    cardNumber: 'Numéro de carte de crédit',
    expiry: 'Date d\'expiration',
    cvv: 'CVV',
    placeOrder: 'Passer la commande',
    processing: 'Traitement de la commande...',
    success: 'Commande passée avec succès ! Détails envoyés à AliExpress.',
    rating: 'Évaluation',
    reviews: 'Avis',
    chatTitle: 'Assistant IA Safe Drop',
    chatPlaceholder: 'Comment puis-je aider ?',
    chatWelcome: 'Bonjour ! Je suis l\'assistant IA de Safe Drop Shipping. Comment puis-je vous aider aujourd\'hui ?',
    cookiePolicyTitle: 'Politique relative aux cookies et conditions juridiques',
    cookiePolicyText: 'En cliquant sur "J\'accepte", vous acceptez l\'utilisation de cookies. De plus, vous reconnaissez que Safe Drop Shipping est un service d\'intermédiaire uniquement. L\'utilisateur renonce à tout droit de poursuivre le site pour la qualité du produit, les problèmes de droits d\'auteur de tiers ou les retards d\'expédition. Toute la responsabilité incombe au fournisseur d\'origine sur AliExpress.',
    copyrightNotice: 'Toutes les images et descriptions sont à titre illustratif uniquement et appartiennent à leurs propriétaires respectifs.',
    latestNews: 'Articles et Actualités',
    readMore: 'Lire la suite'
  }
};
