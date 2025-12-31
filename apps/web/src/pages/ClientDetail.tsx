// src/pages/ClientDetail.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { User } from "@ironpath/shared";

interface ClientStats {
  totalWorkouts: number;
  lastActive: string;
  currentStreak: number;
}

export function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [client, setClient] = useState<User | null>(null);
  const [stats, setStats] = useState<ClientStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this fetches from backend. 
    // For now, we simulate finding a user so the page loads.
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/users/${id}`);
        const data = await res.json();
        
        if (data.success) {
          setClient(data.data);
          setStats({
            totalWorkouts: 12,
            lastActive: "2 days ago",
            currentStreak: 3
          });
        }
      } catch (err) {
        console.error("Failed to load client", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (loading) return <div className="p-8 text-slate-400">Loading profile...</div>;
  if (!client) return <div className="p-8 text-red-400">Client not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="text-slate-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
        >
          ← Back to Clients
        </button>
        <div className="flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Assign Workout
            </button>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm flex items-start gap-6">
        <div className="h-20 w-20 bg-slate-700 rounded-full flex items-center justify-center text-2xl font-bold text-slate-400">
            {client.fullName.charAt(0)}
        </div>
        <div>
            <h1 className="text-2xl font-bold text-white">{client.fullName}</h1>
            <p className="text-slate-400 text-sm mt-1">{client.email}</p>
            <div className="mt-3 flex gap-2">
                <span className="bg-green-900/50 text-green-400 px-2 py-0.5 rounded text-xs uppercase font-bold border border-green-900">
                    Active
                </span>
                <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-xs uppercase font-bold">
                    {client.role}
                </span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Total Workouts</p>
            <p className="text-2xl font-bold text-white mt-1">{stats?.totalWorkouts}</p>
        </div>
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Current Streak</p>
            <p className="text-2xl font-bold text-white mt-1">{stats?.currentStreak} Days</p>
        </div>
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Last Active</p>
            <p className="text-2xl font-bold text-white mt-1">{stats?.lastActive}</p>
        </div>
      </div>
    </div>
  );
}