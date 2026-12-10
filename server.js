const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());

// 核心修复：同时接收 json 和 text 格式
app.use(express.json());
app.use(express.text({ type: 'text/plain' })); 

app.post('/api/chat', async (req, res) => {
  try {
    // 核心修复：如果收到的是 text，就把它解析成 json
    const parsedBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    
    // ⚠️ 在这里填入您的智谱 Key（保留 Bearer 和空格）
    const ZHIPU_KEY = 'Bearer 80d674e747ee4caba9298911089c8e7d.uGaIheM18bL2JYXb'; 
    
    const response = await axios.post(
      'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      parsedBody,
      {
        headers: {
          'Authorization': ZHIPU_KEY,
          'Content-Type': 'application/json'
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error("智谱报错:", error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data || error.message });
  }
});

app.listen(3000, () => console.log('✅ 代理服务已启动，端口3000'));