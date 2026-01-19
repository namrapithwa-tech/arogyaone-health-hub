import { useMutation, useQuery } from "@tanstack/react-query";
import { createAppointment, fetchAppointmentById, ApiAppointment } from "@/api/api";

// Hook to create a new appointment
export const useCreateAppointment = () => {
  return useMutation({
    mutationFn: createAppointment,
  });
};

// Hook to fetch appointment by ID
export const useAppointment = (id: string | undefined) => {
  return useQuery({
    queryKey: ["appointment", id],
    queryFn: () => (id ? fetchAppointmentById(id) : Promise.resolve(null)),
    enabled: !!id,
  });
};
