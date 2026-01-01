import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Stethoscope,
  MapPin,
  Printer,
  Home,
  Download
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { doctors } from "@/data/doctors";

interface Appointment {
  id: string;
  doctorId: number;
  patientId: null;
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

const AppointmentSlipPage = () => {
  const { appointmentId } = useParams();
  
  // Get appointment from localStorage
  const appointments: Appointment[] = JSON.parse(localStorage.getItem("appointments") || "[]");
  const appointment = appointments.find(a => a.id === appointmentId);
  const doctor = appointment ? doctors.find(d => d.id === appointment.doctorId) : null;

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
      return `Morning: ${doctor.opdTimings.morning}`;
    }
    return `Evening: ${doctor.opdTimings.evening}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      {/* Success Header */}
      <section className="gradient-bg py-12">
        <div className="container-custom text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle2 className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2"
          >
            Appointment Confirmed!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-primary-foreground/80"
          >
            Your appointment has been successfully booked
          </motion.p>
        </div>
      </section>

      <div className="container-custom py-10">
        <div className="max-w-2xl mx-auto">
          {/* Appointment Slip Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card-hospital overflow-hidden print:shadow-none"
            id="appointment-slip"
          >
            {/* Slip Header */}
            <div className="bg-primary text-primary-foreground p-6 -mx-6 -mt-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">ArogyaOne Hospital</h2>
                  <p className="text-sm opacity-80">Appointment Slip</p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-80">Booking ID</p>
                  <p className="font-mono font-bold">{appointment.id}</p>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-medium">
                <Clock className="w-4 h-4" />
                Status: {appointment.status}
              </span>
            </div>

            {/* Doctor Details */}
            <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl mb-6">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-xl object-cover object-top"
              />
              <div>
                <p className="text-sm text-primary font-medium">{doctor.department}</p>
                <h3 className="font-bold text-foreground text-lg">{doctor.name}</h3>
                <p className="text-sm text-muted-foreground">{doctor.qualification}</p>
              </div>
            </div>

            {/* Appointment Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Date</span>
                </div>
                <p className="font-semibold text-foreground">{formatDate(appointment.date)}</p>
              </div>
              <div className="p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Time Slot</span>
                </div>
                <p className="font-semibold text-foreground">{getTimeSlotLabel()}</p>
              </div>
            </div>

            {/* Patient Details */}
            <div className="border-t border-border pt-6 mb-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Patient Details
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium text-foreground">{appointment.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium text-foreground">{appointment.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Age</p>
                  <p className="font-medium text-foreground">{appointment.age} years</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="font-medium text-foreground">{appointment.gender}</p>
                </div>
              </div>
            </div>

            {/* Hospital Address */}
            <div className="border-t border-border pt-6 mb-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Hospital Address
              </h4>
              <p className="text-muted-foreground">
                ArogyaOne Hospital<br />
                123, Healthcare Boulevard, Medical City<br />
                Mumbai, Maharashtra - 400001
              </p>
            </div>

            {/* Important Instructions */}
            <div className="bg-accent/30 border border-accent rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <Stethoscope className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-accent-foreground mb-2">Important Instructions</p>
                  <ul className="text-sm text-accent-foreground/80 space-y-1">
                    <li>• Please arrive 15 minutes before your scheduled time</li>
                    <li>• Visit the Registration Desk on the ground floor</li>
                    <li>• Carry a valid ID proof (Aadhar/PAN/Driving License)</li>
                    <li>• Bring any previous medical reports if available</li>
                    <li>• Consultation fee: ₹{doctor.consultationFee}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="text-center p-4 bg-primary/5 rounded-xl">
              <p className="text-sm text-muted-foreground">For any queries or to reschedule, contact:</p>
              <p className="font-bold text-primary text-lg">+91 98765 43210</p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-6 print:hidden"
          >
            <Button 
              onClick={handlePrint}
              className="flex-1 btn-primary h-12"
            >
              <Printer className="w-5 h-5 mr-2" />
              Print Slip
            </Button>
            <Link to="/" className="flex-1">
              <Button 
                variant="outline"
                className="w-full h-12 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
            </Link>
          </motion.div>

          {/* Book Another */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-8 print:hidden"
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

      {/* Print Styles */}
      <style>{`
        @media print {
          header, footer, .print\\:hidden {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .card-hospital {
            box-shadow: none !important;
            border: 1px solid #e5e7eb;
          }
        }
      `}</style>
    </div>
  );
};

export default AppointmentSlipPage;