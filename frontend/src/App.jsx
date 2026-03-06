// 引入 React 核心库
// Import React core library
import React from 'react';

function App() {
  return (
    // 最外层容器：铺满全屏高度，浅灰色背景，内容居中显示
    // Outer container: full screen height, light gray background, centered content
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      
      {/* 中间的白色卡片：带有内边距、圆角和阴影 */}
      {/* Center white card: with padding, rounded corners, and shadow */}
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-lg w-full">
        
        {/* 项目主标题 */}
        {/* Main project title */}
        <h1 className="text-4xl font-extrabold text-blue-600 mb-4">
          SmartFinance AI
        </h1>
        
        {/* 副标题 / 描述文本 */}
        {/* Subtitle / Description text */}
        <p className="text-gray-600 text-lg mb-6">
          Empowering Gen Z to invest smarter.
          <br />
          UI Components are under construction... 🚧
        </p>

        {/* 模拟一个占位的按钮 */}
        {/* Simulate a placeholder button */}
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition duration-300">
          Get Started
        </button>

      </div>
    </div>
  )
}

// 导出 App 组件供应用渲染
// Export App component for application rendering
export default App;