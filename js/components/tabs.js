export const tabs = (tabButtonsParentElement, tabPanelsParentElement) => {
  const tabPanelsElement = [
    ...tabPanelsParentElement.querySelectorAll("[role = 'tabpanel']"),
  ];

  tabButtonsParentElement.addEventListener("click", (event) => {
    const buttonElement = event.target.matches("[role = 'tab']");

    if (buttonElement) {
      const currentButton = event.target;
      const activeButton = tabButtonsParentElement.querySelector(
        "[aria-selected = 'true']",
      );

      const currentButtonAriaControls =
        currentButton.getAttribute("aria-controls");

      const currentPanel = tabPanelsElement.find(
        (panel) => panel.getAttribute("id") === currentButtonAriaControls,
      );
      const activePanel = tabPanelsElement.find((panel) =>
        panel.classList.contains("slider__panel--visible"),
      );

      activeButton.setAttribute("aria-selected", "false");
      activeButton.setAttribute("tabindex", "-1");
      currentButton.setAttribute("aria-selected", "true");
      currentButton.setAttribute("tabindex", "0");

      activePanel.classList.remove("slider__panel--visible");
      activePanel.classList.add("slider__panel--hidden");
      activePanel.setAttribute("aria-hidden", "true");
      currentPanel.classList.remove("slider__panel--hidden");
      currentPanel.classList.add("slider__panel--visible");
      currentPanel.setAttribute("aria-hidden", "false");
    }
  });
};
