/**
 * Helper that handles to css name.
 */
const toCssName = (key) =>
  key.startsWith("--") ? key : key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const unitlessProperties = new Set([
  "opacity",
  "fontWeight",
  "zIndex",
  "lineHeight",
  "flex",
  "flexGrow",
  "flexShrink",
  "order",
]);

/**
 * Helper that handles style ref.
 */
export const styleRef = (values) => (element) => {
  if (!element || !values) return;

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) {
      element.style.removeProperty(toCssName(key));
      return;
    }

    const needsUnit = typeof value === "number" && !key.startsWith("--") && !unitlessProperties.has(key);
    element.style.setProperty(toCssName(key), needsUnit ? `${value}px` : String(value));
  });
};
