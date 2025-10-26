const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'src', 'api', 'data.json');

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

// MIMEタイプを取得
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // CORSヘッダーを設定
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // APIエンドポイント
  if (req.url === '/api/posts' && req.method === 'GET') {
    const posts = loadData();
    const limitedPosts = posts.slice(0, 1000);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(limitedPosts));
    return;
  }

  if (req.url === '/api/posts' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const { author, content } = JSON.parse(body);
        
        if (!author || !content) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'authorとcontentが必要です' }));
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

        posts.unshift(newPost);
        
        if (saveData(posts)) {
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(newPost));
        } else {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: '投稿の保存に失敗しました' }));
        }
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '不正なリクエスト' }));
      }
    });
    return;
  }

  // 静的ファイルの提供
  let filePath = path.join(__dirname, 'src', req.url === '/' ? 'fromcanva.html' : req.url);
  
  // セキュリティチェック
  if (!filePath.startsWith(path.join(__dirname, 'src'))) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': getMimeType(filePath) });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  let localIP = 'localhost';
  
  // ローカルIPアドレスを取得
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        localIP = iface.address;
        break;
      }
    }
  }
  
  console.log(`\n✨ サーバーが起動しました！`);
  console.log(`\n📍 ローカルアクセス:`);
  console.log(`   🌐 http://localhost:${PORT}`);
  console.log(`\n📍 ネットワークアクセス（チームメンバー用）:`);
  console.log(`   🌐 http://${localIP}:${PORT}`);
  console.log(`\n💡 チームメンバーにこのURLを共有してください！`);
  console.log(`\n停止するには Ctrl+C を押してください\n`);
});



