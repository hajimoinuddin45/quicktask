import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const userId = "696f87a41ebb24cd3d6ac599";

  useEffect(() => {
    fetch(`http://localhost:8000/analytics/user-stats/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Analytics service not reachable");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading dashboard...</p>;
  }

  if (error) {
    return <p style={{ padding: "40px", color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Dashboard</h2>
      <p>Total Tasks: {stats.totalTasks}</p>
      <p>Completed Tasks: {stats.completedTasks}</p>
      <p>Pending Tasks: {stats.pendingTasks}</p>
      <p>Completion Rate: {stats.completionRate}%</p>
    </div>
  );
}
