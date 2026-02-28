import {Trash2} from "lucide-react";
import type { Category, Expense } from "../types/types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

interface ExpenseListProps {
    expenses: Expense[]
    categories: Category[]
    onDeleteExpense: (id: string) => void
}
export function ExpenseList({ expenses, categories, onDeleteExpense }: ExpenseListProps){

    const getCategoryColor = (categoryName: string) => {
        const category = categories.find((category) => category.name === categoryName)
        return category?.color || '#6b7280'
    }

    const getCategoryIcon = (categoryName: string) => {
        const category = categories.find((category) => category.name === categoryName)
        return category?.icon || '📦'
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        })
    }

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount)
    }

    return(
        <Card className="border-border bg-card">
            <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-card-foreground">Recent Expenses</CardTitle>
            </CardHeader>
            <CardContent>
                {expenses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                        <p className="text-sm">No expenses yet</p>
                        <p className="text-xs">Add your first expense to get started</p>
                    </div>
                ): (
                    <div className="h-[400px] overflow-y-auto pr-4">
                        <div className="space-y-3">
                            {expenses.map((expense) => (
                                <div
                                    key={expense.id}
                                    className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 p-3 transition-colors hover:bg-secondary"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="flex h-10 w-10 items-center justify-center rounded-lg text-lg"
                                            style={{ backgroundColor: `${getCategoryColor(expense.category)}20` }}
                                        >
                                            {getCategoryIcon(expense.category)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-card-foreground">{expense.description}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span
                                                    className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
                                                    style={{
                                                        backgroundColor: `${getCategoryColor(expense.category)}20`,
                                                        color: getCategoryColor(expense.category),
                                                    }}
                                                >
                                                  {expense.category}
                                                </span>
                                                <span>{formatDate(expense.date)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold text-card-foreground">
                                          {formatCurrency(expense.amount)}
                                        </span>
                                        <button
                                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                            onClick={() => onDeleteExpense(expense.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            <span className="sr-only">Delete expense</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}