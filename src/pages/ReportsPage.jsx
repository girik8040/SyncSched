export default function ReportsPage() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>Reports</h1>
        <p>Track revenue, service demand, and staff performance.</p>
      </header>

      <div className="grid grid-3">
        <article className="card">
          <h3>Revenue report</h3>
          <p className="muted">
            Daily, weekly, and monthly revenue summaries will appear here.
          </p>
        </article>
        <article className="card">
          <h3>Service popularity</h3>
          <p className="muted">
            Compare the number of bookings for each service.
          </p>
        </article>
        <article className="card">
          <h3>Staff performance</h3>
          <p className="muted">
            Review completed appointments and customer ratings.
          </p>
        </article>
      </div>
    </section>
  );
}
