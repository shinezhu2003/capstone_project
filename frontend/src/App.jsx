// 引入 React 和核心 Hook (useState 用于存储状态)
// Import React and useState hook for state management
import React, { useState } from 'react';

function App() {
  // 定义状态：搜索框输入的股票代码 (symbol) 和从后端获取的数据 (stockData)
  // Define state: input symbol and fetched stock data
  const [symbol, setSymbol] = useState('');
  const [stockData, setStockData] = useState(null);

  // 点击搜索按钮触发的函数
  // Function triggered on search button click
  const handleSearch = async () => {
    if (!symbol) return; // 如果没输入内容就直接退出 / Exit if input is empty
    
    try {
      // 从我们自己写的 Node.js 后端获取数据！
      // Fetch data from our local Node.js backend endpoint!
      const response = await fetch(`http://localhost:5000/api/stock/${symbol}`);
      const data = await response.json();
      
      // 把获取到的数据存入状态中，页面会自动更新
      // Save data to state, triggering a UI re-render
      setStockData(data);
    } catch (error) {
      console.error("Error fetching data / 获取数据失败:", error);
    }
  };

  return (
    // 主界面背景与布局
    // Main background and layout
    <div className="min-h-screen bg-gray-50 p-10 flex flex-col items-center font-sans">
      <h1 className="text-4xl font-extrabold text-blue-600 mb-8">SmartFinance AI 📈</h1>

      {/* 搜索框区域 */}
      {/* Search Bar Area */}
      <div className="flex gap-4 mb-8">
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="Enter stock (e.g., AAPL) / 输入代码"
          className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white font-bold px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Analyze / 分析
        </button>
      </div>

      {/* 结果展示卡片：只有当 stockData 有数据时才显示 */}
      {/* Results Card: Rendered conditionally only when stockData exists */}
      {stockData && (
        <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md transform transition-all duration-500 hover:scale-105">
          {/* 股票代码与价格 */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl font-bold text-gray-800">{stockData.symbol}</h2>
            <span className="text-2xl font-semibold text-green-600">${stockData.currentPrice}</span>
          </div>
          
          {/* 风险指标区域：红色警告框 */}
          {/* Risk Metrics Area: Red warning box */}
          <div className="my-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-md">
            <p className="font-bold text-red-700 text-lg mb-1">
              Risk Level: {stockData.riskLevel}
            </p>
            <p className="text-sm text-gray-600">
              Beta: <span className="font-bold">{stockData.beta}</span> | 
              Volatility: <span className="font-bold">{stockData.volatility}</span>
            </p>
          </div>
          
          {/* AI 解释区域 */}
          {/* AI Explanation Area */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-blue-800 italic text-sm leading-relaxed">
              <span className="font-bold not-italic">🤖 AI Insight:</span><br/>
              {stockData.aiMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;