export const initTabs = (tabsElement, panelsElement) => {
  const selectors = {
    tab: "[role = 'tab']",
    activeTab: "[role = 'tab'][aria-selected = 'true']",
    panel: "[role = 'tabpanel']",
    panelList: "ul",
  };

  const cssClasses = {
    visiblePanel: "slider__panel--visible",
    hiddenPanel: "slider__panel--hidden",
  };

  const panelItems = [...panelsElement.querySelectorAll(selectors.panel)];

  tabsElement.addEventListener("click", (event) => {
    const clickedTabElement = event.target.closest(selectors.tab);
    const activeTabElement = event.currentTarget.querySelector(
      selectors.activeTab,
    );

    if (!clickedTabElement || clickedTabElement === activeTabElement) {
      return;
    }

    const clickedPanelElement = panelItems.find(
      (panel) => panel.id === clickedTabElement.getAttribute("aria-controls"),
    );
    const activePanelElement = panelItems.find((panel) =>
      panel
        .querySelector(selectors.panelList)
        .classList.contains(cssClasses.visiblePanel),
    );

    const clickedPanelListElement = clickedPanelElement.querySelector(
      selectors.panelList,
    );
    const activePanelListElement = activePanelElement.querySelector(
      selectors.panelList,
    );

    activeTabElement.setAttribute("aria-selected", "false");
    activeTabElement.setAttribute("tabindex", "-1");
    activePanelListElement.classList.remove(cssClasses.visiblePanel);
    activePanelListElement.classList.add(cssClasses.hiddenPanel);

    clickedTabElement.setAttribute("aria-selected", "true");
    clickedTabElement.setAttribute("tabindex", "0");
    clickedPanelListElement.classList.remove(cssClasses.hiddenPanel);
    clickedPanelListElement.classList.add(cssClasses.visiblePanel);
  });
};
