import { useCallback, useState } from "react"
import { DEFAULT_CATEGORIES, type Category } from "../types/types"

const CATEGORIES_KEY = 'budget-categories'

export function useBudget() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES)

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

  return {
    categories,
    addCategory,
    deleteCategory
  }
}
