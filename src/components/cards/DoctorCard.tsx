import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, Award } from "lucide-react";
import { DisplayDoctor } from "@/hooks/useDoctors";

interface DoctorCardProps {
  doctor: DisplayDoctor;
  index?: number;
}

const DoctorCard = ({ doctor, index = 0 }: DoctorCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-hospital group"
    >
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-64 object-cover object-top transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop";
          }}
        />
        <div className="absolute top-4 left-4">
          <span className="badge-department">{doctor.department}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {doctor.name}
          </h3>
          <p className="text-muted-foreground">{doctor.qualification}</p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-primary" />
            <span>{doctor.experience} Years</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary" />
            <span>{doctor.opdTiming}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 text-primary" />
          <span>{doctor.availableDays.join(", ")}</span>
        </div>

        <Link
          to={`/doctors/${doctor.id}`}
          className="btn-secondary w-full text-center block mt-4"
        >
          View Profile
        </Link>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
