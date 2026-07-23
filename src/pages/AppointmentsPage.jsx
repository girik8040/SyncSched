import { appointments } from "../data/mockData";

export default function AppointmentsPage() {
  return (
    <section className="page">
      <header className="page-header">
        <h1>Appointments</h1>
        <p>View upcoming, completed, and cancelled bookings.</p>
      </header>

      <article className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Service</th>
                <th>Staff</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>#{appointment.id}</td>
                  <td>{appointment.customer}</td>
                  <td>{appointment.service}</td>
                  <td>{appointment.staff}</td>
                  <td>{appointment.date}</td>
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
    </section>
  );
}
