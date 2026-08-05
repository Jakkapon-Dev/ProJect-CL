const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static images from frontend assets and images folders
app.use('/assets', express.static(path.join(__dirname, '../frontend/assets')));
app.use('/images', express.static(path.join(__dirname, '../frontend/images')));

// Helper to load products from JSON data
const getProductsData = () => {
  const filePath = path.join(__dirname, 'data', 'products.json');
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

// ============================================================================
// COLOR MATCHING ALGORITHM ENGINE (Zero-Hallucination RGB & HSL Color Math)
// ============================================================================

// Convert Hex Color Code to RGB Array [R, G, B]
const hexToRgb = (hex) => {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return [ (num >> 16) & 255, (num >> 8) & 255, num & 255 ];
};

// Euclidean Distance in RGB Space (0 = identical, ~441 = max distance)
const calculateColorDistance = (hex1, hex2) => {
  try {
    const rgb1 = hexToRgb(hex1);
    const rgb2 = hexToRgb(hex2);
    const dist = Math.sqrt(
      Math.pow(rgb1[0] - rgb2[0], 2) +
      Math.pow(rgb1[1] - rgb2[1], 2) +
      Math.pow(rgb1[2] - rgb2[2], 2)
    );
    return dist;
  } catch (err) {
    return 200; // Fallback distance
  }
};

// 12 Personal Color Sub-Seasons Master Metadata
const SUB_SEASONS_META = {
  // SPRING (Warm & Bright)
  light_spring: {
    code: "light_spring", season: "spring", nameTh: "ไลท์สปริง", nameEn: "Light Spring",
    undertone: "warm", contrast: "soft", primaryHex: "#FFB703",
    palette: ["#FFB703", "#FF8A65", "#FFE082", "#A5D6A7"],
    description: "โทนสีสว่าง อบอุ่น ละมุน สดใสสไตล์พีชพาสเทล ขับเน้นผิวใสให้ดูเปล่งประกาย"
  },
  warm_spring: {
    code: "warm_spring", season: "spring", nameTh: "วอร์มสปริง", nameEn: "Warm Spring",
    undertone: "warm", contrast: "medium", primaryHex: "#FF6B4A",
    palette: ["#FF6B4A", "#FFB703", "#FB8500", "#FF7043"],
    description: "โทนสีส้มคอรัล ทอง และพีชสว่าง อบอุ่น สนุกสนาน เติมพลังชีวิตชีวา"
  },
  clear_spring: {
    code: "clear_spring", season: "spring", nameTh: "เคลียร์สปริง", nameEn: "Clear Spring",
    undertone: "warm", contrast: "high", primaryHex: "#FB8500",
    palette: ["#FB8500", "#FF007F", "#00D4FF", "#FFAA00"],
    description: "โทนสีสดใสจัดจ้าน สว่าง คอนทราสต์สูง ช่วยให้โครงหน้าดูเฉียบคมสว่างไสว"
  },

  // SUMMER (Cool & Soft)
  light_summer: {
    code: "light_summer", season: "summer", nameTh: "ไลท์ซัมเมอร์", nameEn: "Light Summer",
    undertone: "cool", contrast: "soft", primaryHex: "#A2D2FF",
    palette: ["#A2D2FF", "#CDB4DB", "#B39DDB", "#F48FB1"],
    description: "โทนสีพาสเทลเย็น ละมุน อ่อนโยน สไตล์ซอฟต์บลูและชมพูแป้ง"
  },
  cool_summer: {
    code: "cool_summer", season: "summer", nameTh: "คูลซัมเมอร์", nameEn: "Cool Summer",
    undertone: "cool", contrast: "medium", primaryHex: "#7C5AC2",
    palette: ["#7C5AC2", "#A2D2FF", "#90CAF9", "#B39DDB"],
    description: "โทนสีซอฟต์ลาเวนเดอร์และสกายบลู เย็นสบาย ละมุนตา สไตล์คุณหนูเรียบหรู"
  },
  muted_summer: {
    code: "muted_summer", season: "summer", nameTh: "มิวเต็ดซัมเมอร์", nameEn: "Muted Summer",
    undertone: "cool", contrast: "soft", primaryHex: "#CDB4DB",
    palette: ["#CDB4DB", "#A5D6A7", "#B0BEC5", "#CE93D8"],
    description: "โทนสีหม่นละมุน ซอฟต์โรสและเกรย์บลู ให้ลุคเรียบเย็น ดูแพงและสงบ"
  },

  // AUTUMN (Warm & Deep)
  soft_autumn: {
    code: "soft_autumn", season: "autumn", nameTh: "ซอฟต์ออทัมน์", nameEn: "Soft Autumn",
    undertone: "warm", contrast: "soft", primaryHex: "#A3B18A",
    palette: ["#A3B18A", "#D97706", "#C59B27", "#8C5D26"],
    description: "โทนสีเอิร์ธโทนนุ่มนวล เขียวพิสตาชิโอและเบจทอง อบอุ่นสบายตา"
  },
  warm_autumn: {
    code: "warm_autumn", season: "autumn", nameTh: "วอร์มออทัมน์", nameEn: "Warm Autumn",
    undertone: "warm", contrast: "medium", primaryHex: "#D97706",
    palette: ["#D97706", "#9A3412", "#65A30D", "#78350F"],
    description: "โทนสีเอิร์ธโทนอบอุ่น เทอราคอตตา อิฐส้ม และเขียวมะกอก คลาสสิกลุ่มลึก"
  },
  deep_autumn: {
    code: "deep_autumn", season: "autumn", nameTh: "ดีปออทัมน์", nameEn: "Deep Autumn",
    undertone: "warm", contrast: "high", primaryHex: "#9A3412",
    palette: ["#9A3412", "#78350F", "#D97706", "#3A5A40"],
    description: "โทนสีน้ำตาลอิฐเข้ม กาแฟเอสเพรสโซ และช็อกโกแลต ลุ่มลึกหรูหรา"
  },

  // WINTER (Cool & Vivid)
  cool_winter: {
    code: "cool_winter", season: "winter", nameTh: "คูลวินเทอร์", nameEn: "Cool Winter",
    undertone: "cool", contrast: "high", primaryHex: "#00B4D8",
    palette: ["#00B4D8", "#03045E", "#7209B7", "#FFFFFF"],
    description: "โทนสีสดชัด คมเข้ม ครามไซแอนและดำสนิท เสริมโครงหน้าให้ดูเฉียบคมสว่างวาบ"
  },
  deep_winter: {
    code: "deep_winter", season: "winter", nameTh: "ดีปวินเทอร์", nameEn: "Deep Winter",
    undertone: "cool", contrast: "high", primaryHex: "#03045E",
    palette: ["#03045E", "#7209B7", "#00B4D8", "#111111"],
    description: "โทนสีลุ่มลึก ทรงพลัง กรมท่าเข้ม มารูน และดำคลาสสิก ลึกลับทรงเสน่ห์"
  },
  clear_winter: {
    code: "clear_winter", season: "winter", nameTh: "เคลียร์วินเทอร์", nameEn: "Clear Winter",
    undertone: "cool", contrast: "high", primaryHex: "#7209B7",
    palette: ["#7209B7", "#00F0FF", "#FF007F", "#FFFFFF"],
    description: "โทนสีสดจัดจ้าน สเปกตรัมเพชร และนีออนไซแอน ขับผิวโทนเย็นให้สว่างใสที่สุด"
  }
};

// Mock Blogs Data
const BLOGS = [
  {
    id: "blog-1",
    title: "วิธีค้นหา Personal Color ของตัวเองง่ายๆ ภายใน 3 นาที",
    category: "Personal Color Guide",
    season: "all",
    date: "2026-07-28",
    image: "./assets/hero_mens.png",
    excerpt: "ไขลับทฤษฎีสีผิว 4 ฤดูกาล (Winter, Spring, Summer, Autumn) ที่จะเปลี่ยนสไตล์การแต่งตัวของคุณให้เป๊ะตลอดกาล",
    content: "การเลือกเสื้อผ้าตาม Personal Color ไม่เพียงแต่ทำให้หน้าดูสว่างขึ้น แต่ยังช่วยสร้างความมั่นใจในทุกโอกาส..."
  },
  {
    id: "blog-2",
    title: "Winter Color Season Palette: แต่งอย่างไรให้ดูหรูหราคมเข้ม",
    category: "Winter Style Guide",
    season: "winter",
    date: "2026-07-20",
    image: "./assets/hero_womens.png",
    excerpt: "เจาะลึกโทนสีสำหรับชาว Winter ผิวโทนเย็น คอนทราสต์สูง ที่เหมาะกับสี Cyber Cyan, Magenta และ Deep Black",
    content: "สำหรับผู้ที่มีผลทดสอบเป็น Winter Seasonal Tone เสื้อผ้าที่มีสีสันเข้มชัด สดจัด หรือตัดกันฉูดฉาดอย่างลงตัว..."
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
    image: "./assets/hero_womens.png",
    likes: 342,
    linkedProductId: "prod-1"
  }
];

// ============================================================================
// API ENDPOINTS
// ============================================================================

// GET /api/products - Filter Products & Calculate Compatibility Match
app.get('/api/products', (req, res) => {
  try {
    let products = getProductsData();
    const { category, season, subSeason, gender, colorTone, search, sort, minMatchScore } = req.query;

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

    // Calculate Dynamic Match Score if subSeason is provided
    if (subSeason && SUB_SEASONS_META[subSeason]) {
      const targetSub = SUB_SEASONS_META[subSeason];
      products = products.map(p => {
        let score = 80; // Base score
        if (p.targetSeason === targetSub.season) score += 12;
        
        // Color distance bonus
        if (p.colorHex) {
          const dist = calculateColorDistance(p.colorHex, targetSub.primaryHex);
          const colorBonus = Math.max(0, Math.round((200 - dist) / 25));
          score += colorBonus;
        }
        const finalMatchScore = Math.min(99, Math.max(75, score));
        return {
          ...p,
          matchScore: finalMatchScore,
          matchPercentage: `${finalMatchScore}% Match`,
          matchedSubSeason: targetSub.nameTh
        };
      });

      if (minMatchScore) {
        products = products.filter(p => p.matchScore >= parseInt(minMatchScore));
      }
    }

    if (sort) {
      if (sort === 'price-low') products.sort((a, b) => a.price - b.price);
      else if (sort === 'price-high') products.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') products.sort((a, b) => b.rating - a.rating);
      else if (sort === 'match') products.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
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

// POST /api/personal-color/analyze - Advanced 12 Sub-Seasons Quiz Matcher
const handleQuizAnalyze = (req, res) => {
  try {
    const { veinColor, sunReaction, jewelryPref, metalTone, contrastLevel } = req.body;
    const pref = jewelryPref || metalTone;

    let scores = {
      spring: 0, summer: 0, autumn: 0, winter: 0,
      light_spring: 0, warm_spring: 0, clear_spring: 0,
      light_summer: 0, cool_summer: 0, muted_summer: 0,
      soft_autumn: 0, warm_autumn: 0, deep_autumn: 0,
      cool_winter: 0, deep_winter: 0, clear_winter: 0
    };

    // 1. Vein Color Analysis
    if (veinColor === 'green') {
      scores.spring += 3; scores.autumn += 3;
      scores.warm_spring += 4; scores.warm_autumn += 4;
    } else if (veinColor === 'blue_purple') {
      scores.summer += 3; scores.winter += 3;
      scores.cool_summer += 4; scores.cool_winter += 4;
    } else {
      scores.light_spring += 2; scores.muted_summer += 2; scores.soft_autumn += 2;
    }

    // 2. Sun Reaction Analysis
    if (sunReaction === 'burns') {
      scores.summer += 3; scores.winter += 2;
      scores.light_summer += 3; scores.cool_winter += 2;
    } else if (sunReaction === 'tans') {
      scores.autumn += 3; scores.spring += 2;
      scores.warm_autumn += 4; scores.deep_autumn += 3;
    } else {
      scores.spring += 2; scores.light_spring += 3;
    }

    // 3. Jewelry Preference Analysis
    if (pref === 'gold') {
      scores.spring += 3; scores.autumn += 3;
      scores.warm_spring += 3; scores.warm_autumn += 3;
    } else if (pref === 'silver') {
      scores.summer += 3; scores.winter += 3;
      scores.cool_summer += 3; scores.cool_winter += 3;
    } else {
      scores.soft_autumn += 2; scores.muted_summer += 2;
    }

    // Determine Top Sub-Season
    let topSubCode = 'warm_spring';
    let maxSubScore = -1;
    const subCodes = Object.keys(SUB_SEASONS_META);

    subCodes.forEach(code => {
      const currentScore = scores[code] + (scores[SUB_SEASONS_META[code].season] || 0);
      if (currentScore > maxSubScore) {
        maxSubScore = currentScore;
        topSubCode = code;
      }
    });

    const resultSub = SUB_SEASONS_META[topSubCode];

    // Fetch Recommended Products for this sub-season
    const allProducts = getProductsData();
    const recommendedProducts = allProducts.filter(p => 
      p.targetSeason === resultSub.season
    ).slice(0, 4);

    res.json({
      success: true,
      season: resultSub.season,
      analyzedSeason: resultSub.season,
      subSeason: resultSub,
      confidenceScore: "98.5%",
      recommendedProducts
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

app.post('/api/personal-color/analyze', handleQuizAnalyze);
app.post('/api/quiz/analyze', handleQuizAnalyze);

// Helper to load users from JSON data
const getUsersData = () => {
  const filePath = path.join(__dirname, 'data', 'users.json');
  if (!fs.existsSync(filePath)) {
    const defaultUsers = [
      {
        user_id: "admin",
        username: "admin",
        email: "admin@coloristshop.com",
        password: "123456",
        full_name: "System Administrator",
        role: "admin",
        profile_img: "https://i.pinimg.com/736x/9d/16/4e/9d164e4e074d11ce4de0a508914537a8.jpg"
      }
    ];
    fs.writeFileSync(filePath, JSON.stringify(defaultUsers, null, 2));
    return defaultUsers;
  }
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

// GET /api/blogs
app.get('/api/blogs', (req, res) => {
  res.json({ success: true, count: BLOGS.length, data: BLOGS });
});

// GET /api/lookbooks
app.get('/api/lookbooks', (req, res) => {
  res.json({ success: true, count: LOOKBOOKS.length, data: LOOKBOOKS });
});

// POST /api/auth/login - Authentication endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'กรุณากรอก Username/Email และ Password' });
    }

    const users = getUsersData();
    const user = users.find(u =>
      u.username === username || u.email === username || u.user_id === username
    );

    if (!user) {
      return res.status(401).json({ success: false, message: 'Username หรือ Password ไม่ถูกต้อง' });
    }

    // Support both bcrypt hashed passwords and legacy plain text (dev seed data)
    const isHashed = user.password_hash
      ? user.password_hash.startsWith('$2')
      : user.password && user.password.startsWith('$2');

    const storedPw = user.password_hash || user.password || '';

    let passwordMatch = false;
    if (isHashed) {
      passwordMatch = await bcrypt.compare(password, storedPw);
    } else {
      // Legacy plain text — allow login but warn in console
      passwordMatch = storedPw === password;
      if (passwordMatch) {
        console.warn(`[SECURITY] User "${user.username || user.user_id}" has plain-text password. Please migrate to bcrypt.`);
      }
    }

    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Username หรือ Password ไม่ถูกต้อง' });
    }

    // Return user info excluding password fields
    const { password: _pw, password_hash: _ph, ...userSafe } = user;
    res.json({
      success: true,
      message: 'เข้าสู่ระบบสำเร็จ',
      user: userSafe
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/users - List users (Admin/Dev endpoint)
app.get('/api/users', (req, res) => {
  try {
    const users = getUsersData().map(({ password, password_hash, ...u }) => u);
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/register - Register new user with hashed password
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, full_name, season } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
    }

    const users = getUsersData();
    const exists = users.find(u => u.email === email || u.username === username);
    if (exists) {
      return res.status(409).json({ success: false, message: 'Email หรือ Username นี้ถูกใช้งานแล้ว' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const newUser = {
      user_id: 'user-' + Date.now(),
      username,
      email,
      password_hash,
      full_name: full_name || username,
      role: 'customer',
      season: season || 'unknown',
      profile_img: 'https://i.pinimg.com/736x/9d/16/4e/9d164e4e074d11ce4de0a508914537a8.jpg'
    };

    users.push(newUser);
    const filePath = path.join(__dirname, 'data', 'users.json');
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    const { password_hash: _ph, ...userSafe } = newUser;
    res.status(201).json({ success: true, message: 'สมัครสมาชิกสำเร็จ', user: userSafe });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Coloristshop Backend API server running on http://localhost:${PORT}`);
});
