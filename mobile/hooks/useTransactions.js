// import { useCallback, useState } from "react";
// import { API_URL } from "../constants/api";


// export const useTransactions = (userId) => {
//   const [transactions, setTransactions] = useState([]);
//   const [summary, setSummary] = useState({
//     balance: 0,
//     income: 0,
//     expenses: 0,
//   });
//   const [isLoading, setIsLoading] = useState(true);

//   // useCallback is used for performance reasons, it will memoize the function
//   const fetchTransactions = useCallback(async () => {
//     try {
//       const response = await fetch(`${API_URL}/transactions/${userId}`);
//       const data = await response.json();

//       console.log("Transactions API status:", response.status);
//       console.log("Transactions API response:", data);

//       if (!response.ok) {
//       throw new Error(data.error || "Failed to fetch transactions");
//       }
//       setTransactions(data);
//     } catch (error) {
//       console.error("Error fetching transactions:", error);
//     }
//   }, [userId]);

//   const fetchSummary = useCallback(async () => {
//     try {
//       const response = await fetch(`${API_URL}/transactions/summary/${userId}`);
//       const data = await response.json();

//       console.log("Summary API status:", response.status);
//       console.log("Summary API response:", data);

//       if (!response.ok) {
//       throw new Error(data.error || "Failed to fetch summary");
//       }

//       setSummary(data);
//     } catch (error) {
//       console.error("Error fetching summary:", error);
//     }
//   }, [userId]);

//   const loadData = useCallback(async () => {
//     if (!userId) return;

//     setIsLoading(true);
//     try {
//       // can be run in parallel
//       await Promise.all([fetchTransactions(), fetchSummary()]);
//     } catch (error) {
//       console.error("Error loading data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, [fetchTransactions, fetchSummary, userId]);

//   const deleteTransaction = async (id) => {
//     try {
//       const response = await fetch(`${API_URL}/transactions/${id}`, { method: "DELETE" });
//       if (!response.ok) throw new Error("Failed to delete transaction");

//       // Refresh data after deletion
//       await loadData();
      
//     } catch (error) {
//       console.error("Error deleting transaction:", error);
//       throw error
//     }
//   };

//   return { transactions, summary, isLoading, loadData, deleteTransaction };
// };


import { useCallback, useRef, useState } from "react";
import { API_URL } from "../constants/api";

export const useTransactions = (userId) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ balance: 0, income: 0, expenses: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const hasLoaded = useRef(false);

  const fetchTransactions = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to fetch transactions");
      setTransactions(data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  }, [userId]);

  const fetchSummary = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/transactions/summary/${userId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to fetch summary");
      setSummary(data);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  }, [userId]);

  const loadData = useCallback(async () => {
    if (!userId) return;

    // full-screen loader only on the very first load
    if (!hasLoaded.current) setIsLoading(true);

    const t0 = Date.now();
    try {
      await Promise.all([fetchTransactions(), fetchSummary()]);
      hasLoaded.current = true;
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      console.log(`Home data loaded in ${Date.now() - t0} ms`);
      setIsLoading(false);
    }
  }, [fetchTransactions, fetchSummary, userId]);

  const deleteTransaction = async (id) => {
    const response = await fetch(`${API_URL}/transactions/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Failed to delete transaction");
    await loadData();
  };

  return { transactions, summary, isLoading, loadData, deleteTransaction };
};