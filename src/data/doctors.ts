import { Doctor } from "@/components/cards/DoctorCard";

export interface OpdTimings {
  morning: string;
  evening: string;
}

export interface DoctorWithTimings extends Doctor {
  opdTimings: OpdTimings;
}

export const doctors: DoctorWithTimings[] = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    department: "Cardiology",
    qualification: "MBBS, MD (Cardiology), DM",
    experience: 15,
    availableDays: ["Mon", "Wed", "Fri"],
    opdTiming: "10:00 AM - 1:00 PM",
    opdTimings: {
      morning: "10:00 AM - 1:00 PM",
      evening: "5:00 PM - 7:00 PM"
    },
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop",
    languages: ["English", "Hindi", "Marathi"],
    consultationFee: 800,
    about: "Dr. Rajesh Kumar is a renowned cardiologist with over 15 years of experience in treating complex heart conditions. He specializes in interventional cardiology and has performed over 5000 successful procedures. His patient-centric approach and dedication to excellence have made him one of the most sought-after cardiologists in the region.",
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    department: "Neurology",
    qualification: "MBBS, MD (Neurology), DM",
    experience: 12,
    availableDays: ["Tue", "Thu", "Sat"],
    opdTiming: "11:00 AM - 2:00 PM",
    opdTimings: {
      morning: "11:00 AM - 2:00 PM",
      evening: "4:00 PM - 6:00 PM"
    },
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop",
    languages: ["English", "Hindi"],
    consultationFee: 750,
    about: "Dr. Priya Sharma is a distinguished neurologist specializing in movement disorders and epilepsy. With 12 years of experience, she has helped thousands of patients manage neurological conditions effectively. She is known for her compassionate care and thorough diagnostic approach.",
  },
  {
    id: 3,
    name: "Dr. Arun Patel",
    department: "Orthopedics",
    qualification: "MBBS, MS (Ortho), Fellowship (Joint Replacement)",
    experience: 18,
    availableDays: ["Mon", "Tue", "Thu"],
    opdTiming: "9:00 AM - 12:00 PM",
    opdTimings: {
      morning: "9:00 AM - 12:00 PM",
      evening: "4:30 PM - 6:30 PM"
    },
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop",
    languages: ["English", "Hindi", "Gujarati"],
    consultationFee: 700,
    about: "Dr. Arun Patel is an expert orthopedic surgeon with specialization in joint replacement and sports injuries. With 18 years of experience, he has successfully performed thousands of surgeries. He is committed to helping patients regain mobility and lead active lives.",
  },
  {
    id: 4,
    name: "Dr. Sneha Reddy",
    department: "Pediatrics",
    qualification: "MBBS, MD (Pediatrics), Fellowship (Neonatology)",
    experience: 10,
    availableDays: ["Mon", "Wed", "Fri", "Sat"],
    opdTiming: "10:00 AM - 1:00 PM",
    opdTimings: {
      morning: "10:00 AM - 1:00 PM",
      evening: "5:00 PM - 7:30 PM"
    },
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop",
    languages: ["English", "Hindi", "Telugu"],
    consultationFee: 600,
    about: "Dr. Sneha Reddy is a caring pediatrician dedicated to children's health. With expertise in neonatology and general pediatrics, she provides comprehensive care for children from birth through adolescence. Parents trust her gentle approach and thorough medical attention.",
  },
  {
    id: 5,
    name: "Dr. Mohammed Ali",
    department: "General Medicine",
    qualification: "MBBS, MD (Internal Medicine)",
    experience: 20,
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    opdTiming: "9:00 AM - 6:00 PM",
    opdTimings: {
      morning: "9:00 AM - 1:00 PM",
      evening: "3:00 PM - 6:00 PM"
    },
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=500&fit=crop",
    languages: ["English", "Hindi", "Urdu"],
    consultationFee: 500,
    about: "Dr. Mohammed Ali is a highly experienced general physician with two decades of practice. He excels in diagnosing and treating a wide range of medical conditions. His holistic approach to healthcare and excellent diagnostic skills make him a trusted family physician.",
  },
  {
    id: 6,
    name: "Dr. Kavitha Menon",
    department: "Radiology",
    qualification: "MBBS, MD (Radiology)",
    experience: 14,
    availableDays: ["Mon", "Wed", "Fri"],
    opdTiming: "11:00 AM - 3:00 PM",
    opdTimings: {
      morning: "11:00 AM - 3:00 PM",
      evening: "4:00 PM - 6:00 PM"
    },
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=500&fit=crop",
    languages: ["English", "Hindi", "Malayalam"],
    consultationFee: 700,
    about: "Dr. Kavitha Menon is an expert radiologist with specialization in advanced imaging techniques. With 14 years of experience, she provides accurate and timely diagnostic services. Her expertise in interpreting complex imaging studies helps in early detection and treatment planning.",
  },
];
