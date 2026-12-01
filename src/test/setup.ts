import "@testing-library/jest-dom";
import v8 from "node:v8";

// jsdom's global scope has no structuredClone; reuse Node's serializer.
if (typeof globalThis.structuredClone === "undefined") {
  globalThis.structuredClone = <T,>(value: T): T => v8.deserialize(v8.serialize(value)) as T;
}

Object.defineProperty(window, "scrollTo", { writable: true, value: () => {} });

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
