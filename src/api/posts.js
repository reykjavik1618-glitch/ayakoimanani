const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

// データを読み込む関数
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('データの読み込みエラー:', error);
    return [];
  }
}

// データを保存する関数
function saveData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('データの保存エラー:', error);
    return false;
  }
}

export default function handler(req, res) {
  // CORSヘッダーを設定
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    // 投稿を取得
    const posts = loadData();
    // 最新1000件に制限
    const limitedPosts = posts.slice(0, 1000);
    res.status(200).json(limitedPosts);
  } else if (req.method === 'POST') {
    // 新しい投稿を追加
    const { author, content } = req.body;
    
    if (!author || !content) {
      res.status(400).json({ error: 'authorとcontentが必要です' });
      return;
    }

    const posts = loadData();
    const newPost = {
      id: Date.now(),
      author: author.trim(),
      content: content.trim(),
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString('ja-JP', { month: 'long', day: 'numeric' }),
      time: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    };

    // 新しい投稿を先頭に追加
    posts.unshift(newPost);
    
    if (saveData(posts)) {
      res.status(201).json(newPost);
    } else {
      res.status(500).json({ error: '投稿の保存に失敗しました' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}


