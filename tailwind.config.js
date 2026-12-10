/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1677F8', // 主品牌蓝
          dark: '#145FB8',    // 深蓝
          light: '#70A9F5',   // 辅助蓝
          bg: '#EAF3FF',      // 浅蓝背景
        },
        success: {
          DEFAULT: '#159F78', // 健康绿
          dark: '#0F7559',
          bg: '#DDF6EC',
          light: '#E8F7F4',
        },
        warning: {
          DEFAULT: '#B87512', // 提醒橙
          bg: '#FFF1D6',
        },
        danger: {
          DEFAULT: '#C94A56', // 危险红
          bg: '#FCEAEC',
        },
        text: {
          primary: '#253653',  // 主标题
          body: '#40516B',     // 正文
          secondary: '#65758B',// 辅助文字
          muted: '#8A97A8',    // 弱化文字
        },
        page: '#F5F8FC',       // 页面底色
        card: '#FFFFFF',       // 卡片底色
        border: '#E5ECF4',     // 分割线
        ai: '#1677F8',
        visit: '#159F78',
        medication: '#7654E8',
        care: '#E99A23',
      }
    },
  },
  plugins: [],
}