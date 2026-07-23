import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import { services, staff } from "../data/mockData";
import "./pages.css";

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const selectedServiceId = searchParams.get("service") || "";

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    serviceId: selectedServiceId,
    staffId: "",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = useMemo(
    () =>
      services.map((service) => ({
        value: String(service.id),
        label: `${service.name} - ₹${service.price}`,
      })),
    []
  );

  const staffOptions = useMemo(
    () =>
      staff.map((member) => ({
        value: String(member.id),
        label: `${member.name} - ${member.role}`,
      })),
    []
  );

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1>Book an appointment</h1>
        <p>Create a new customer booking using the form below.</p>
      </header>

      <article className="card booking-card">
        {submitted ? (
          <div className="success-message">
            <h2>Appointment created</h2>
            <p>
              The demo booking was recorded locally. A backend will later save
              it to the database and send confirmation notifications.
            </p>
            <PrimaryButton onClick={() => setSubmitted(false)}>
              Create another booking
            </PrimaryButton>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="form-row">
              <FormField
                label="Customer name"
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
              <FormField
                label="Phone number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form-row">
              <FormField
                label="Service"
                name="serviceId"
                type="select"
                value={form.serviceId}
                onChange={handleChange}
                options={serviceOptions}
                required
              />
              <FormField
                label="Staff member"
                name="staffId"
                type="select"
                value={form.staffId}
                onChange={handleChange}
                options={staffOptions}
                required
              />
            </div>

            <div className="form-row">
              <FormField
                label="Appointment date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                required
              />
              <FormField
                label="Appointment time"
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
                required
              />
            </div>

            <PrimaryButton type="submit">
              Confirm appointment
            </PrimaryButton>
          </form>
        )}
      </article>
    </section>
  );
}
