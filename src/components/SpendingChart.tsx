import {Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip} from "recharts";
import {useMemo} from "react";
import type { Category } from "../types/types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

interface SpendingChartProps {
    expensesByCategory: Record<string, number>,
    categories: Category[]
}
export function SpendingChart({ expensesByCategory, categories }: SpendingChartProps){

    const chartData = useMemo(() => {
        return Object.entries(expensesByCategory)
            .map(([name, value]) => {
                const category = categories.find((category) => category.name === name)
                return {
                    name,
                    value,
                    color: category?.color || '#6b7280'
                }
            })
            .sort((a,b) => b.value - a.value)
    }, [expensesByCategory, categories])

    const total = useMemo(() => {
        return chartData.reduce((sum, item) => sum + item.value, 0)
    }, [chartData])

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount)
    }

    if (chartData.length === 0) {
        return (
            <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold text-card-foreground">Spending by Category</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                        <p className="text-sm">Add expenses to see your spending breakdown</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="border-border bg-card">
            <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-card-foreground">Spending by Category</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        const data = payload[0].payload
                                        const percentage = ((data.value / total) * 100).toFixed(1)
                                        return (
                                            <div className="rounded-lg border border-border bg-background px-3 py-2 shadow-lg">
                                                <p className="font-medium text-foreground">{data.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {formatCurrency(data.value)} ({percentage}%)
                                                </p>
                                            </div>
                                        )
                                    }
                                    return null
                                }}
                            />
                            <Legend
                                content={({ payload }) => (
                                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                                        {payload?.map((entry, index) => (
                                            <div key={`legend-${index}`} className="flex items-center gap-1.5">
                                                <div
                                                    className="h-2.5 w-2.5 rounded-full"
                                                    style={{ backgroundColor: entry.color }}
                                                />
                                                <span className="text-xs text-muted-foreground">{entry.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}