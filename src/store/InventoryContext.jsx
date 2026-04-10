import { createContext, useContext, useState, useCallback, useEffect } from "react";
// Імпортуємо конкретні функції
import { getInventory } from "../services/inventoryApi.js";

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false); // Виправлено: просто false
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Викликаємо функцію напряму, як імпортували
      const data = await getInventory(); 
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Викликаємо завантаження при монтуванні компонента
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <InventoryContext.Provider value={{ items, loading, error, fetchAll }}>
      {children}
    </InventoryContext.Provider>
  );
}

export const useInventory = () => useContext(InventoryContext);
