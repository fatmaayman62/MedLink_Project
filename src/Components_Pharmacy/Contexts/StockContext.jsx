import { useContext, useEffect, useState, createContext } from "react";
import { UserContextMain } from "../../ChooseUserPage/UserContext";
import { GetAll_MedicinePharmacy } from "../AllAPISPharmacy";
// Assuming this is the import for your API call
// import { GetAll_MedicinePharmacy } from "../Components/AllAPIS"; 

export let StockContext = createContext();

export default function StockContextProvider({ children }) {
  const { userAuth } = useContext(UserContextMain);
  const userId = userAuth?.id;
  
  const [data, setData] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [outStock, setOutStock] = useState([]);
  const [expiringDate, setExpiringDate] = useState([]);

  // 1. Fetch Data
  async function getAllMedicine() {
    if (!userId) return; // Guard clause if userId isn't available yet
    try {
      // Replace with actual API call logic
      let res = await GetAll_MedicinePharmacy(userId); 
      setData(res || []); 
   
    } catch (error) {
      console.error("Failed to fetch medicines:", error);
    }
  }

  useEffect(() => {
    getAllMedicine();
  }, [userId]);

  // 2. Calculate Total Value 
  // Updated to use "Price" and "Quantity" from your new data structure
  const getTotalForAllMedicines = () => {
    return data.reduce((sum, med) => {
      const price = parseFloat(med.Price) || 0;
      const qty = parseInt(med.Quantity) || 0;
      return sum + (qty * price);
    }, 0).toLocaleString(); // Added toLocaleString for nice formatting (e.g., 1,000)
  };

  // 3. Logic for Filters
  // Note: Based on your data, we check Quantity and Date since "status" wasn't in the raw JSON
  useEffect(() => {
    if (data.length > 0) {
      // Low Stock: Quantity less than 10
      setLowStock(data.filter((med) => med.Quantity > 0 && med.Quantity <= 10));
      
      // Out of Stock: Quantity is 0
      setOutStock(data.filter((med) => med.Quantity === 0));

      // Expiring Soon: Checking if expiry is within the next 30 days
      const today = new Date();
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(today.getDate() + 30);

      const expiring = data.filter((med) => {
        const expiry = new Date(med.ExpiryDate);
        return expiry > today && expiry <= thirtyDaysFromNow;
      });
      setExpiringDate(expiring);
    }
  }, [data]);

  return (
    <StockContext.Provider 
      value={{ 
        data, 
        setData,
        lowStock, 
        setLowStock, 
        expiringDate, 
        setExpiringDate, 
        outStock, 
        setOutStock,
        getTotalForAllMedicines,
        refreshStock: getAllMedicine // Useful to call after adding a new medicine
      }}
    >
      {children}
    </StockContext.Provider>
  );
}