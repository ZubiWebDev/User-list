// src/UserCard.jsx
import React, { useState } from "react";
import { usersData } from "./usersData";

export default function UserCard() {
  const [users, setUsers] = useState([...usersData]);

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const resetUsers = () => {
    setUsers([...usersData]);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Users List</h2>
        <div className="space-x-2">
          <button
            onClick={resetUsers}
            className="px-3 py-1 rounded-md border text-sm hover:bg-gray-100"
          >
            Reset
          </button>
          <span className="text-sm text-gray-500">Remaining: {users.length}</span>
        </div>
      </div>

      <div className="grid gap-4">
        {users.length === 0 ? (
          <div className="p-6 text-center border rounded-md text-gray-600">
            No users left — try Reset.
          </div>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between p-4 border rounded-md shadow-sm bg-white"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-lg font-medium">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-gray-500">
                    {user.email} • {user.role}
                  </div>
                </div>
              </div>

              <button
                onClick={() => deleteUser(user.id)}
                className="px-3 py-1 rounded-md bg-red-600 text-white text-sm hover:opacity-90"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
