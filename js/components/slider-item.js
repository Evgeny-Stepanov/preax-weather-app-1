import { pluralizeIntl } from "../base/utils.js";
import { DEGREE_FORMS } from "../base/constants.js";

export const sliderItem = (data) => {
  const {
    time,
    iconPath,
    iconAlt,
    temperature,
    date,
    datetimeAttr,
    ariaLabel,
  } = data;

  const getDegrees = (temperature) => temperature.match(/[+-]?\d+(?=°)/g) || [];

  const degreesGenitive = (num) => {
    const n = Math.abs(num);
    const lastDigit = n % 10;
    const lastTwo = n % 100;

    if (lastDigit === 1 && lastTwo !== 11) {
      return "градуса";
    }
    return "градусов";
  };

  const sliderTemplate = document.querySelector("#slider-template");
  const sliderItemElement = sliderTemplate.content.cloneNode(true);

  const sliderDateTimeElement =
    sliderItemElement.querySelector(".item__datetime");
  const sliderIconElement = sliderItemElement.querySelector("img");
  const sliderTemperatureElement =
    sliderItemElement.querySelector(".item__temperature");

  if (time) {
    sliderDateTimeElement.textContent = time;
    sliderDateTimeElement.setAttribute("datetime", time);
  } else {
    sliderDateTimeElement.textContent = date;
    sliderDateTimeElement.setAttribute("aria-label", ariaLabel);
    sliderDateTimeElement.setAttribute("datetime", datetimeAttr);
  }

  sliderIconElement.src = iconPath;
  sliderIconElement.alt = iconAlt;

  sliderTemperatureElement.textContent = temperature;

  const degrees = getDegrees(temperature);
  let label;

  if (degrees.length === 1) {
    label = `${degrees[0]} ${pluralizeIntl(Math.abs(+degrees[0]), DEGREE_FORMS)}`;
  } else if (degrees.length === 2) {
    label = `от ${degrees[0]} ${degreesGenitive(+degrees[0])} до ${degrees[1]} ${degreesGenitive(+degrees[1])}`;
  }

  sliderTemperatureElement.setAttribute("aria-label", label);

  return sliderItemElement;
};
