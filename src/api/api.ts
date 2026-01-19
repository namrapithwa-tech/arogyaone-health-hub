// API configuration for connecting to Hospital Management System
const API_BASE_URL = "http://localhost:5000";

// Doctor type matching your HMS API schema
export interface ApiDoctor {
  id: string;
  full_name: string;
  email: string;
  department: string;
  qualification: string;
  experience_years: string;
  languages_spoken: string[];
  available_days: string[];
  opd_timings: {
    morning: string;
    evening: string;
  };
  consultation_fee: string;
  salary: string;
  introduction: string;
  doctor_image: string;
  is_available: boolean;
}

// Appointment type matching your HMS API schema
export interface ApiAppointment {
  id: string;
  doctorId: string;
  patientId: string | null;
  status: string;
  name: string;
  phone: string;
  age: number;
  gender: string;
  date: string;
  time: string;
  doctorName: string;
  department: string;
  createdAt: string;
}

// Fetch all doctors from HMS API
export const fetchDoctors = async (): Promise<ApiDoctor[]> => {
  const response = await fetch(`${API_BASE_URL}/doctors`);
  if (!response.ok) {
    throw new Error("Failed to fetch doctors");
  }
  return response.json();
};

// Fetch single doctor from HMS API
export const fetchDoctorById = async (id: string): Promise<ApiDoctor | null> => {
  const response = await fetch(`${API_BASE_URL}/doctors/${id}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error("Failed to fetch doctor");
  }
  return response.json();
};

// Create appointment in HMS API
export const createAppointment = async (appointment: ApiAppointment): Promise<ApiAppointment> => {
  const response = await fetch(`${API_BASE_URL}/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(appointment),
  });
  if (!response.ok) {
    throw new Error("Failed to create appointment");
  }
  return response.json();
};

// Fetch appointment by ID
export const fetchAppointmentById = async (id: string): Promise<ApiAppointment | null> => {
  const response = await fetch(`${API_BASE_URL}/appointments/${id}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error("Failed to fetch appointment");
  }
  return response.json();
};
