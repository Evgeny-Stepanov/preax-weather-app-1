import { createMetricElement } from "../components/metric/metric.js";

export const initMetrics = (data) => {
  const selectors = {
    metricsList: ".metrics__list",
  };

  const metricsListElement = document.querySelector(selectors.metricsList);

  data.forEach((metric) => {
    metricsListElement.append(createMetricElement(metric));
  });
};
