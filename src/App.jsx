import { useState } from 'react'
import Header from './components/Header'
import ExpenseForm from './components/ExpenseForm'
import ExpenseTable from './components/ExpenseTable'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])

  const handleAddExpense = (newExpense) => {
    setExpenses([...expenses, newExpense])
  }

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  return (
    <>
      <Header />
      <div className="flex flex-col md:flex-row gap-6 p-6">
        {/* Form: left side, fits content */}
        <div className="w-full md:w-auto">
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>
        
        {/* Table: right side, takes remaining space */}
        <div className="flex-1 overflow-x-auto">
          <ExpenseTable 
            expenses={expenses} 
            onDeleteExpense={handleDeleteExpense} 
          />
        </div>
      </div>
    </>
  )
}

export default App