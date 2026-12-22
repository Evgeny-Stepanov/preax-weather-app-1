import { tabs } from "../components/tabs.js";
import { dayData } from "../base/day-data.js";
import { fiveDaysData } from "../base/five-days-data.js";
import { sliderItem } from "../components/slider-item.js";

export const slider = () => {
  const tabButtonsParentElement = document.querySelector(".slider__tabs");
  const tabPanelsParentElement = document.querySelector(".slider__panels");
  const tabHourPanelElement =
    tabPanelsParentElement.querySelector("#panel-24h");
  const tabDaysPanelElement = tabPanelsParentElement.querySelector("#panel-5d");

  tabs(tabButtonsParentElement, tabPanelsParentElement);

  dayData.forEach((data) => {
    tabHourPanelElement.append(sliderItem(data));
  });

  fiveDaysData.forEach((data) => {
    tabDaysPanelElement.append(sliderItem(data));
  });
};
