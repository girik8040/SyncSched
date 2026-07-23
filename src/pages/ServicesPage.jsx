import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/mockData";

export default function ServicesPage() {
  const navigate = useNavigate();

  function handleBook(service) {
    navigate(`/book?service=${service.id}`);
  }

  return (
    <section className="page">
      <header className="page-header">
        <h1>Services</h1>
        <p>Browse and manage the services offered by the business.</p>
      </header>

      <div className="grid grid-3">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onBook={handleBook}
          />
        ))}
      </div>
    </section>
  );
}
