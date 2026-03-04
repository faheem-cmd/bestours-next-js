const withTM = require("next-transpile-modules")(["framer-motion"]);
const withReactSvg = require("next-react-svg");
const path = require("path");

const baseConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "wallpapercave.com",
      },
      {
        protocol: "https",
        hostname: "pinterest.com",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
      {
        protocol: "https",
        hostname: "img.freepik.com",
      },
    ],
  },
  webpack(config, options) {
    return config;
  },
};

const svgConfig = withReactSvg({
  include: path.resolve(__dirname, "src/components/assets"),
});

module.exports = withTM({
  ...baseConfig,
  ...svgConfig,
});
