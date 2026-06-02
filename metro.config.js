const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Esto inyecta tu archivo global.css en el motor de empaquetado de Expo
module.exports = withNativeWind(config, { input: "./global.css" });
