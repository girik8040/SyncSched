import "./components.css";

export default function StatCard({ title, value, note, icon: Icon }) {
  return (
    <article className="card stat-card">
      <div className="stat-icon">{Icon && <Icon size={22} />}</div>
      <div>
        <p className="stat-title">{title}</p>
        <h2 className="stat-value">{value}</h2>
        <p className="stat-note">{note}</p>
      </div>
    </article>
  );
}
