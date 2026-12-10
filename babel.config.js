module.exports = function(api) {
  api.cache(true);
  return {
    presets: [
      "babel-preset-expo",
      "nativewind/babel" // 关键：把 nativewind 放到 presets 里
    ],
    plugins: [], // 保持 plugins 为空
  };
};