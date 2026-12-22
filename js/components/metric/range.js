import { createElement } from "../../base/elements.js";

export const createRangeElement = (type, value) => {
  const cssClasses = {
    range: "metric__range",
    circle: "metric__range-circle",
  };

  const rangeElement = createElement("div", cssClasses.range);

  const circleElement = createElement("div", cssClasses.circle);

  rangeElement.append(circleElement);

  /* I’m not sure how to map the actual value (e.g., 75, 761 or 28) to the mockup so that the rendered result is pixel-perfect. */
  let valueOverride = 0;

  switch (type) {
    case "humidity":
      valueOverride = value - 12;

      rangeElement.style.setProperty("--progress", valueOverride);
      return rangeElement;

    case "pressure":
      rangeElement.classList.add("metric__range--dark");

      valueOverride = Math.min(100, Math.max(0, value - 700)) + 17;

      rangeElement.style.setProperty("--progress", valueOverride);
      return rangeElement;

    case "visibility":
      valueOverride = value - 5;

      rangeElement.style.setProperty("--progress", valueOverride);
      return rangeElement;
  }
};
