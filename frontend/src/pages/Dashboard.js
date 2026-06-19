import { useEffect, useState } from "react";
import { getStats } from "../services/dashboardApi";

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(setStats);
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="dashboard">

      <div className="glass welcome">
        <h1>InsightBoard 🚀</h1>
      </div>

      <div className="stats">

        <div className="glass card">
          <h3>Users</h3>
          <h1>{stats.users}</h1>
        </div>

        <div className="glass card">
          <h3>Revenue</h3>
          <h1>₹{stats.revenue}</h1>
        </div>

        <div className="glass card">
          <h3>Orders</h3>
          <h1>{stats.orders}</h1>
        </div>

        <div className="glass card">
          <h3>Growth</h3>
          <h1>{stats.growth}%</h1>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;