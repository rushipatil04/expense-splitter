import React from "react";

export default function Result({ result }) {
  return (
    <div className="mt-6 p-4 border rounded-lg bg-white shadow">
      <h2 className="text-xl font-semibold">Expense Summary</h2>
      <p><b>Total Expense:</b> {result.total}</p>
      <p><b>Each person should pay:</b> {result.equal_share}</p>

      <h3 className="mt-3 font-semibold">Settlements:</h3>
      <ul className="list-disc pl-6">
        {result.settlements.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
