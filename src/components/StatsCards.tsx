import {useMemo} from "react";
import {DollarSign, Receipt, TrendingDown, TrendingUp} from "lucide-react";
import type { Category, Expense } from "../types/types";
import { Card, CardContent } from "./ui/Card";

interface StatsCardsProps {
    expenses: Expense[]
    categories: Category[]
}
export function StatsCards({ expenses, categories }: StatsCardsProps){
    const stats = useMemo(() => {
        const total = expenses.reduce((sum, e) => sum + e.amount, 0)

        const now = new Date()
        const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1)
        const lastMonthKey = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`

        const thisMonthTotal = expenses
            .filter((e) => e.date.startsWith(currentMonth))
            .reduce((sum, e) => sum + e.amount, 0)

        const lastMonthTotal = expenses
            .filter((e) => e.date.startsWith(lastMonthKey))
            .reduce((sum, e) => sum + e.amount, 0)

        const percentChange = lastMonthTotal > 0
            ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
            : 0

        const byCategory: Record<string, number> = {}
        expenses.forEach((e) => {
            byCategory[e.category] = (byCategory[e.category] || 0) + e.amount
        })

        const topCategory = Object.entries(byCategory).sort((a,b) => b[1] - a[1])[0]
        const topCategoryData = topCategory
            ? categories.find((category) => category.name === topCategory[0])
            : null

        return {
            total,
            thisMonth: thisMonthTotal,
            lastMonth: lastMonthTotal,
            percentChange,
            expenseCount: expenses.length,
            topCategory: topCategoryData,
            topCategoryAmount: topCategory?.[1] || 0,
        }
    }, [expenses, categories])

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount)
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
                <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                            <p className="mt-1 text-2xl font-bold text-card-foreground">{formatCurrency(stats.total)}</p>
                        </div>
                        <div className="rounded-lg bg-primary/10 p-2">
                            <DollarSign className="h-5 w-5 text-primary" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">This Month</p>
                            <p className="mt-1 text-2xl font-bold text-card-foreground">{formatCurrency(stats.thisMonth)}</p>
                            {stats.lastMonth > 0 && (
                                <div className={`mt-1 flex items-center gap-1 text-xs ${stats.percentChange >= 0 ? 'text-destructive' : 'text-primary'}`}>
                                    {stats.percentChange >= 0 ? (
                                        <TrendingUp className="h-3 w-3" />
                                    ) : (
                                        <TrendingDown className="h-3 w-3" />
                                    )}
                                    <span>{Math.abs(stats.percentChange).toFixed(1)}% vs last month</span>
                                </div>
                            )}
                        </div>
                        <div className={`rounded-lg p-2 ${stats.percentChange >= 0 ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                            {stats.percentChange >= 0 ? (
                                <TrendingUp className="h-5 w-5 text-destructive" />
                            ) : (
                                <TrendingDown className="h-5 w-5 text-primary" />
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Transactions</p>
                            <p className="mt-1 text-2xl font-bold text-card-foreground">{stats.expenseCount}</p>
                        </div>
                        <div className="rounded-lg bg-blue-500/10 p-2">
                            <Receipt className="h-5 w-5 text-blue-500" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Top Category</p>
                            {stats.topCategory ? (
                                <>
                                    <p className="mt-1 text-lg font-bold text-card-foreground">
                                        {stats.topCategory.icon} {stats.topCategory.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">{formatCurrency(stats.topCategoryAmount)}</p>
                                </>
                            ) : (
                                <p className="mt-1 text-sm text-muted-foreground">No data yet</p>
                            )}
                        </div>
                        {stats.topCategory && (
                            <div
                                className="rounded-lg p-2"
                                style={{ backgroundColor: `${stats.topCategory.color}20` }}
                            >
                                <span className="text-lg">{stats.topCategory.icon}</span>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}