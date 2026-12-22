import { createSliderCardElement } from "../components/slider-card.js";
import { initTabs } from "../components/tabs.js";

export const initSlider = (hourlyData, fiveDayData) => {
  const selectors = {
    tabs: ".slider__tabs",
    panels: ".slider__panels",
    hourlyPanelList: "#panel-24h ul",
    fiveDayPanelList: "#panel-5d ul",
  };

  const tabsElement = document.querySelector(selectors.tabs);
  const panelsElement = document.querySelector(selectors.panels);

  const hourlyPanelListElement = panelsElement.querySelector(
    selectors.hourlyPanelList,
  );
  const fiveDayPanelListElement = panelsElement.querySelector(
    selectors.fiveDayPanelList,
  );

  initTabs(tabsElement, panelsElement);

  hourlyData.forEach((data) => {
    hourlyPanelListElement.append(createSliderCardElement(data, "hourly"));
  });

  fiveDayData.forEach((data) => {
    fiveDayPanelListElement.append(createSliderCardElement(data, "fiveDay"));
  });
};
