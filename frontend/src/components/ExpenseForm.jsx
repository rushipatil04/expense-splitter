import React from "react";

export default function ExpenseForm({ friends, updateFriend, addFriend }) {
  return (
    <div>
      {friends.map((friend, index) => (
        <div key={index} className="flex gap-2 mb-2">
          <input
            type="text"
            placeholder="Friend's Name"
            value={friend.name}
            onChange={(e) => updateFriend(index, "name", e.target.value)}
            className="border p-2 rounded w-1/2"
          />
          <input
            type="number"
            placeholder="Amount Paid"
            value={friend.amount}
            onChange={(e) => updateFriend(index, "amount", e.target.value)}
            className="border p-2 rounded w-1/2"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={addFriend}
        className="px-3 py-1 bg-green-600 text-white rounded-lg"
      >
        + Add Friend
      </button>
    </div>
  );
}
