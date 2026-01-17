import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Users,
  Stethoscope,
  FlaskConical,
  Pill,
  Scissors,
  Receipt,
  CalendarCheck,
  ChevronRight,
  Shield,
  Clock,
  Award,
  HeartPulse
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/cards/FeatureCard";
import DoctorCard from "@/components/cards/DoctorCard";
import DepartmentCard from "@/components/cards/DepartmentCard";
import TestimonialCard from "@/components/cards/TestimonialCard";

import { getDoctors } from "@/data/doctors";
import { departments } from "@/data/departments";
import { DoctorWithTimings } from "@/types/doctor";

const features = [
  { title: "OPD Services", description: "Efficient outpatient services with minimal wait times.", icon: Stethoscope },
  { title: "Patient Care", description: "Comprehensive care with personalized treatment plans.", icon: Users },
  { title: "Diagnostics", description: "Advanced diagnostic facilities including CT, MRI, and lab tests.", icon: FlaskConical },
  { title: "Pharmacy", description: "24/7 pharmacy with all essential medicines.", icon: Pill },
  { title: "Surgery", description: "Modern operation theatres with expert surgeons.", icon: Scissors },
  { title: "Follow-Up", description: "Continuous care with scheduled follow-ups.", icon: CalendarCheck },
];

const stats = [
  { value: "25+", label: "Years of Excellence", icon: Award },
  { value: "50+", label: "Expert Doctors", icon: Stethoscope },
  { value: "10K+", label: "Patients Treated", icon: HeartPulse },
  { value: "24/7", label: "Emergency Care", icon: Clock },
];

const testimonials = [
  {
    name: "Suresh Mehta",
    role: "Heart Surgery Patient",
    content: "The cardiac team at ArogyaOne saved my life. Exceptional care.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    name: "Anita Deshmukh",
    role: "Mother of Pediatric Patient",
    content: "Child-friendly environment and compassionate doctors.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    name: "Ramesh Patil",
    role: "Orthopedic Patient",
    content: "After knee replacement, I can walk pain-free again.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

const Index = () => {
  const [doctors, setDoctors] = useState<DoctorWithTimings[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDoctors()
      .then(setDoctors)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-95" />
        <div className="relative container-custom py-32">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6">
            One Platform, <span className="text-accent">Complete Healthcare</span>
          </h1>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl">
            Your trusted partner in health with modern facilities and expert doctors.
          </p>
          <Link to="/doctors" className="btn-primary inline-flex items-center gap-2">
            Book Appointment <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="What We Offer"
            title="Complete Healthcare Solutions"
            description="End-to-end medical services under one roof."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Meet Our Experts"
            title="Experienced Doctors"
            description="Qualified specialists dedicated to your health."
          />

          {loading ? (
            <p className="text-center text-muted-foreground">Loading doctors...</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.slice(0, 3).map((doctor, index) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={index} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/doctors" className="btn-primary inline-flex items-center gap-2">
              View All Doctors <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <SectionTitle
            subtitle="Patient Stories"
            title="What Our Patients Say"
            description="Real experiences from real people."
            light
          />
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
