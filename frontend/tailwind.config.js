/** @type {import('tailwindcss').Config} */
export default {
  // 告诉 Tailwind 去哪些文件里寻找我们要写的样式类名
  // Tell Tailwind which files to scan for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}