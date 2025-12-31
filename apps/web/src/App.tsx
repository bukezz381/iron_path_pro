import { Routes, Route } from "react-router-dom";
import { ClientList } from "./components/ClientList"; 
import { ClientDetail } from "./pages/ClientDetail";

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Simple Header for the whole app */}
        <header>
          <h1 className="text-3xl font-black tracking-tight text-white">
            IRON<span className="text-blue-500">PATH</span>
          </h1>
        </header>

        {/* The Router Switchboard */}
        <Routes>
          <Route path="/" element={<ClientList />} />
          <Route path="/clients/:id" element={<ClientDetail />} />
        </Routes>

      </div>
    </div>
  );
}

export default App;