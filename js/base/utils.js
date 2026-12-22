export const debounce = (func, delay) => {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
};

export const toConsole = (value) => console.log(value);

export const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const assertNonEmptyCollection = (value, label) => {
  if (Array.isArray(value)) {
    if (value.length === 0) throw new Error(`${label}: empty array`);
    return;
  }

  if (value && typeof value === "object") {
    if (Object.keys(value).length === 0)
      throw new Error(`${label}: empty object`);
    return;
  }

  throw new Error(`${label}: expected non-empty array or object`);
};

export const capitalizeFirstLetter = (string) =>
  string.charAt(0).toUpperCase() + string.slice(1);
