const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static images from frontend assets
app.use('/assets', express.static(path.join(__dirname, '../frontend/assets')));

// Helper to load products
const getProductsData = () => {
  const filePath = path.join(__dirname, 'data', 'products.json');
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

// Mock Blogs Data
const BLOGS = [
  {
    id: "blog-1",
    title: "วิธีค้นหา Personal Color ของตัวเองง่ายๆ ภายใน 3 นาที",
    category: "Personal Color Guide",
    season: "all",
    date: "2026-07-28",
    image: "./assets/hero.png",
    excerpt: "ไขลับทฤษฎีสีผิว 4 ฤดูกาล (Winter, Spring, Summer, Autumn) ที่จะเปลี่ยนสไตล์การแต่งตัวของคุณให้เป๊ะตลอดกาล",
    content: "การเลือกเสื้อผ้าตาม Personal Color ไม่เพียงแต่ทำให้หน้าดูสว่างขึ้น แต่ยังช่วยสร้างความมั่นใจในทุกโอกาส..."
  },
  {
    id: "blog-2",
    title: "Winter Color Season Palette: แต่งอย่างไรให้ดูหรูหราคมเข้ม",
    category: "Winter Style Guide",
    season: "winter",
    date: "2026-07-20",
    image: "./assets/jacket.png",
    excerpt: "เจาะลึกโทนสีสำหรับชาว Winter ผิวโทนเย็น คอนทราสต์สูง ที่เหมาะกับสี Cyber Cyan, Magenta และ Deep Black",
    content: "สำหรับผู้ที่มีผลทดสอบเป็น Winter Seasonal Tone เสื้อผ้าที่มีสีสันเข้มชัด สดจัด หรือตัดกันฉูดฉาดอย่างลงตัว..."
  },
  {
    id: "blog-3",
    title: "Autumn Earth Tone: คู่มือแมตช์สีอบอุ่นให้ดูแพง",
    category: "Autumn Style Guide",
    season: "autumn",
    date: "2026-07-15",
    image: "./assets/boots.png",
    excerpt: "โทนสี Amber, Espresso และ Brick Orange ที่คนผิว undertone เหลืองทองใส่แล้วเกิดที่สุด",
    content: "โทนสีเอิร์ธโทนอุ่นไม่เคยเอ้าท์ แมตช์บูทหนังสีแอมเบอร์คู่กับเครื่องประดับโทนทองเสริมความลุ่มลึก..."
  }
];

// Mock Community Lookbooks
const LOOKBOOKS = [
  {
    id: "lb-1",
    userName: "Nicha_Style",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    season: "winter",
    caption: "จัดลุค Cyber Streetwear ชิคๆ ด้วยแจ็กเก็ต Neon Cyan ขับผิวสว่างวาบ ❄️✨ #Coloristshop #WinterPalette",
    image: "./assets/jacket.png",
    likes: 342,
    linkedProductId: "prod-1",
    linkedProduct: {
      id: "prod-1",
      name: "Neon Cyberpunk Oversized Jacket",
      price: 3490,
      image: "./assets/jacket.png"
    }
  },
  {
    id: "lb-2",
    userName: "Beam_Krit",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    season: "spring",
    caption: "สเก็ตบอร์ดกับสนีกเกอร์ตัดต่อสี Vivid Pulse คู่นี้บอกเลยว่าดีงาม 🌸👟",
    image: "./assets/sneakers.png",
    likes: 512,
    linkedProductId: "prod-2",
    linkedProduct: {
      id: "prod-2",
      name: "Vivid Pulse Colorblock Sneakers",
      price: 4290,
      image: "./assets/sneakers.png"
    }
  },
  {
    id: "lb-3",
    userName: "Proud_Fashion",
    userAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    season: "summer",
    caption: "ออกงานกลางคืนด้วยเดรสโฮโลแกรมพาสเทล ละมุนตาละมุนใจมากค่ะ ☀️👗",
    image: "./assets/hero.png",
    likes: 890,
    linkedProductId: "prod-6",
    linkedProduct: {
      id: "prod-6",
      name: "Holographic Pastel Dream Dress",
      price: 3890,
      image: "./assets/hero.png"
    }
  }
];

// API Routes

// GET /api/products - Enhanced with Season & Gender Filters
app.get('/api/products', (req, res) => {
  try {
    let products = getProductsData();
    const { category, season, gender, colorTone, search, sort } = req.query;

    if (category && category !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (season && season !== 'all') {
      products = products.filter(p => p.targetSeason.toLowerCase() === season.toLowerCase());
    }

    if (gender && gender !== 'all') {
      products = products.filter(p => p.gender === 'unisex' || p.gender === gender);
    }

    if (colorTone && colorTone !== 'all') {
      products = products.filter(p => p.colorTone.toLowerCase() === colorTone.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (sort) {
      if (sort === 'price-low') products.sort((a, b) => a.price - b.price);
      else if (sort === 'price-high') products.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') products.sort((a, b) => b.rating - a.rating);
      else if (sort === 'newest') products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  try {
    const products = getProductsData();
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/quiz/analyze - Calculates Personal Color Season
app.post('/api/quiz/analyze', (req, res) => {
  const { veinColor, sunReaction, metalTone } = req.body;
  
  let score = { winter: 0, spring: 0, summer: 0, autumn: 0 };

  // 1. Vein Color
  if (veinColor === 'blue-purple') { score.winter += 2; score.summer += 2; }
  else if (veinColor === 'green') { score.spring += 2; score.autumn += 2; }
  else { score.winter += 1; score.spring += 1; score.summer += 1; score.autumn += 1; }

  // 2. Sun Reaction
  if (sunReaction === 'burns') { score.winter += 2; score.summer += 1; }
  else if (sunReaction === 'tans') { score.autumn += 2; score.spring += 1; }
  else { score.spring += 2; score.summer += 2; }

  // 3. Metal Tone
  if (metalTone === 'silver') { score.winter += 2; score.summer += 2; }
  else if (metalTone === 'gold') { score.spring += 2; score.autumn += 2; }
  else { score.winter += 1; score.spring += 1; }

  // Determine highest season
  let maxSeason = 'winter';
  let maxScore = -1;
  Object.keys(score).forEach(season => {
    if (score[season] > maxScore) {
      maxScore = score[season];
      maxSeason = season;
    }
  });

  const seasonMeta = {
    winter: {
      title: "WINTER ❄️ (วินเทอร์ - โทนเย็น คมเข้ม)",
      palette: ["#00f0ff", "#ff007f", "#1a1a2e", "#ffffff"],
      tagline: "เฉดสีสดชัด เข้มข้น คอนทราสต์สูง ช่วยให้ใบหน้าดูสว่างคมมีเสน่ห์ลึกลับ",
      recommendedColors: "Cyber Cyan, Vivid Magenta, Royal Blue, Jet Black"
    },
    spring: {
      title: "SPRING 🌸 (สปริง - โทนร้อน สดใส สดชื่น)",
      palette: ["#ff8a65", "#ffd54f", "#81c784", "#ff7043"],
      tagline: "เฉดสีสว่าง อบอุ่น สดใส สนุกสนาน เพิ่มพลังความสว่างไสวเปล่งประกาย",
      recommendedColors: "Peach Coral, Warm Sun Yellow, Mint Leaf, Bright Orange"
    },
    summer: {
      title: "SUMMER ☀️ (ซัมเมอร์ - โทนเย็น ละมุน อ่อนหวาน)",
      palette: ["#b39ddb", "#90caf9", "#f48fb1", "#a5d6a7"],
      tagline: "เฉดสีพาสเทล ละมุน ซอฟต์ ช่วยสร้างลุคคุณหนูเรียบหรูและนุ่มนวลน่าถนอม",
      recommendedColors: "Pastel Lavender, Sky Blue, Powder Pink, Pearl White"
    },
    autumn: {
      title: "AUTUMN 🍂 (ออทัมน์ - โทนร้อน อบอุ่น ลุ่มลึก)",
      palette: ["#d97706", "#e65100", "#558b2f", "#78350f"],
      tagline: "เฉดสีเอิร์ธโทนเข้ม อบอุ่น หรูหรา สะท้อนความมั่นใจและความคลาสสิก",
      recommendedColors: "Amber Gold, Brick Terracotta, Olive Green, Rich Espresso"
    }
  };

  res.json({
    success: true,
    season: maxSeason,
    result: seasonMeta[maxSeason]
  });
});

// GET /api/blogs
app.get('/api/blogs', (req, res) => {
  res.json({ success: true, count: BLOGS.length, data: BLOGS });
});

// GET /api/lookbooks
app.get('/api/lookbooks', (req, res) => {
  res.json({ success: true, count: LOOKBOOKS.length, data: LOOKBOOKS });
});

// POST /api/checkout
app.post('/api/checkout', (req, res) => {
  const { items, customer, paymentMethod, totalAmount } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  const orderId = 'CLR-' + Math.floor(100000 + Math.random() * 900000);
  res.json({
    success: true,
    message: 'คำสั่งซื้อของคุณสำเร็จเรียบร้อยแล้ว!',
    order: {
      orderId,
      orderDate: new Date().toISOString(),
      customerName: customer?.name || 'ลูกค้า Coloristshop',
      itemsCount: items.reduce((sum, item) => sum + item.quantity, 0),
      totalAmount,
      paymentMethod,
      status: 'Processing (กำลังจัดเตรียมสินค้า)'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Coloristshop Backend API server running on http://localhost:${PORT}`);
});
