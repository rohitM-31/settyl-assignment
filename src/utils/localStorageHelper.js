

const EXPENSES_KEY = "expenses";
const CATEGORIES_KEY = "categories";

const defaultCategories = ["Food", "Transport", "Shopping", "Bills", "Other"];

export const getExpenses = () => {
  return JSON.parse(localStorage.getItem(EXPENSES_KEY)) || [];
};

export const getCategories = () => {
  return JSON.parse(localStorage.getItem(CATEGORIES_KEY)) || defaultCategories;
};


export const saveExpenses = (expenses) => {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
};

export const saveCategories = (categories) => {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
};


export const clearStorage = () => {
  localStorage.removeItem(EXPENSES_KEY);
  localStorage.removeItem(CATEGORIES_KEY);
};
