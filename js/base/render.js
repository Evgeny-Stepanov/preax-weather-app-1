export const render = (state) => {
  const selectors = {
    spinner: ".spinner",
    error: ".error",
    content: "main",
  };

  const cssClasses = {
    hide: "hidden",
    show: "visible",
  };

  const spinnerElement = document.querySelector(selectors.spinner);
  const errorElement = document.querySelector(selectors.error);
  const contentElement = document.querySelector(selectors.content);

  spinnerElement.classList.remove(cssClasses.show);
  errorElement.classList.remove(cssClasses.show);
  contentElement.classList.add(cssClasses.hide);

  switch (state.status) {
    case "loading":
      spinnerElement.classList.add(cssClasses.show);
      break;

    case "success":
      contentElement.classList.remove(cssClasses.hide);
      break;

    case "error":
      errorElement.classList.add(cssClasses.show);
      break;
  }
};
