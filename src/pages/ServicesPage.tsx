import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import DepartmentCard from "@/components/cards/DepartmentCard";
import { departments } from "@/data/departments";

const ServicesPage = () => {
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
              Our Services
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Comprehensive healthcare services across multiple specialties, 
              all under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Medical Specialties"
            title="Our Departments"
            description="Expert care across all major medical disciplines with experienced specialists."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <DepartmentCard
                key={dept.id}
                name={dept.name}
                description={dept.description}
                icon={dept.icon}
                image={dept.image}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="Support Services"
            title="Additional Facilities"
            description="Supporting services to ensure comprehensive patient care."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "24/7 Emergency", description: "Round-the-clock emergency services with trauma care." },
              { title: "ICU & CCU", description: "Intensive care units with advanced life support systems." },
              { title: "Ambulance Service", description: "Quick response ambulance service with trained paramedics." },
              { title: "Blood Bank", description: "In-house blood bank ensuring immediate availability." },
              { title: "Physiotherapy", description: "Rehabilitation services for post-operative and injury recovery." },
              { title: "Dietetics", description: "Personalized nutrition counseling and diet planning." },
              { title: "Health Checkups", description: "Comprehensive health screening packages for all ages." },
              { title: "Telemedicine", description: "Virtual consultations for your convenience." },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="card-hospital"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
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
                Advanced Technology
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                State-of-the-Art Medical Equipment
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We invest in the latest medical technology to provide accurate diagnoses 
                and effective treatments. Our diagnostic equipment includes:
              </p>

              <ul className="space-y-3">
                {[
                  "128-Slice CT Scanner for detailed imaging",
                  "3 Tesla MRI for high-resolution scans",
                  "Digital X-Ray with low radiation",
                  "4D Ultrasound for advanced imaging",
                  "Fully automated laboratory systems",
                  "Advanced cardiac catheterization lab",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=500&fit=crop"
                alt="Medical equipment"
                className="rounded-3xl shadow-elevated w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Need a Consultation?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Book an appointment with our specialists and get the care you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/doctors" 
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-all duration-300"
              >
                Book Appointment
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/doctors" 
                className="inline-flex items-center justify-center gap-2 bg-transparent text-primary-foreground border-2 border-primary-foreground/30 px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/10 transition-all duration-300"
              >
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

export default ServicesPage;
