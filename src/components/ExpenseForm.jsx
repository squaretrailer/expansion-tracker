import { useState } from 'react'

export default function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onAddExpense({ title, amount: parseFloat(amount), date })
    setTitle('')
    setAmount('')
    setDate('')
  }

  return (
    <form className="bg-antiqueWhite p-4 rounded-lg shadow-md box-border-2 border-amber-950-500" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4">Add New Expense</h2>
      <p className="text-gray-600 mb-4">
        Enter Your Details below.
      </p>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="title">Name</label>
        <input 
          className="w-full px-3 py-2 border rounded" 
          type="text" 
          id="title" 
          placeholder="Enter your name" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="amount">Amount</label>
        <input 
          className="w-full px-3 py-2 border rounded" 
          type="number" 
          id="amount" 
          placeholder="Enter amount" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2" htmlFor="date">Date</label>
        <input 
          className="w-full px-3 py-2 border rounded" 
          type="date" 
          id="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" type="submit">
        Add Expense
      </button>
    </form>
  )
}