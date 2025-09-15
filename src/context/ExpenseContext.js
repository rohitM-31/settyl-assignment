import React, { createContext, useState, useEffect } from "react";
import {
  getExpenses,
  getCategories,
  saveExpenses,
  saveCategories,
  clearStorage,
} from "../utils/localStorageHelper"; 

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setExpenses(getExpenses());
    setCategories(getCategories());
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    saveCategories(categories);
  }, [categories]);

  const addExpense = (expense) => {
    setExpenses([{ id: Date.now(), ...expense }, ...expenses]);
  };
 const clearAll = () => {
    clearStorage();
    setExpenses([]);
    setCategories(getCategories());
  };

  return (
    <ExpenseContext.Provider
      value={{ expenses, addExpense, categories, setCategories, clearAll }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};
