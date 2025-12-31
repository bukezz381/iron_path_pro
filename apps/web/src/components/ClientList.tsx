import { useEffect, useState } from "react";
import { User } from "@ironpath/shared";
import { useNavigate } from "react-router-dom"; // Assuming standard routing

export function ClientList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(""); // 1. Search State
  const navigate = useNavigate();

  // Load users from the backend automatically
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUsers(data.data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  // 2. Filter Logic
  const filteredUsers = users.filter((user) =>
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-700 flex justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Active Clients</h2>
          <span className="text-sm text-slate-400">Total: {users.length}</span>
        </div>

        {/* 3. Search Input */}
        <input
          type="text"
          placeholder="Search clients..."
          className="bg-slate-900 border border-slate-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="p-8 text-center text-slate-500">Loading clients...</div>
      ) : (
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 text-slate-400 text-xs uppercase">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  // 4. Clickable Row to Navigate
                  onClick={() => navigate(`/clients/${user.id}`)}
                  className="hover:bg-slate-700/50 transition-colors cursor-pointer group"
                >
                  <td className="p-4 font-medium text-white group-hover:text-blue-400 transition-colors">
                    {user.fullName}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        user.role === "trainer"
                          ? "bg-purple-900 text-purple-200"
                          : "bg-blue-900 text-blue-200"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-green-400 text-sm">Active</td>
                </tr>
              ))
            ) : (
              // 5. Empty State for Search
              <tr>
                <td colSpan={3} className="p-8 text-center text-slate-500">
                  No clients found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}