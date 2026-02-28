export interface Category {
  id: string
  name: string
  color: string
  icon: string
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food & Dining', color: '#22c55e', icon: '🍽️' },
  { id: '2', name: 'Transportation', color: '#3b82f6', icon: '🚗' },
  { id: '3', name: 'Shopping', color: '#eab308', icon: '🛍️' },
  { id: '4', name: 'Entertainment', color: '#a855f7', icon: '🎬' },
  { id: '5', name: 'Bills & Utilities', color: '#ef4444', icon: '💡' },
  { id: '6', name: 'Healthcare', color: '#06b6d4', icon: '🏥' },
  { id: '7', name: 'Other', color: '#6b7280', icon: '📦' },
]

export interface Expense {
  id: string
  description: string
  amount: number
  category: string
  date: string
}