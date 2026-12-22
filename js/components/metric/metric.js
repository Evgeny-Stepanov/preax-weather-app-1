import { createElement, createImageElement } from "../../base/elements.js";
import { METRIC_META } from "./meta.js";
import { METRIC_ICON_FOLDER } from "../../base/constants.js";
import { createValueElement } from "./value.js";
import { createRangeElement } from "./range.js";
import { createDescriptionElement } from "./description.js";

export const createMetricElement = (data) => {
  const { type, value, unit, direction } = data;

  const cssClasses = {
    metricItem: "metrics__item metric",
    metricWind: "metric--wind",
    title: "metric__title",
    icon: "metric__icon",
  };

  const metricElement = createElement("li", cssClasses.metricItem);

  const titleElement = createElement("h3", cssClasses.title);

  const meta = METRIC_META[type];

  titleElement.textContent = meta.title;

  const imageWrapperElement = createElement("div", cssClasses.icon);

  const imageSrc = `${METRIC_ICON_FOLDER}/${meta.icon}.png`;

  const imageElement = createImageElement({
    src: imageSrc,
    alt: meta.title,
    width: 32,
    height: 32,
  });

  imageWrapperElement.append(imageElement);

  if (type === "wind") {
    metricElement.classList.add(cssClasses.metricWind);
    imageElement.style.setProperty("--rotate", direction);
  }

  const valueElement = createValueElement({ type, value, unit });

  metricElement.append(titleElement, imageWrapperElement, valueElement);

  const rangeElement = createRangeElement(type, value);

  if (rangeElement) {
    metricElement.append(rangeElement);
  }

  const descriptionElement = createDescriptionElement({
    type,
    value,
    direction,
  });

  metricElement.append(descriptionElement);

  return metricElement;
};
