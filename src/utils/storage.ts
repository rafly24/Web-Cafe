const storage = typeof window === "undefined" ? null : localStorage;

const getLocalStorage = (key: string) => {
  const data = storage?.getItem(key);
  return data ? JSON.parse(data) : null;
};
const setLocalStorage = (key: string, value: string) => {
  storage?.setItem(key, JSON.stringify(value));
};
const removeLocalStorage = (key: string) => storage?.removeItem(key);
export { getLocalStorage, setLocalStorage, removeLocalStorage };
