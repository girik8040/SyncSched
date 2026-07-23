import { staff } from "../data/mockData";

export default function StaffPage() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>Staff</h1>
        <p>Manage staff members, assignments, availability, and leave.</p>
      </header>

      <div className="grid grid-3">
        {staff.map((member) => (
          <article className="card" key={member.id}>
            <div className="staff-avatar">{member.name.charAt(0)}</div>
            <h3>{member.name}</h3>
            <p className="muted">{member.role}</p>
            <span className="badge">{member.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
