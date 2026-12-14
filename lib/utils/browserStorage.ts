/** Remove this application's local data, including saved AI and SMTP credentials. */
export function clearApplicationLocalStorage(storage: Storage) {
  const keys = Array.from({ length: storage.length }, (_, index) => storage.key(index));
  for (const key of keys) {
    if (key && (key === "application-storage" || key.startsWith("jlb-") || key.startsWith("jlb:"))) {
      storage.removeItem(key);
    }
  }
}
