import { Wallet } from "lucide-react"
import { CategoryManager } from "./components/CategoryManager"
import { useBudget } from "./hook/useBudget"
import { ExpenseForm } from "./components/ExpenseForm"
import { StatsCards } from "./components/StatsCards"
import { SpendingChart } from "./components/SpendingChart"
import { MonthlyChart } from "./components/MonthlyChart"
import { ExpenseList } from "./components/ExpenseList"

function App() {

  const { 
    categories, 
    addCategory, 
    deleteCategory, 
    addExpense,
    expenses,
    getExpensesByCategory,
    getMonthlyExpenses,
    deleteExpense 
  } = useBudget()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:p-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Wallet className="h-5 w-5 text-primary-foreground"/>
            </div>
            <div>
                <h1 className="text-xl font-bold text-foreground">Budget Manager</h1>
                <p className="text-sm text-muted-foreground">Track your expenses</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CategoryManager
              categories={categories}
              onAddCategory={addCategory}
              onDeleteCategory={deleteCategory}
            />
            <ExpenseForm 
              categories={categories} 
              onAddExpense={addExpense}
              />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:p-8">
        <div className="space-y-6">
          <StatsCards
            expenses={expenses}
            categories={categories}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <SpendingChart
                expensesByCategory={getExpensesByCategory()}
                categories={categories}
            />
            <MonthlyChart
              monthlyExpenses={getMonthlyExpenses()}
            />
          </div>
          <ExpenseList
            expenses={expenses}
            categories={categories}
            onDeleteExpense={deleteExpense}
          />
        </div>
      </main>
    </div>
  )
}

export default App
