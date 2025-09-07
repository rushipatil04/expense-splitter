import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import Result from "./components/Result.jsx";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:5050";

export default function App() {
  const [friends, setFriends] = useState([{ name: "", amount: "" }]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addFriend = () => setFriends([...friends, { name: "", amount: "" }]);

  const updateFriend = (index, field, value) => {
    const updated = [...friends];
    updated[index][field] = value;
    setFriends(updated);
  };

  const reset = () => {
    setFriends([{ name: "", amount: "" }]);
    setResult(null);
    setError("");
  };

  const splitExpenses = async () => {
    setError("");
    setLoading(true);
    try {
      const payload = {
        friends: friends.map(f => ({
          name: f.name.trim(),
          amount: f.amount === "" ? "" : Number(f.amount)
        }))
      };
      const res = await axios.post(`${API_BASE}/split`, payload);
      setResult(res.data);
    } catch (e) {
      setError(e?.response?.data?.error || "Something went wrong. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Expense Splitter</h1>
      <p className="mb-4 text-sm text-gray-600">
        Enter each friend's name and how much they paid. We'll calculate exact settlements.
      </p>
      <ExpenseForm friends={friends} updateFriend={updateFriend} addFriend={addFriend} />
      <div className="flex gap-3 mt-4">
        <button onClick={splitExpenses} className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-60" disabled={loading}>
          {loading ? "Calculating..." : "Split Expenses"}
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-lg bg-gray-200">Reset</button>
      </div>
      {error && <div className="mt-4 p-3 rounded bg-red-100 text-red-700">{error}</div>}
      {result && <Result result={result} />}
    </div>
  );
}
