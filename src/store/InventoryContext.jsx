import { createContext, useContext, useState } from "react";

// TODO: замінити на getInventory() з inventoryApi.js
const MOCK_ITEMS = [
  { id: "1", inventory_name: "Томас", description: "котик" },
  { id: "2", inventory_name: "Джеррі", description: "котик" },
  { id: "3", inventory_name: "Пай", description: "котик" }
];

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  // TODO: замінити useState(MOCK_ITEMS) на useState([])
  // TODO: додати useEffect(() => { getInventory().then(setItems).catch(...).finally(...) }, [])
  // TODO: додати loading і error стейти
  const [items, setItems] = useState(MOCK_ITEMS);

  return (
    <InventoryContext.Provider value={{ items, setItems }}>
      {children}
    </InventoryContext.Provider>
  );
}

export const useInventory = () => useContext(InventoryContext);
