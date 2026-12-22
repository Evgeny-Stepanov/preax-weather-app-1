import { state } from "../base/state.js";
import { render } from "../base/render.js";
import { delay, assertNonEmptyCollection } from "../base/utils.js";
import { MOCK_REQUEST_DELAY_MS } from "../base/constants.js";

import { initCurrent } from "../sections/current.js";
import { initMetrics } from "../sections/metrics.js";
import { initSlider } from "../sections/slider.js";

export const loadData = async () => {
  state.status = "loading";
  render(state);

  await delay(MOCK_REQUEST_DELAY_MS);

  try {
    const { currentWeatherConditions } =
      await import("./mock-current-weather-conditions.js");
    const { weatherMetrics } = await import("./mock-weather-metrics.js");
    const { hourlyWeather } = await import("./mock-hourly-weather.js");
    const { fiveDayForecast } = await import("./mock-five-day-forecast.js");

    assertNonEmptyCollection(
      currentWeatherConditions,
      "currentWeatherConditionsData",
    );
    assertNonEmptyCollection(weatherMetrics, "weatherMetricsData");
    assertNonEmptyCollection(hourlyWeather, "hourlyWeatherData");
    assertNonEmptyCollection(fiveDayForecast, "fiveDayForecastData");

    initCurrent(currentWeatherConditions);
    initMetrics(weatherMetrics);
    initSlider(hourlyWeather, fiveDayForecast);

    state.status = "success";
  } catch (error) {
    state.status = "error";
    console.error(error);
  }

  render(state);
};
