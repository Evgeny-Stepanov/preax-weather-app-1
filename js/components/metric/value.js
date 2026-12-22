import { UNIT_LABELS } from "./meta.js";
import { createElement } from "../../base/elements.js";
import {
  pluralize,
  PERCENTS_PLURAL_FORMS,
  MILLIMETERS_PLURAL_FORMS,
  KILOMETERS_PLURAL_FORMS,
  METERS_PLURAL_FORMS,
} from "../../base/plural.js";
import {
  formatIsoDateTime,
  intlTimeNumericHourFormat,
} from "../../base/date-time.js";

export const createValueElement = ({ type, value, unit }) => {
  const cssClasses = {
    value: "metric__value",
    visuallyHidden: "visually-hidden",
  };

  let valueElement = createElement("p", cssClasses.value);

  const valueVisibleElement = createElement("span");
  valueVisibleElement.setAttribute("aria-hidden", true);

  let valueA11yElement = createElement("span", cssClasses.visuallyHidden);

  let visibleText = `${value} ${UNIT_LABELS[unit]}`;
  let a11yText = "";

  switch (type) {
    case "humidity":
      a11yText = `${value} ${pluralize(value, PERCENTS_PLURAL_FORMS)}`;
      break;

    case "pressure":
      visibleText = value;
      a11yText = `${value} ${pluralize(value, MILLIMETERS_PLURAL_FORMS)} ртутного столба`;
      break;

    case "visibility":
      a11yText = `${value} ${pluralize(value, KILOMETERS_PLURAL_FORMS)}`;
      break;

    case "sunrise":
    case "sunset": {
      valueElement = createElement("time", cssClasses.value);
      valueElement.setAttribute("datetime", value);

      const time = formatIsoDateTime(value, intlTimeNumericHourFormat);

      visibleText = time;
      a11yText = visibleText;
      break;
    }

    case "wind":
      a11yText = `${value} ${pluralize(value, METERS_PLURAL_FORMS)} в секунду`;
      break;
  }

  valueVisibleElement.textContent = visibleText;
  valueA11yElement.textContent = a11yText;

  valueElement.append(valueVisibleElement, valueA11yElement);

  return valueElement;
};
