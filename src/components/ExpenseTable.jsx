import { useState } from 'react'

export default function ExpenseTable({ expenses, onDeleteExpense }) {
  const [searchTerm, setSearchTerm] = useState('')

  // Filter expenses by title (case-insensitive)
  const filteredExpenses = expenses.filter(expense =>
    expense.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="w-full box-border p-4 bg-white rounded-lg shadow-md border-cyan-500 border">
      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Expense Table */}
      <table className="w-full bg-white rounded-lg shadow-md border-cyan-500 border">
        <thead>
          <tr className="bg-gray-200">
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Amount</th>
            <th className="py-2 px-4 text-left">Date</th>
            <th className="py-2 px-4 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredExpenses.length === 0 ? (
            <tr>
              <td colSpan="4" className="py-4 text-center text-gray-500">
                No matching expenses found.
              </td>
            </tr>
          ) : (
            filteredExpenses.map((expense) => (
              <tr key={expense.id} className="border-t">
                <td className="py-2 px-4">{expense.title}</td>
                <td className="py-2 px-4">${expense.amount.toFixed(2)}</td>
                <td className="py-2 px-4">{new Date(expense.date).toLocaleDateString()}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => onDeleteExpense(expense.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}