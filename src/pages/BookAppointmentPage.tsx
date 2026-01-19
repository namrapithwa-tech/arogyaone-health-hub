import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Calendar, 
  Clock, 
  Award,
  AlertCircle,
  CheckCircle2,
  Loader2
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useDoctor, formatDoctorForDisplay } from "@/hooks/useDoctors";
import { useCreateAppointment } from "@/hooks/useAppointments";
import { ApiAppointment } from "@/api/api";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AppointmentFormData {
  name: string;
  phone: string;
  age: string;
  gender: string;
  date: string;
  time: string;
}

const BookAppointmentPage = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { data: apiDoctor, isLoading: loadingDoctor } = useDoctor(doctorId);
  const createAppointment = useCreateAppointment();

  const [formData, setFormData] = useState<AppointmentFormData>({
    name: "",
    phone: "",
    age: "",
    gender: "",
    date: "",
    time: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<AppointmentFormData>>({});

  if (loadingDoctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground mt-4">Loading doctor information...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!apiDoctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Doctor Not Found</h1>
          <p className="text-muted-foreground mb-8">The doctor you're looking for doesn't exist.</p>
          <Link to="/doctors" className="btn-primary">
            View All Doctors
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const doctor = formatDoctorForDisplay(apiDoctor);

  const validateForm = (): boolean => {
    const newErrors: Partial<AppointmentFormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter valid 10-digit phone number";
    }
    
    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
    } else if (parseInt(formData.age) < 0 || parseInt(formData.age) > 120) {
      newErrors.age = "Enter valid age";
    }
    
    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }
    
    if (!formData.date) {
      newErrors.date = "Please select appointment date";
    }
    
    if (!formData.time) {
      newErrors.time = "Please select time slot";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateAppointmentId = (): string => {
    const year = new Date().getFullYear();
    const timestamp = Date.now();
    return `A-${year}-${timestamp}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    const appointmentId = generateAppointmentId();
    
    const appointment: ApiAppointment = {
      id: appointmentId,
      doctorId: doctor.id,
      patientId: null,
      status: "PENDING",
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      age: parseInt(formData.age),
      gender: formData.gender,
      date: formData.date,
      time: formData.time,
      doctorName: doctor.name,
      department: doctor.department,
      createdAt: new Date().toISOString(),
    };

    try {
      await createAppointment.mutateAsync(appointment);
      navigate(`/appointment-slip/${appointmentId}`);
    } catch (error) {
      console.error("Failed to create appointment:", error);
      // Fallback to localStorage if API fails
      const existingAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");
      existingAppointments.push(appointment);
      localStorage.setItem("appointments", JSON.stringify(existingAppointments));
      navigate(`/appointment-slip/${appointmentId}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof AppointmentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const isFormValid = formData.name && formData.phone && formData.age && 
                      formData.gender && formData.date && formData.time;

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      {/* Page Header */}
      <section className="gradient-bg py-12">
        <div className="container-custom">
          <Link 
            to={`/doctors/${doctor.id}`}
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Doctor Profile
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Book Your Appointment
          </h1>
          <p className="text-primary-foreground/80 mt-2">
            Fill in the details below to schedule your visit
          </p>
        </div>
      </section>

      <div className="container-custom py-10">
        <div className="max-w-3xl mx-auto">
          {/* Doctor Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="card-hospital mb-6"
          >
            <div className="flex flex-col sm:flex-row gap-6">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-32 h-32 rounded-2xl object-cover object-top shadow-md"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop";
                }}
              />
              <div className="flex-1">
                <span className="badge-department mb-2 inline-block">{doctor.department}</span>
                <h2 className="text-2xl font-bold text-foreground mb-1">{doctor.name}</h2>
                <p className="text-muted-foreground mb-4">{doctor.qualification}</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{doctor.experience} Years Exp.</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{doctor.opdTiming}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{doctor.availableDays.join(", ")}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <form onSubmit={handleSubmit}>
            {/* Patient Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="card-hospital mb-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Patient Details</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter patient name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className={`input-hospital ${errors.name ? "border-destructive" : ""}`}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground font-medium">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className={`input-hospital pl-10 ${errors.phone ? "border-destructive" : ""}`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="text-foreground font-medium">
                    Age <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter age"
                    min="0"
                    max="120"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    className={`input-hospital ${errors.age ? "border-destructive" : ""}`}
                  />
                  {errors.age && (
                    <p className="text-sm text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.age}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-foreground font-medium">
                    Gender <span className="text-destructive">*</span>
                  </Label>
                  <Select 
                    value={formData.gender} 
                    onValueChange={(value) => handleInputChange("gender", value)}
                  >
                    <SelectTrigger className={`input-hospital ${errors.gender ? "border-destructive" : ""}`}>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border border-border">
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && (
                    <p className="text-sm text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.gender}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Date Selection Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="card-hospital mb-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Select Appointment Date</h3>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-foreground font-medium">
                  Preferred Date <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="date"
                  type="date"
                  min={today}
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className={`input-hospital max-w-xs ${errors.date ? "border-destructive" : ""}`}
                />
                {errors.date && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.date}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">
                  Available: {doctor.availableDays.join(", ")}
                </p>
              </div>
            </motion.div>

            {/* Time Slot Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="card-hospital mb-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Select Time Slot</h3>
              </div>

              <div className="space-y-4">
                <Label className="text-foreground font-medium">
                  Available Slots <span className="text-destructive">*</span>
                </Label>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Morning Slot */}
                  {doctor.opdTimings?.morning && (
                    <label 
                      className={`relative flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.time === "morning" 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeSlot"
                        value="morning"
                        checked={formData.time === "morning"}
                        onChange={(e) => handleInputChange("time", e.target.value)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.time === "morning" ? "border-primary" : "border-muted-foreground"
                      }`}>
                        {formData.time === "morning" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Morning Slot</p>
                        <p className="text-sm text-primary font-medium">{doctor.opdTimings.morning}</p>
                      </div>
                      {formData.time === "morning" && (
                        <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-primary" />
                      )}
                    </label>
                  )}

                  {/* Evening Slot */}
                  {doctor.opdTimings?.evening && (
                    <label 
                      className={`relative flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.time === "evening" 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeSlot"
                        value="evening"
                        checked={formData.time === "evening"}
                        onChange={(e) => handleInputChange("time", e.target.value)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.time === "evening" ? "border-primary" : "border-muted-foreground"
                      }`}>
                        {formData.time === "evening" && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Evening Slot</p>
                        <p className="text-sm text-primary font-medium">{doctor.opdTimings.evening}</p>
                      </div>
                      {formData.time === "evening" && (
                        <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-primary" />
                      )}
                    </label>
                  )}
                </div>
                {errors.time && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.time}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Important Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="card-hospital mb-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-3">Important Instructions</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  Please arrive 15 minutes before your scheduled time
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  Carry a valid ID proof (Aadhar/PAN/Driving License)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  Bring previous medical records if available
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  Consultation Fee: ₹{doctor.consultationFee}
                </li>
              </ul>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="btn-primary w-full h-14 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Booking Appointment...
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5 mr-2" />
                    Confirm Appointment
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookAppointmentPage;
