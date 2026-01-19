import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import DoctorCard from "@/components/cards/DoctorCard";
import { useDoctors, formatDoctorForDisplay } from "@/hooks/useDoctors";
import { Loader2 } from "lucide-react";

const DoctorsPage = () => {
  const { data: doctors, isLoading, error } = useDoctors();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 gradient-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Our Doctors
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Meet our team of experienced and qualified medical professionals 
              dedicated to providing exceptional healthcare.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Meet Our Experts"
            title="Qualified Medical Professionals"
            description="Our doctors bring years of experience and expertise across various specialties."
          />

          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-3 text-muted-foreground">Loading doctors...</span>
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <p className="text-destructive text-lg">Failed to load doctors. Please try again later.</p>
              <p className="text-muted-foreground mt-2">Make sure your HMS API is running at http://localhost:5000</p>
            </div>
          )}

          {doctors && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.filter(d => d.is_available).map((doctor, index) => (
                <DoctorCard 
                  key={doctor.id} 
                  doctor={formatDoctorForDisplay(doctor)} 
                  index={index} 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Can't Find the Right Specialist?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Contact us and our team will help you find the right doctor for your needs.
            </p>
            <a href="/contact" className="btn-primary inline-block">
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DoctorsPage;
