import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Phone,
  Calendar,
  Clock,
  Award,
  Stethoscope,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

import api from "@/lib/api";
import { getDoctorById } from "@/data/doctors";
import { DoctorWithTimings } from "@/types/doctor";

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

  const [doctor, setDoctor] = useState<DoctorWithTimings | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<AppointmentFormData>({
    name: "",
    phone: "",
    age: "",
    gender: "",
    date: "",
    time: ""
  });

  const [errors, setErrors] = useState<Partial<AppointmentFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!doctorId) return;
        const data = await getDoctorById(doctorId);
        setDoctor(data);
      } catch {
        setDoctor(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [doctorId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center text-muted-foreground">
          Loading doctor details...
        </div>
        <Footer />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Doctor Not Found</h1>
          <Link to="/doctors" className="btn-primary">
            View Doctors
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const generateAppointmentId = () => {
    const year = new Date().getFullYear();
    return `A/${year}/${Date.now()}`;
  };

  const validateForm = () => {
    const e: Partial<AppointmentFormData> = {};

    if (!formData.name) e.name = "Required";
    if (!/^[6-9]\d{9}$/.test(formData.phone)) e.phone = "Invalid mobile";
    if (!formData.age) e.age = "Required";
    if (!formData.gender) e.gender = "Required";
    if (!formData.date) e.date = "Required";
    if (!formData.time) e.time = "Required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const appointmentId = generateAppointmentId();

    await api.post("/appointments", {
      id: appointmentId,
      doctorId: doctor.id,
      patientId: null,
      status: "PENDING",
      name: formData.name,
      phone: formData.phone,
      age: Number(formData.age),
      gender: formData.gender,
      date: formData.date,
      time: formData.time,
      doctorName: doctor.name,
      department: doctor.department,
      createdAt: new Date().toISOString()
    });

    navigate(`/appointment-slip/${appointmentId}`);
  };

  const handleChange = (field: keyof AppointmentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      {/* HEADER */}
      <section className="gradient-bg py-12">
        <div className="container-custom">
          <Link to={`/doctors/${doctor.id}`} className="text-primary-foreground/80 hover:text-white">
            <ArrowLeft className="inline w-4 h-4 mr-1" />
            Back to Doctor
          </Link>
          <h1 className="text-3xl font-bold text-white mt-2">
            Book Appointment
          </h1>
        </div>
      </section>

      <div className="container-custom py-10 max-w-3xl mx-auto">
        {/* DOCTOR CARD */}
        <div className="card-hospital mb-6">
          <div className="flex gap-6">
            <img src={doctor.image} className="w-28 h-28 rounded-xl object-cover" />
            <div>
              <span className="badge-department">{doctor.department}</span>
              <h2 className="text-xl font-bold">{doctor.name}</h2>
              <p className="text-muted-foreground">{doctor.qualification}</p>
              <p className="text-sm mt-2">
                <Award className="inline w-4 h-4 mr-1" />
                {doctor.experience} yrs |
                <Clock className="inline w-4 h-4 mx-1" />
                {doctor.opdTiming}
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div className="card-hospital mb-6">
            <h3 className="font-semibold mb-4 flex gap-2">
              <User className="w-5 h-5" /> Patient Details
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input placeholder="Full Name" onChange={e => handleChange("name", e.target.value)} />
              <Input placeholder="Mobile" maxLength={10} onChange={e => handleChange("phone", e.target.value)} />
              <Input placeholder="Age" type="number" onChange={e => handleChange("age", e.target.value)} />

              <Select onValueChange={v => handleChange("gender", v)}>
                <SelectTrigger><SelectValue placeholder="Gender" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="card-hospital mb-6">
            <Label>Date</Label>
            <Input type="date" min={today} onChange={e => handleChange("date", e.target.value)} />
          </div>

          <div className="card-hospital mb-6">
            <Label>Time Slot</Label>
            <div className="grid sm:grid-cols-2 gap-4 mt-2">
              <Button type="button" variant={formData.time === "morning" ? "default" : "outline"}
                onClick={() => handleChange("time", "morning")}>
                Morning ({doctor.opdTimings.morning})
              </Button>

              <Button type="button" variant={formData.time === "evening" ? "default" : "outline"}
                onClick={() => handleChange("time", "evening")}>
                Evening ({doctor.opdTimings.evening})
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full h-14 text-lg" disabled={isSubmitting}>
            {isSubmitting ? "Booking..." : "Confirm Appointment"}
          </Button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default BookAppointmentPage;
