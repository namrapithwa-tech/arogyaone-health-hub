export interface Doctor {
  id: number;
  name: string;
  department: string;
  qualification: string;
  experience: number;
  availableDays: string[];
  opdTiming: string;
  image: string;
  languages?: string[];
  consultationFee?: number;
  about?: string;
}

export interface OpdTimings {
  morning: string;
  evening: string;
}

export interface DoctorWithTimings extends Doctor {
  opdTimings: OpdTimings;
}
