export const createElement = (type, className) => {
  const element = document.createElement(type);

  if (className) {
    className.split(" ").forEach((cls) => element.classList.add(cls));
  }

  return element;
};

export const createImageElement = ({ src, alt, width, height, className }) => {
  const imageElement = createElement("img", className);

  imageElement.setAttribute("src", src);
  imageElement.setAttribute("alt", alt);
  imageElement.setAttribute("width", width);
  imageElement.setAttribute("height", height);

  return imageElement;
};
