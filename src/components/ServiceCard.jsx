import { Clock3, IndianRupee } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import "./components.css";

export default function ServiceCard({ service, onBook }) {
  return (
    <article className="card service-card">
      <div className="service-icon">{service.icon}</div>
      <div>
        <h3>{service.name}</h3>
        <p className="muted">{service.description}</p>
      </div>
      <div className="service-meta">
        <span>
          <Clock3 size={16} /> {service.duration} min
        </span>
        <span>
          <IndianRupee size={16} /> {service.price}
        </span>
      </div>
      <PrimaryButton onClick={() => onBook(service)}>Book service</PrimaryButton>
    </article>
  );
}
