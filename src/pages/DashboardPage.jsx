import {
  CalendarCheck2,
  IndianRupee,
  Scissors,
  UsersRound,
} from "lucide-react";
import StatCard from "../components/StatCard";
import { appointments } from "../data/mockData";

export default function DashboardPage() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of today's business activity.</p>
      </header>

      <div className="grid grid-4">
        <StatCard
          title="Today's bookings"
          value="12"
          note="+3 from yesterday"
          icon={CalendarCheck2}
        />
        <StatCard
          title="Active services"
          value="8"
          note="2 categories"
          icon={Scissors}
        />
        <StatCard
          title="Customers"
          value="186"
          note="+14 this month"
          icon={UsersRound}
        />
        <StatCard
          title="Today's revenue"
          value="₹8,450"
          note="Target: ₹12,000"
          icon={IndianRupee}
        />
      </div>

      <div className="grid grid-2">
        <article className="card">
          <h2>Today's appointments</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.customer}</td>
                    <td>{appointment.service}</td>
                    <td>{appointment.time}</td>
                    <td>
                      <span
                        className={`badge status-${appointment.status.toLowerCase()}`}
                      >
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="card">
          <h2>Business summary</h2>
          <p className="muted">
            This section can later display charts for bookings, cancellations,
            staff performance, and revenue.
          </p>
          <div className="placeholder-chart">
            <div style={{ height: "45%" }} />
            <div style={{ height: "70%" }} />
            <div style={{ height: "54%" }} />
            <div style={{ height: "82%" }} />
            <div style={{ height: "66%" }} />
            <div style={{ height: "90%" }} />
          </div>
        </article>
      </div>
    </section>
  );
}
