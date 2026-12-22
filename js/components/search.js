import { toConsole, debounce } from "../base/utils.js";
import { SEARCH_DEBOUNCE_MS } from "../base/constants.js";

export const initSearch = () => {
  const selectors = {
    search: ".search",
    form: "form",
    input: ".search__input",
  };

  const searchElement = document.querySelector(selectors.search);
  const formElement = searchElement.querySelector(selectors.form);
  const inputElement = searchElement.querySelector(selectors.input);

  const submitHandler = () => {
    formElement.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  };

  const resetHandler = () => {
    formElement.addEventListener("reset", () => {
      requestAnimationFrame(() => {
        void inputElement.offsetWidth;
      });
    });
  };

  const inputHandler = (event) => {
    const cleanValue = event.target.value.trim();

    if (!cleanValue) {
      return;
    }

    toConsole(cleanValue);
  };

  const debouncedInputHandler = debounce(inputHandler, SEARCH_DEBOUNCE_MS);

  inputElement.addEventListener("input", debouncedInputHandler);

  submitHandler();
  resetHandler();
};
