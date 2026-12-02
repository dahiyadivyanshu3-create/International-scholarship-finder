import { createContext, useContext, useEffect, useState } from "react";

const SavedContext = createContext(null);

function load() {
  try {
    const v = JSON.parse(localStorage.getItem("savedIds"));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem("savedIds", JSON.stringify(savedIds));
    } catch {
      /* storage na chale to bhi app crash na ho */
    }
  }, [savedIds]);

  const toggleSaved = (id) =>
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );

  const isSaved = (id) => savedIds.includes(id);

  return (
    <SavedContext.Provider value={{ savedIds, toggleSaved, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export const useSaved = () => useContext(SavedContext);