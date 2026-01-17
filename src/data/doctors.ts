import { DoctorWithTimings } from "@/types/doctor";

const API_BASE_URL = "http://localhost:5000";

/**
 * Fetch all doctors (Public Website)
 */
export const getDoctors = async (): Promise<DoctorWithTimings[]> => {
  const res = await fetch(`${API_BASE_URL}/doctors`);
  const data = await res.json();

  return data.map(mapDoctor);
};

/**
 * Fetch single doctor by ID
 */
export const getDoctorById = async (
  id: string
): Promise<DoctorWithTimings> => {
  const res = await fetch(`${API_BASE_URL}/doctors/${encodeURIComponent(id)}`);
  const data = await res.json();
  return mapDoctor(data);
};

/**
 * Map HMS doctor schema → Public UI schema
 */
const mapDoctor = (doc: any): DoctorWithTimings => ({
  id: doc.id, // string like D-2026-xxxx
  name: doc.full_name,
  department: doc.department,
  qualification: doc.qualification,
  experience: Number(doc.experience_years),
  availableDays: doc.available_days,
  opdTiming: `${doc.opd_timings.morning} / ${doc.opd_timings.evening}`,
  opdTimings: doc.opd_timings,
  image: doc.doctor_image?.startsWith("http")
    ? doc.doctor_image
    : `${API_BASE_URL}/${doc.doctor_image}`,
  languages: doc.languages_spoken,
  consultationFee: Number(doc.consultation_fee),
  about: doc.introduction,
});
