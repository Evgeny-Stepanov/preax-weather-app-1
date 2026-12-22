import { WEATHER_ICON_FOLDER } from "./constants.js";
import { getDayOrNight } from "./utils.js";

const createWeatherItem = (time, icon, iconAlt, temperature) => ({
  time,
  iconPath: `${WEATHER_ICON_FOLDER}/${getDayOrNight(time)}/${icon}`,
  iconAlt,
  temperature,
});

export const dayData = [
  createWeatherItem("12:00", "broken-clouds.png", "Облачно", "-7°"),
  createWeatherItem("15:00", "broken-clouds.png", "Облачно", "-5°"),
  createWeatherItem("18:00", "broken-clouds.png", "Облачно", "-7°"),
  createWeatherItem("21:00", "broken-clouds.png", "Облачно", "-9°"),
  createWeatherItem("00:00", "broken-clouds.png", "Облачно", "-11°"),
  createWeatherItem("03:00", "snow.png", "Снег", "-15°"),
];
