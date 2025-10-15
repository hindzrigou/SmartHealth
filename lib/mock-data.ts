export interface Doctor {
  id: string
  name: string
  specialty: string
  city: string
  price: number
  rating: number
  avatar: string
  availability: {
    days: string[]
    slots: { start: string; end: string }[]
  }
}

export interface Appointment {
  id: string
  doctorId: string
  doctorName: string
  specialty: string
  date: string
  time: string
  status: "confirmed" | "pending" | "cancelled"
}

export interface Prescription {
  id: string
  doctorName: string
  date: string
  medications: string[]
  status: "active" | "sent" | "delivered"
}

export interface LabResult {
  id: string
  type: string
  date: string
  status: "completed" | "pending"
  fileUrl?: string
}

export const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Jean Martin",
    specialty: "Cardiologie",
    city: "Lyon",
    price: 50,
    rating: 4.8,
    avatar: "/caring-doctor.png",
    availability: {
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      slots: [
        { start: "09:00", end: "12:00" },
        { start: "14:00", end: "18:00" },
      ],
    },
  },
  {
    id: "2",
    name: "Dr. Sophie Dubois",
    specialty: "Dermatologie",
    city: "Paris",
    price: 60,
    rating: 4.9,
    avatar: "/female-doctor.png",
    availability: {
      days: ["Mon", "Wed", "Fri"],
      slots: [
        { start: "10:00", end: "13:00" },
        { start: "15:00", end: "19:00" },
      ],
    },
  },
  {
    id: "3",
    name: "Dr. Ahmed Benali",
    specialty: "Pédiatrie",
    city: "Marseille",
    price: 45,
    rating: 4.7,
    avatar: "/pediatrician.jpg",
    availability: {
      days: ["Tue", "Thu", "Sat"],
      slots: [
        { start: "08:00", end: "12:00" },
        { start: "14:00", end: "17:00" },
      ],
    },
  },
  {
    id: "4",
    name: "Dr. Marie Lefebvre",
    specialty: "Gynécologie",
    city: "Lyon",
    price: 55,
    rating: 4.9,
    avatar: "/gynecologist-office.png",
    availability: {
      days: ["Mon", "Tue", "Wed", "Thu"],
      slots: [
        { start: "09:00", end: "12:30" },
        { start: "14:30", end: "18:00" },
      ],
    },
  },
]

export const mockAppointments: Appointment[] = [
  {
    id: "1",
    doctorId: "1",
    doctorName: "Dr. Jean Martin",
    specialty: "Cardiologie",
    date: "2025-10-20",
    time: "10:00",
    status: "confirmed",
  },
  {
    id: "2",
    doctorId: "2",
    doctorName: "Dr. Sophie Dubois",
    specialty: "Dermatologie",
    date: "2025-10-25",
    time: "15:30",
    status: "pending",
  },
]

export const mockPrescriptions: Prescription[] = [
  {
    id: "1",
    doctorName: "Dr. Jean Martin",
    date: "2025-10-10",
    medications: ["Aspirine 100mg", "Lisinopril 10mg"],
    status: "active",
  },
  {
    id: "2",
    doctorName: "Dr. Sophie Dubois",
    date: "2025-09-15",
    medications: ["Crème hydratante", "Antibiotique topique"],
    status: "delivered",
  },
]

export const mockLabResults: LabResult[] = [
  {
    id: "1",
    type: "Prise de sang complète",
    date: "2025-09-30",
    status: "completed",
    fileUrl: "#",
  },
  {
    id: "2",
    type: "Radiographie thoracique",
    date: "2025-10-05",
    status: "completed",
    fileUrl: "#",
  },
]
