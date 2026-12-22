import { createElement } from "../../base/elements.js";
import { WIND_DIRECTION_LABELS } from "./meta.js";

export const createDescriptionElement = ({ type, value, direction }) => {
  const cssClasses = {
    description: "metric__description",
    descriptionSpread: "metric__description--spread",
  };

  const descriptionElement = createElement("p", cssClasses.description);

  const getPressureDescription = (value) => {
    if (value <= 749) return "Пониженное";
    if (value <= 760) return "Нормальное";
    return "Повышенное";
  };

  const getVisibilityDescription = (value) => {
    if (value <= 10) return "Низкая";
    if (value <= 30) return "Нормальная";
    return "Отличная";
  };

  const sunrisePlaceholder = "Прошло: 02:47";
  const sunsetPlaceholder = "Осталось: 05:08";

  switch (type) {
    case "humidity":
      descriptionElement.classList.add(cssClasses.descriptionSpread);

      const leftTextElement = createElement("span");
      leftTextElement.textContent = "0%";

      const rightTextElement = createElement("span");
      rightTextElement.textContent = "100%";

      descriptionElement.append(leftTextElement, rightTextElement);
      break;

    case "pressure":
      descriptionElement.textContent = getPressureDescription(value);
      break;

    case "visibility":
      descriptionElement.textContent = getVisibilityDescription(value);
      break;

    case "sunrise":
      descriptionElement.textContent = sunrisePlaceholder;
      break;

    case "sunset":
      descriptionElement.textContent = sunsetPlaceholder;
      break;

    case "wind":
      descriptionElement.textContent = WIND_DIRECTION_LABELS[direction];
      break;
  }

  return descriptionElement;
};
