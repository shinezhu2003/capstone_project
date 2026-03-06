const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 开启跨域允许前端访问
// Enable cross-domain access for frontend
app.use(cors());
// 允许接收 JSON 格式的数据
// Accept JSON-formatted data
app.use(express.json());

// 写一个测试用的接口
// Create a test interface
app.get('/', (req, res) => {
    res.send('SmartFinance API is running successfully! 🚀');
});

// 让服务器跑在 5000 端口
// Run the server on port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});