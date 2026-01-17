import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  Clock,
  Calendar,
  Languages,
  IndianRupee,
  ArrowLeft,
  Phone,
  ChevronRight
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getDoctorById } from "@/data/doctors";
import { DoctorWithTimings } from "@/types/doctor";

const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState<DoctorWithTimings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!id) return;
        const data = await getDoctorById(id);
        setDoctor(data);
      } catch (error) {
        console.error("Doctor not found", error);
        setDoctor(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center text-muted-foreground">
          Loading doctor profile...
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
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Doctor Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The doctor you're looking for doesn't exist.
          </p>
          <Link to="/doctors" className="btn-primary">
            View All Doctors
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 gradient-bg">
        <div className="container-custom">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Doctors
          </Link>
        </div>
      </section>

      {/* Profile Section */}
      <section className="container-custom -mt-16 relative z-10 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-hospital p-0 overflow-hidden"
        >
          <div className="grid lg:grid-cols-3 gap-0">
            {/* Image */}
            <div className="lg:col-span-1">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover object-top min-h-[400px]"
              />
            </div>

            {/* Info */}
            <div className="lg:col-span-2 p-8 lg:p-12">
              <span className="badge-department mb-3 inline-block">
                {doctor.department}
              </span>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {doctor.name}
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                {doctor.qualification}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold">{doctor.experience}</p>
                  <p className="text-sm text-muted-foreground">Years Exp.</p>
                </div>

                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-bold">{doctor.opdTiming}</p>
                  <p className="text-sm text-muted-foreground">OPD Timing</p>
                </div>

                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-bold">
                    {doctor.availableDays.join(", ")}
                  </p>
                  <p className="text-sm text-muted-foreground">Available</p>
                </div>

                <div className="bg-secondary rounded-xl p-4 text-center">
                  <IndianRupee className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold">
                    ₹{doctor.consultationFee}
                  </p>
                  <p className="text-sm text-muted-foreground">Consultation</p>
                </div>
              </div>

              {/* Languages */}
              {doctor.languages?.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Languages className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Languages Spoken</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {doctor.languages.map(lang => (
                      <span
                        key={lang}
                        className="px-3 py-1 bg-secondary rounded-full text-sm"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* About */}
              {doctor.about && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-3">About</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {doctor.about}
                  </p>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to={`/book-appointment/${doctor.id}`}
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  Book Appointment
                  <ChevronRight className="w-5 h-5" />
                </Link>

                <a
                  href="tel:+919876543210"
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call for Enquiry
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default DoctorProfile;
