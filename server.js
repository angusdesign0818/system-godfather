const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const dataFile = path.join(__dirname, 'data.json');

// 預設資料庫 (加入自訂標題與全域聯絡資訊)
const defaultData = {
    logoUrl: "",
    logoHeight: 60,
    heroTitle: "掌控空間，定義秩序",
    heroSubtitle: "系統教父 —— 以極致的底層邏輯，重塑您的居家美學。",
    heroBg: "",
    sectionTitleConcept: "CONCEPT",
    conceptText: "在「系統教父」，我們不只是在製造家具，我們是在制定空間的規則。\n\n我們深知，真正的奢華不在於繁複的裝飾，而在於底層邏輯的極致展現。透過精密的結構計算與美學比例，我們將原本凌亂的生活轉化為井然有序的藝術品。讓每一吋空間都聽命於您的意志，這就是「系統教父」的絕對堅持。",
    sectionTitleSeries: "LINEUP",
    series: [],
    sectionTitleShowrooms: "SHOWROOMS",
    showrooms: [
        { name: "台北旗艦館", address: "台北市大安區系統大道1號", mapIframe: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.7036497151063!2d121.5413184!3d25.0441293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDAyJzM4LjkiTiAxMjHCsDMyJzI4LjgiRQ!5e0!3m2!1szh-TW!2stw!4v1620000000000!5m2!1szh-TW!2stw" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>' }
    ],
    sectionTitlePartners: "PARTNERS",
    partners: [
        { logo: "", industry: "頂級進口五金", desc: "全面採用德國原裝進口緩衝鉸鏈與滑軌，確保每一次開合的絕對靜謐與滑順，經得起數萬次極端測試。" }
    ],
    // 全域聯絡資訊 (用於導覽列的「聯絡我們」)
    globalContact: { phone: "0800-123-456", email: "service@systemgodfather.com" },
    socialLinks: { fb: "https://facebook.com", line: "https://line.me" },
    folders: [{ id: 'root', name: '實作案例 (根目錄)', parentId: null }],
    gallery: []
};

let currentData = { ...defaultData };
if (fs.existsSync(dataFile)) {
    try {
        const savedData = JSON.parse(fs.readFileSync(dataFile));
        currentData = { ...defaultData, ...savedData }; 
    } catch (e) { console.error("資料讀取錯誤，使用預設值"); }
}
fs.writeFileSync(dataFile, JSON.stringify(currentData, null, 2));

const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => {
        cb(null, 'img-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

app.get('/api/data', (req, res) => {
    res.json(JSON.parse(fs.readFileSync(dataFile)));
});

app.post('/api/data', (req, res) => {
    fs.writeFileSync(dataFile, JSON.stringify(req.body, null, 2));
    res.json({ success: true, message: "資料已全面更新" });
});

app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).send('沒有檔案');
    res.json({ imageUrl: './uploads/' + req.file.filename });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`【系統教父】引擎啟動成功！`);
    console.log(`前台網址: http://localhost:${PORT}`);
    console.log(`後台網址: http://localhost:${PORT}/admin.html`);
});