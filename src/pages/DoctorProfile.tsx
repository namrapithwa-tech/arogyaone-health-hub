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
  ChevronRight,
  Loader2
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useDoctor, useDoctors, formatDoctorForDisplay } from "@/hooks/useDoctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const { data: apiDoctor, isLoading, error } = useDoctor(id);
  const { data: allDoctors } = useDoctors();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground mt-4">Loading doctor profile...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !apiDoctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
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
  const otherDoctors = allDoctors
    ?.filter(d => d.id !== apiDoctor.id && d.is_available)
    .slice(0, 3)
    .map(formatDoctorForDisplay) || [];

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
            {/* Image Section */}
            <div className="lg:col-span-1">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover object-top min-h-[400px]"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop";
                }}
              />
            </div>

            {/* Info Section */}
            <div className="lg:col-span-2 p-8 lg:p-12">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <span className="badge-department mb-3 inline-block">{doctor.department}</span>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {doctor.name}
                  </h1>
                  <p className="text-lg text-muted-foreground">{doctor.qualification}</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Award className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{doctor.experience}</p>
                  <p className="text-sm text-muted-foreground">Years Exp.</p>
                </div>
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-bold text-foreground">{doctor.opdTiming}</p>
                  <p className="text-sm text-muted-foreground">OPD Timing</p>
                </div>
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-bold text-foreground">{doctor.availableDays.join(", ")}</p>
                  <p className="text-sm text-muted-foreground">Available</p>
                </div>
                <div className="bg-secondary rounded-xl p-4 text-center">
                  <IndianRupee className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">₹{doctor.consultationFee}</p>
                  <p className="text-sm text-muted-foreground">Consultation</p>
                </div>
              </div>

              {/* Languages */}
              {doctor.languages && doctor.languages.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Languages className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Languages Spoken</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {doctor.languages.map((lang) => (
                      <span 
                        key={lang} 
                        className="px-3 py-1 bg-secondary rounded-full text-sm text-foreground"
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
                  <h3 className="text-xl font-semibold text-foreground mb-3">About</h3>
                  <p className="text-muted-foreground leading-relaxed">{doctor.about}</p>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to={`/book-appointment/${doctor.id}`} className="btn-primary inline-flex items-center justify-center gap-2">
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

      {/* Other Doctors Section */}
      {otherDoctors.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              Other Specialists You May Like
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherDoctors.map((otherDoctor) => (
                <Link 
                  key={otherDoctor.id} 
                  to={`/doctors/${otherDoctor.id}`}
                  className="card-hospital group"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={otherDoctor.image}
                      alt={otherDoctor.name}
                      className="w-20 h-20 rounded-xl object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop";
                      }}
                    />
                    <div>
                      <span className="text-xs text-primary font-medium">{otherDoctor.department}</span>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {otherDoctor.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{otherDoctor.qualification}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default DoctorProfile;
