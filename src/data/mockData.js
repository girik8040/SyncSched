export const services = [
  {
    id: 1,
    name: "Haircut",
    description: "Professional haircut and basic styling.",
    duration: 45,
    price: 500,
    icon: "✂️",
  },
  {
    id: 2,
    name: "Facial Treatment",
    description: "Deep cleansing and skin rejuvenation treatment.",
    duration: 60,
    price: 1200,
    icon: "✨",
  },
  {
    id: 3,
    name: "Consultation",
    description: "One-to-one consultation with a service specialist.",
    duration: 30,
    price: 300,
    icon: "💬",
  },
  {
    id: 4,
    name: "Massage",
    description: "Relaxing full-body wellness massage.",
    duration: 75,
    price: 1800,
    icon: "🌿",
  },
];

export const appointments = [
  {
    id: 1001,
    customer: "Ananya Rao",
    service: "Haircut",
    staff: "Riya",
    date: "15 Jul 2026",
    time: "10:00 AM",
    status: "Confirmed",
  },
  {
    id: 1002,
    customer: "Rahul Menon",
    service: "Consultation",
    staff: "Amit",
    date: "15 Jul 2026",
    time: "11:30 AM",
    status: "Pending",
  },
  {
    id: 1003,
    customer: "Meera Shah",
    service: "Facial Treatment",
    staff: "Riya",
    date: "15 Jul 2026",
    time: "2:00 PM",
    status: "Confirmed",
  },
];

export const staff = [
  { id: 1, name: "Riya Sharma", role: "Senior Stylist", status: "Available" },
  { id: 2, name: "Amit Verma", role: "Consultant", status: "Busy" },
  { id: 3, name: "Neha Singh", role: "Therapist", status: "On Leave" },
];
