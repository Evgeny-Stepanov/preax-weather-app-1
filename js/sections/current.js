import { pluralize, DEGREES_PLURAL_FORMS } from "../base/plural.js";
import { capitalizeFirstLetter } from "../base/utils.js";
import {
  formatIsoDateTime,
  intlDateLongNumericFormat,
  intlDateLongZeroPaddedFormat,
  intlTimeZeroPaddedFormat,
} from "../base/date-time.js";

export const initCurrent = (data) => {
  const {
    location,
    observedAt,
    temperature,
    condition: weatherCondition,
    feelsLike,
  } = data;

  const selectors = {
    current: ".current",
    location: ".current__location",
    dateTime: "time",
    time: ".current__time",
    temperature: ".current__temperature",
    condition: ".current__condition",
    feeling: ".current__feeling",
    visibleText: "span[aria-hidden='true']",
    a11yText: "span.visually-hidden",
  };

  const currentElement = document.querySelector(selectors.current);
  const locationElement = currentElement.querySelector(selectors.location);
  const dateTimeElement = currentElement.querySelector(selectors.dateTime);
  const dateVisibleElement = dateTimeElement.querySelector(
    selectors.visibleText,
  );
  const dateA11yElement = dateTimeElement.querySelector(selectors.a11yText);
  const timeElement = dateTimeElement.querySelector(selectors.time);
  const temperatureElement = currentElement.querySelector(
    selectors.temperature,
  );
  const temperatureVisibleElement = temperatureElement.querySelector(
    selectors.visibleText,
  );
  const temperatureA11yTextElement = temperatureElement.querySelector(
    selectors.a11yText,
  );
  const conditionElement = currentElement.querySelector(selectors.condition);
  const feelingElement = currentElement.querySelector(selectors.feeling);
  const feelingVisibleTextElement = feelingElement.querySelector(
    selectors.visibleText,
  );
  const feelingA11yElement = feelingElement.querySelector(selectors.a11yText);

  locationElement.textContent = location;
  dateTimeElement.setAttribute("datetime", observedAt);

  const longZeroPaddedDate = formatIsoDateTime(
    observedAt,
    intlDateLongZeroPaddedFormat,
  );
  dateVisibleElement.textContent = capitalizeFirstLetter(longZeroPaddedDate);

  const longNumericDate = formatIsoDateTime(
    observedAt,
    intlDateLongNumericFormat,
  );
  dateA11yElement.textContent = capitalizeFirstLetter(longNumericDate);

  timeElement.textContent = formatIsoDateTime(
    observedAt,
    intlTimeZeroPaddedFormat,
  );

  temperatureVisibleElement.textContent = temperature;

  const temperatureValue = temperature.slice(0, -1);
  temperatureA11yTextElement.textContent = `${temperatureValue} ${pluralize(Math.abs(temperatureValue), DEGREES_PLURAL_FORMS)}`;

  conditionElement.textContent = weatherCondition.text;
  conditionElement.style.setProperty(
    "--icon-url",
    `url(${weatherCondition.iconPath})`,
  );

  feelingVisibleTextElement.textContent = feelsLike;

  const feelingTemperatureValue = feelsLike.match(/([+-]?\d+)\s*°$/)[1];
  feelingA11yElement.textContent = `Ощущается как ${feelingTemperatureValue} ${pluralize(Math.abs(feelingTemperatureValue), DEGREES_PLURAL_FORMS)}`;
};
