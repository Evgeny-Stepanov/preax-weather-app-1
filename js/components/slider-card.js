import { createElement, createImageElement } from "../base/elements.js";
import {
  intlDateShortFormat,
  intlDateLongNumericFormat,
  intlTimeZeroPaddedFormat,
  formatIsoDateTime,
} from "../base/date-time.js";
import { capitalizeFirstLetter } from "../base/utils.js";
import { DEGREES_PLURAL_FORMS, pluralize } from "../base/plural.js";

export const createSliderCardElement = (data, type) => {
  const { forecastAt, temperature, condition: weatherCondition } = data;

  const cssClasses = {
    sliderCard: "slider__card card",
    cardIcon: "card__icon",
    cardTemperature: "card__temperature",
    visuallyHidden: "visually-hidden",
  };

  const sliderCardElement = createElement("li", cssClasses.sliderCard);

  const dateTimeElement = createElement("time");
  dateTimeElement.setAttribute("datetime", forecastAt);

  const dateTimeVisibleElement = createElement("span");
  dateTimeVisibleElement.setAttribute("aria-hidden", true);

  const dateTimeA11yElement = createElement("span", cssClasses.visuallyHidden);

  let dateTimeVisibleText = "";
  let dateTimeA11yText = "";

  const temperatureElement = createElement("p", cssClasses.cardTemperature);

  const temperatureVisibleElement = createElement("span");
  temperatureVisibleElement.setAttribute("aria-hidden", true);

  const temperatureA11yElement = createElement(
    "span",
    cssClasses.visuallyHidden,
  );

  let temperatureVisibleText = "";
  let temperatureA11yText = "";

  switch (type) {
    case "hourly":
      const time = formatIsoDateTime(forecastAt, intlTimeZeroPaddedFormat);
      dateTimeVisibleText = time;
      dateTimeA11yText = dateTimeVisibleText;

      temperatureVisibleText = temperature;

      const temperatureValue = temperature.slice(0, -1);
      temperatureA11yText = `${temperatureValue} ${pluralize(Math.abs(temperatureValue), DEGREES_PLURAL_FORMS)}`;

      break;

    case "fiveDay":
      const shortDate = formatIsoDateTime(forecastAt, intlDateShortFormat);
      dateTimeVisibleText = capitalizeFirstLetter(shortDate);

      const longNumericDate = formatIsoDateTime(
        forecastAt,
        intlDateLongNumericFormat,
      );
      dateTimeA11yText = capitalizeFirstLetter(longNumericDate);

      temperatureVisibleText = `от ${temperature.min} до ${temperature.max}`;

      const temperatureMinValue = temperature.min.slice(0, -1);
      const temperatureMaxValue = temperature.max.slice(0, -1);
      temperatureA11yText = `от ${temperatureMinValue} ${pluralize(Math.abs(temperatureMinValue), DEGREES_PLURAL_FORMS)} до ${temperatureMaxValue} ${pluralize(Math.abs(temperatureMaxValue), DEGREES_PLURAL_FORMS)}`;

      break;
  }

  dateTimeVisibleElement.textContent = dateTimeVisibleText;
  dateTimeA11yElement.textContent = dateTimeA11yText;

  dateTimeElement.append(dateTimeVisibleElement, dateTimeA11yElement);

  temperatureVisibleElement.textContent = temperatureVisibleText;
  temperatureA11yElement.textContent = temperatureA11yText;

  temperatureElement.append(temperatureVisibleElement, temperatureA11yElement);

  const imageWrapperElement = createElement("div", cssClasses.cardIcon);

  const imageElement = createImageElement({
    src: weatherCondition.iconPath,
    alt: weatherCondition.text,
    width: 32,
    height: 32,
  });

  imageWrapperElement.append(imageElement);

  sliderCardElement.append(
    dateTimeElement,
    imageWrapperElement,
    temperatureElement,
  );

  return sliderCardElement;
};
