import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
  HeartPulse,
  Loader2
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/cards/FeatureCard";
import DoctorCard from "@/components/cards/DoctorCard";
import DepartmentCard from "@/components/cards/DepartmentCard";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { useDoctors, formatDoctorForDisplay } from "@/hooks/useDoctors";
import { departments } from "@/data/departments";

const features = [
  {
    title: "OPD Services",
    description: "Efficient outpatient services with minimal wait times.",
    icon: Stethoscope,
  },
  {
    title: "Patient Care",
    description: "Comprehensive care with personalized treatment plans for every patient.",
    icon: Users,
  },
  {
    title: "Diagnostics",
    description: "Advanced diagnostic facilities including CT, MRI, and lab tests.",
    icon: FlaskConical,
  },
  {
    title: "Pharmacy",
    description: "24/7 pharmacy with all essential medicines and supplies.",
    icon: Pill,
  },
  {
    title: "Surgery",
    description: "Modern operation theatres with experienced surgical teams.",
    icon: Scissors,
  },
  {
    title: "Follow-Up",
    description: "Continuous care with scheduled follow-ups and health monitoring.",
    icon: CalendarCheck,
  },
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
    content: "The cardiac team at ArogyaOne saved my life. Their expertise and compassionate care during my heart surgery was exceptional. I am forever grateful.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    name: "Anita Deshmukh",
    role: "Mother of Pediatric Patient",
    content: "Dr. Sneha and her team took excellent care of my daughter. The child-friendly environment and gentle approach made the experience stress-free for us.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    name: "Ramesh Patil",
    role: "Orthopedic Patient",
    content: "After my knee replacement at ArogyaOne, I can walk without pain again. The physiotherapy team was incredibly supportive throughout my recovery.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

const Index = () => {
  const { data: apiDoctors, isLoading: loadingDoctors } = useDoctors();
  const doctors = apiDoctors?.filter(d => d.is_available).slice(0, 3).map(formatDoctorForDisplay) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-95" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&h=1080&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20" />
        
        <div className="relative container-custom py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-semibold mb-6">
                Welcome to ArogyaOne
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                One Platform,{" "}
                <span className="text-accent">Complete Healthcare</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Your trusted partner in health. We provide comprehensive medical services 
                with cutting-edge technology and compassionate care for you and your family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-all duration-300 shadow-lg"
                >
                  Book Appointment
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-primary-foreground border-2 border-primary-foreground/30 px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/10 transition-all duration-300"
                >
                  Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="relative container-custom pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 text-primary-foreground mx-auto mb-3" />
                <p className="text-3xl font-bold text-primary-foreground">{stat.value}</p>
                <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="What We Offer"
            title="Complete Healthcare Solutions"
            description="From diagnosis to recovery, we provide end-to-end healthcare services under one roof."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Trusted Healthcare Partner for Your Family
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At ArogyaOne, we combine medical expertise with compassionate care to deliver 
                exceptional healthcare experiences. Our patient-first philosophy ensures you 
                receive personalized attention at every step.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Shield, text: "Experienced & Qualified Doctors" },
                  { icon: Stethoscope, text: "Advanced Diagnostic Equipment" },
                  { icon: Clock, text: "24/7 Emergency Services" },
                  { icon: HeartPulse, text: "Patient-Centered Care Approach" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-primary inline-flex items-center gap-2 mt-8">
                Learn More About Us
                <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=700&fit=crop"
                  alt="Doctor with patient"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-3xl -z-10" />
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-accent/10 rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="Our Specialties"
            title="Expert Departments"
            description="Specialized care across multiple medical disciplines with experienced specialists."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.slice(0, 6).map((dept, index) => (
              <DepartmentCard
                key={dept.id}
                name={dept.name}
                description={dept.description}
                icon={dept.icon}
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-secondary inline-flex items-center gap-2">
              View All Departments
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Meet Our Experts"
            title="Experienced Doctors"
            description="Our team of qualified specialists is committed to providing the best medical care."
          />

          {loadingDoctors ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">Loading doctors...</span>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor, index) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={index} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/doctors" className="btn-primary inline-flex items-center gap-2">
              View All Doctors
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <SectionTitle
            subtitle="Patient Stories"
            title="What Our Patients Say"
            description="Real experiences from our valued patients and their families."
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-secondary rounded-3xl p-8 md:p-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Take Care of Your Health?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Book an appointment with our expert doctors today and take the first step 
              towards better health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/doctors" className="btn-primary inline-flex items-center justify-center gap-2">
                Book Appointment
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/doctors" className="btn-secondary inline-flex items-center justify-center gap-2">
                Find a Doctor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
