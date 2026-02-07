import { useParams, Link, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Phone,
  Stethoscope,
  Download,
  Home,
  FileText,
  Loader2,
  MapPinHouse,
  Hospital,
  PhoneCall,
  Mail,
  FileUser
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useAppointment } from "@/hooks/useAppointments";
import { useDoctor, formatDoctorForDisplay } from "@/hooks/useDoctors";
import { ApiAppointment } from "@/api/api";
import logo from "../../public/logo.png";

const AppointmentSlipPage = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const slipRef = useRef<HTMLDivElement>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [localAppointment, setLocalAppointment] = useState<ApiAppointment | null>(null);

  // Try to fetch from API first
  const { data: apiAppointment, isLoading: loadingAppointment } = useAppointment(appointmentId);

  // Get appointment from API or localStorage fallback
  const appointment = apiAppointment || localAppointment;

  // Fetch doctor based on appointment's doctorId
  const { data: apiDoctor, isLoading: loadingDoctor } = useDoctor(appointment?.doctorId);
  const doctor = apiDoctor ? formatDoctorForDisplay(apiDoctor) : null;

  // Fallback to localStorage if API doesn't find the appointment
  useEffect(() => {
    if (!loadingAppointment && !apiAppointment && appointmentId) {
      const appointments: ApiAppointment[] = JSON.parse(localStorage.getItem("appointments") || "[]");
      const found = appointments.find(a => a.id === appointmentId);
      if (found) {
        setLocalAppointment(found);
      }
    }
  }, [loadingAppointment, apiAppointment, appointmentId]);

  const downloadPDF = async () => {
    if (!slipRef.current || !appointment) return;

    const element = slipRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Appointment_${appointment.id}.pdf`);

    setDownloaded(true);
  };

  if (loadingAppointment || loadingDoctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground mt-4">Loading appointment details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!appointment || !doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Appointment Not Found</h1>
          <p className="text-muted-foreground mb-8">The appointment slip you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Go to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const getTimeSlotLabel = () => {
    if (appointment.time === "morning") {
      return `Morning: ${doctor.opdTimings?.morning || "N/A"}`;
    }
    return `Evening: ${doctor.opdTimings?.evening || "N/A"}`;
  };

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      {/* Success Alert */}
      <section className="container-custom pt-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3"
        >
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h5 className="font-semibold text-green-800 text-lg">Appointment Booked Successfully</h5>
            <p className="text-green-700">
              Appointment No: <span className="font-bold">{appointment.id}</span>
            </p>
          </div>
        </motion.div>
      </section>

      <div className="container-custom py-8">
        <div className="max-w-2xl mx-auto">
          {/* PDF Content - This is what gets converted to PDF */}
          <motion.div
            ref={slipRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-border rounded-xl p-8 shadow-hospital"
          >
            {/* Hospital Letterhead Header */}
            <div className="border-b-2 border-gray-300 pb-3 mb-4">
              <div className="flex items-center justify-between">

                {/* Left: Logo + Hospital Name */}
                <div className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="ArogyaOne Logo"
                    className="w-14 h-14 object-contain"
                  />

                  <div>
                    <h1 className="text-2xl font-semibold  text-primary leading-tight">
                      <span className="font-extrabold">Arogya</span><span className="font-medium">One</span> Hospital
                    </h1>
                    <p className="text-xs text-muted-foreground">
                      One Platform, Complete Healthcare
                    </p>
                  </div>
                </div>

                {/* Right: Address & Contact */}
                <div className="text-right text-sm text-gray-700">
                  <p className="font-medium"><Hospital className="w-4 h-4 text-primary inline mr-1" />Mavdi Chokadi, Rajkot – 360004</p>
                  <p><PhoneCall className="w-4 h-4 text-primary inline mr-1" />+91 91733 16294</p>
                  <p><Mail className="w-4 h-4 text-primary inline mr-1" /> info@arogyaone.com</p>
                </div>
              </div>
            </div>
            <div className="text-center mb-4">
              <h2 className="text-lg font-bold uppercase  tracking-wide">
                Appointment Slip
              </h2>
            </div>

            {/* Appointment Confirmed Card */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h5 className="font-semibold text-green-800">Appointment Confirmed</h5>
              </div>
              <p className="text-green-700 mt-1">
                <strong>Appointment Number: </strong>
                <span className="font-bold">{appointment.id}</span>
              </p>
            </div>

            {/* Patient Information */}
            <div className="mb-6">
              <h6 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <FileUser className="w-4 h-4 text-primary" />
                Patient Information
              </h6>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><span className="text-muted-foreground">Name:</span> <span className="font-medium">{appointment.name}</span></p>
                <p><span className="text-muted-foreground">Mobile:</span> <span className="font-medium">{appointment.phone}</span></p>
                <p><span className="text-muted-foreground">Gender:</span> <span className="font-medium">{appointment.gender}</span></p>
                <p><span className="text-muted-foreground">Age:</span> <span className="font-medium">{appointment.age} years</span></p>
              </div>
            </div>

            <hr className="border-border mb-6" />

            {/* Doctor Information */}
            <div className="mb-6">
              <h6 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-primary" />
                Doctor Information
              </h6>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-bold text-primary text-lg">{doctor.name} <span className="text-foreground font-medium">({doctor.department})</span></p>
                  <p className="text-sm text-muted-foreground">{doctor.qualification}</p>
                </div>
              </div>
            </div>

            <hr className="border-border mb-6" />

            {/* Appointment Details */}
            <div className="mb-6">
              <h6 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Appointment Details
              </h6>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <p><span className="text-muted-foreground">Date:</span> <span className="font-medium">{formatDate(appointment.date)}</span></p>
                <p><span className="text-muted-foreground">Time:</span> <span className="font-medium">{getTimeSlotLabel()}</span></p>
              </div>
            </div>

            <hr className="border-border mb-6" />

            {/* Important Instructions */}
            <div className="mb-6">
              <h6 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Important Instructions
              </h6>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Please arrive 15 minutes early</li>
                <li>Carry this appointment slip</li>
                <li>Bring previous medical records if available</li>
                <li>Carry a valid ID proof (Aadhar/PAN/Driving License)</li>
                <li>Consultation fee: ₹{doctor.consultationFee}</li>
              </ul>
            </div>

            {/* Footer Note */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                This is a system-generated appointment slip and does not require a signature.
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-6"
          >
            <Button
              onClick={downloadPDF}
              disabled={downloaded}
              className="flex-1 btn-primary h-12"
            >
              <Download className="w-5 h-5 mr-2" />
              {downloaded ? "PDF Downloaded" : "Download PDF"}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="flex-1 h-12 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Home className="w-5 h-5 mr-2" />
              Go to Home
            </Button>
          </motion.div>

          {/* Book Another */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-8"
          >
            <Link
              to="/doctors"
              className="text-primary hover:underline font-medium"
            >
              Book Another Appointment →
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AppointmentSlipPage;
