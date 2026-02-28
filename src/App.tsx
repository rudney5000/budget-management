function App() {

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">Header</header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:p-8">
        <div className="space-y-6">
          <div className="border">Stats Card</div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border">Spending Chart</div>
            <div className="border">Monthly Chart</div>
          </div>
          <div className="border">Expense List</div>
        </div>
      </main>
    </div>
  )
}

export default App
