import { useQuery } from "@tanstack/react-query";
import { fetchDoctors, fetchDoctorById, ApiDoctor } from "@/api/api";

// Hook to fetch all doctors
export const useDoctors = () => {
  return useQuery({
    queryKey: ["doctors"],
    queryFn: fetchDoctors,
  });
};

// Hook to fetch single doctor by ID
export const useDoctor = (id: string | undefined) => {
  return useQuery({
    queryKey: ["doctor", id],
    queryFn: () => (id ? fetchDoctorById(id) : Promise.resolve(null)),
    enabled: !!id,
  });
};

// Helper to format API doctor to display-friendly format
export const formatDoctorForDisplay = (doctor: ApiDoctor) => ({
  id: doctor.id,
  name: doctor.full_name,
  department: doctor.department,
  qualification: doctor.qualification,
  experience: parseInt(doctor.experience_years) || 0,
  availableDays: doctor.available_days,
  opdTiming: doctor.opd_timings?.morning || "N/A",
  opdTimings: doctor.opd_timings,
  image: doctor.doctor_image.startsWith("http") 
    ? doctor.doctor_image 
    : `http://localhost:5000/${doctor.doctor_image}`,
  languages: doctor.languages_spoken,
  consultationFee: parseInt(doctor.consultation_fee) || 0,
  about: doctor.introduction,
  email: doctor.email,
  isAvailable: doctor.is_available,
});

export type DisplayDoctor = ReturnType<typeof formatDoctorForDisplay>;
