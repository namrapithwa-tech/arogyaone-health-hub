import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Award, 
  Stethoscope, 
  Building2, 
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "We treat every patient with empathy, dignity, and respect, ensuring comfort throughout their healthcare journey.",
  },
  {
    icon: ShieldCheck,
    title: "Clinical Excellence",
    description: "Our commitment to the highest standards of medical practice ensures you receive the best possible care.",
  },
  {
    icon: Users,
    title: "Patient-First Approach",
    description: "Every decision we make puts the patient's well-being and comfort at the center of our care.",
  },
  {
    icon: Award,
    title: "Continuous Innovation",
    description: "We constantly upgrade our technology and practices to bring you the latest in medical advancements.",
  },
];

const stats = [
  { value: "1998", label: "Established" },
  { value: "50+", label: "Specialist Doctors" },
  { value: "100+", label: "Support Staff" },
  { value: "200+", label: "Beds" },
];

const milestones = [
  { year: "1998", event: "ArogyaOne Hospital founded with a vision of accessible healthcare" },
  { year: "2005", event: "Expanded to include advanced cardiac care unit" },
  { year: "2010", event: "Launched state-of-the-art radiology department" },
  { year: "2015", event: "Achieved NABH accreditation for quality healthcare" },
  { year: "2020", event: "Introduced telemedicine and digital health services" },
  { year: "2024", event: "Inaugurated new multispecialty wing" },
];

const AboutPage = () => {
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
            <h1 className="text-4xl md:text-5xl font-semibold text-primary-foreground mb-4">
              About<span className="font-extrabold"> &nbsp;Arogya</span><span className="font-medium">One</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              A legacy of trust and excellence in healthcare since 1998.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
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
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Transforming Healthcare with Compassion
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                ArogyaOne Hospital was established in 1998 with a singular vision — to provide 
                world-class healthcare accessible to all. What started as a small clinic has 
                grown into a comprehensive multispecialty hospital, serving thousands of patients 
                each year.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our journey has been guided by an unwavering commitment to clinical excellence, 
                patient safety, and compassionate care. We have assembled a team of highly 
                qualified doctors, nurses, and support staff who share our dedication to 
                improving lives through quality healthcare.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, ArogyaOne stands as a beacon of hope and healing, equipped with 
                state-of-the-art technology and driven by the motto: "One Platform, Complete 
                Healthcare."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&h=500&fit=crop"
                alt="Hospital building"
                className="rounded-3xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/10 rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-hospital"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver exceptional healthcare services that improve the health and well-being 
                of our community. We are committed to providing compassionate, patient-centered 
                care using the latest medical technologies and evidence-based practices.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-hospital"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted healthcare provider in the region, recognized for clinical 
                excellence, innovation, and unwavering commitment to patient satisfaction. We 
                aspire to set new standards in healthcare delivery.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="What Drives Us"
            title="Our Core Values"
            description="The principles that guide everything we do at ArogyaOne."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-hospital text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=500&fit=crop"
                alt="Medical team"
                className="rounded-3xl shadow-elevated w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/10 text-primary mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Excellence in Every Aspect
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: Stethoscope,
                    title: "Expert Medical Team",
                    description: "Over 50 specialists across multiple disciplines with decades of combined experience.",
                  },
                  {
                    icon: Building2,
                    title: "Modern Infrastructure",
                    description: "State-of-the-art facilities equipped with the latest medical technology.",
                  },
                  {
                    icon: Award,
                    title: "Quality Accreditation",
                    description: "NABH accredited hospital maintaining highest standards of care.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones"
            description="Key moments in our journey of healthcare excellence."
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-1/2" />
            
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 mb-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} pl-12 md:pl-0`}>
                  <span className="text-primary font-bold text-lg">{milestone.year}</span>
                  <p className="text-foreground">{milestone.event}</p>
                </div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10" />
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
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
              Experience the ArogyaOne Difference
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied patients who trust us with their healthcare needs.
            </p>
            <Link 
              to="/doctors" 
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-all duration-300"
            >
              Book an Appointment
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
