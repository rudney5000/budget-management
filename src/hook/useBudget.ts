import { useCallback, useEffect, useState } from "react"
import { DEFAULT_CATEGORIES, type Category, type Expense } from "../types/types"

const CATEGORIES_KEY = 'budget-categories'
const EXPENSES_KEY = 'budget-expenses'

export function useBudget() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const savedCategories = localStorage.getItem(CATEGORIES_KEY)
    const savedExpenses = localStorage.getItem(EXPENSES_KEY)

    if(savedCategories) {
      setCategories(JSON.parse(savedCategories))
    }

    if(savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }

    setIsLoading(true)
  }, [])

  useEffect(() => {
    if(isLoading){
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
    }
  }, [categories, isLoading])

  useEffect(() => {
    if(isLoading){
      localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses))
    }
  }, [expenses, isLoading])

  const addExpense = useCallback((expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID()
    }
    setExpenses(prev => [...prev, newExpense])
  }, [])

  const deleteExpense = useCallback((id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id))
  }, [])

  const addCategory = useCallback((category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID()
    }
    setCategories(prev => [...prev, newCategory])
  }, [])

  const deleteCategory = useCallback((id: string) => {
    setCategories(prev => prev.filter(category => category.id !== id))
  }, [])

  const getExpensesByCategory = useCallback(() => {
    const byCategory: Record<string, number> = {}
    expenses.forEach(expense => {
      byCategory[expense.category] = (byCategory[expense.category] || 0) + expense.amount
    })
    return byCategory
  }, [expenses])

  const getMonthlyExpenses = useCallback(() => {
    const monthly: Record<string, number> = {}
    expenses.forEach(expense => {
      const month = expense.date.slice(0, 7)
      monthly[month] = (monthly[month] || 0) + expense.amount
    })
    return monthly
  }, [expenses])

  return {
    categories,
    addCategory,
    deleteCategory,
    expenses,
    addExpense,
    deleteExpense,
    getExpensesByCategory,
    getMonthlyExpenses
  }
}
