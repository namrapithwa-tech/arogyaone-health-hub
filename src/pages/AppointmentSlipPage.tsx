import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Phone,
  Download,
  Home,
  FileText
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

const AppointmentSlipPage = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const slipRef = useRef<HTMLDivElement>(null);

  const [appointment, setAppointment] = useState<any>(null);
  const [doctor, setDoctor] = useState<any>(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apptRes = await api.get(`/appointments/${appointmentId}`);
        setAppointment(apptRes.data);

        const docRes = await api.get(`/doctors/${apptRes.data.doctorId}`);
        setDoctor(docRes.data);
      } catch (err) {
        console.error("Invalid appointment");
      }
    };

    fetchData();
  }, [appointmentId]);

const downloadPDF = async () => {
  if (!slipRef.current) return;

  try {
    const canvas = await html2canvas(slipRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      allowTaint: true,
      logging: false,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`Appointment_${appointment?.id}.pdf`);
    setDownloaded(true);
  } catch (error) {
    console.error("PDF generation failed", error);
    alert("Failed to generate PDF. Please try again.");
  }
};


  if (!appointment || !doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-32 text-center">
          <h2 className="text-2xl font-bold">Appointment Not Found</h2>
          <Link to="/" className="btn-primary mt-4 inline-block">
            Go Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      {/* SUCCESS MESSAGE */}
      <div className="container-custom pt-8">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex gap-3">
          <CheckCircle2 className="text-green-600" />
          <div>
            <h4 className="font-semibold text-green-800">
              Appointment Booked Successfully
            </h4>
            <p className="text-green-700">
              Appointment No:
              <span className="ml-2 px-3 py-1 bg-white border rounded font-bold">
                {appointment.id}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-8 max-w-2xl mx-auto">
        {/* PDF CONTENT */}
        <div ref={slipRef} className="bg-white border rounded-xl p-8 shadow">
          {/* HEADER */}
          <div className="border-b pb-4 mb-6">
            <h2 className="text-2xl font-bold text-green-700">
              ArogyaOne Hospital
            </h2>
            <p className="text-sm text-gray-500">
              Multispeciality Healthcare Center
            </p>
          </div>

          {/* PATIENT INFO */}
          <h5 className="font-semibold mb-2 flex gap-2">
            <User className="w-4 h-4 text-green-700" />
            Patient Details
          </h5>
          <div className="grid grid-cols-2 text-sm mb-4">
            <p>Name: <b>{appointment.name}</b></p>
            <p>Mobile: <b>{appointment.phone}</b></p>
            <p>Gender: <b>{appointment.gender}</b></p>
            <p>Age: <b>{appointment.age}</b></p>
          </div>

          <hr className="my-4" />

          {/* DOCTOR INFO */}
          <h5 className="font-semibold mb-2">Consultant Doctor</h5>
          <p className="font-bold">{appointment.doctorName}</p>
          <p className="text-sm text-gray-600">
            {appointment.department}
          </p>

          <hr className="my-4" />

          {/* APPOINTMENT INFO */}
          <h5 className="font-semibold mb-2 flex gap-2">
            <Calendar className="w-4 h-4 text-green-700" />
            Appointment Details
          </h5>
          <p>Date: <b>{formatDate(appointment.date)}</b></p>
          <p>
            Time:
            <b className="ml-1">
              {appointment.time === "morning"
                ? doctor.opd_timings.morning
                : doctor.opd_timings.evening}
            </b>
          </p>

          <hr className="my-4" />

          {/* INSTRUCTIONS */}
          <h5 className="font-semibold mb-2 flex gap-2">
            <FileText className="w-4 h-4 text-green-700" />
            Instructions
          </h5>
          <ul className="text-sm list-disc ml-5 text-gray-600">
            <li>Arrive 15 minutes early</li>
            <li>Carry this appointment slip</li>
            <li>Consultation Fee: ₹{doctor.consultation_fee}</li>
          </ul>

          <p className="text-xs text-center mt-6 text-gray-400">
            This is a system generated slip. No signature required.
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-4 mt-6">
          <Button className="flex-1" onClick={downloadPDF} disabled={downloaded}>
            <Download className="w-4 h-4 mr-2" />
            {downloaded ? "Downloaded" : "Download PDF"}
          </Button>

          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate("/")}
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AppointmentSlipPage;
