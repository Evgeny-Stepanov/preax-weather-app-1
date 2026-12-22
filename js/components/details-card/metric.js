import { pluralizeIntl } from "../../base/utils.js";

export const metric = (cardMetricElement, title, value) => {
  const timeElement = cardMetricElement.querySelector("time");

  switch (title) {
    case "Влажность": {
      const forms = {
        one: "процент",
        few: "процента",
        many: "процентов",
      };
      cardMetricElement.textContent = value;
      const valueNumber = value.match(/(\d+(?:\.\d+)?)\s/)[1];
      cardMetricElement.setAttribute(
        "aria-label",
        `${valueNumber} ${pluralizeIntl(valueNumber, forms)}`,
      );
      timeElement.remove();
      break;
    }

    case "Давление": {
      const forms = {
        one: "миллиметр",
        few: "миллиметра",
        many: "миллиметров",
      };

      cardMetricElement.textContent = value;

      cardMetricElement.setAttribute(
        "aria-label",
        `${value} ${pluralizeIntl(Math.abs(+value), forms)} ртутного столба`,
      );
      timeElement.remove();
      break;
    }

    case "Видимость": {
      const forms = {
        one: "километр",
        few: "километра",
        many: "километров",
      };

      cardMetricElement.textContent = value;
      const valueNumber = value.match(/(\d+(?:\.\d+)?)\s/)[1];
      cardMetricElement.setAttribute(
        "aria-label",
        `${valueNumber} ${pluralizeIntl(valueNumber, forms)}`,
      );
      timeElement.remove();
      break;
    }

    case "Рассвет":
    case "Закат":
      timeElement.textContent = value;

      const [hours, minutes] = value.split(":");
      const datetimeValue = `${hours.padStart(2, "0")}:${minutes}`;
      timeElement.setAttribute("datetime", datetimeValue);
      break;

    case "Сила ветра": {
      const forms = {
        one: "метр",
        few: "метра",
        many: "метров",
      };

      cardMetricElement.textContent = value;
      const valueNumber = value.match(/(\d+(?:\.\d+)?)\s/)[1];
      cardMetricElement.setAttribute(
        "aria-label",
        `${valueNumber} ${pluralizeIntl(valueNumber, forms)} в секунду`,
      );

      timeElement.remove();
      break;
    }
  }
};
