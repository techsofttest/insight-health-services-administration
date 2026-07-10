"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, ChevronRight, CheckCircle2, ChevronLeft, Calendar as CalendarIcon, Clock, CreditCard, User, FileText, Check, ShieldCheck, Stethoscope, Syringe } from "lucide-react";
import Link from "next/link";

const servicesData = [
    { id: "s1", category: "Pregnancy Scans", name: "Early Pregnancy Scan", price: 80, duration: "30 mins", description: "Confirm viability and date the pregnancy (6-14 weeks).", prep: "Full bladder required.", clinicians: ["Dr. Sarah Jenkins", "Dr. Marcus Thorne", "Dr. Emily Chen"] },
    { id: "s2", category: "Pregnancy Scans", name: "Dating Scan", price: 90, duration: "30 mins", description: "Accurate dating of pregnancy.", prep: "Full bladder required.", clinicians: ["Dr. Sarah Jenkins", "Dr. Emily Chen"] },
    { id: "s3", category: "Pregnancy Scans", name: "Reassurance Scan", price: 70, duration: "20 mins", description: "Check heartbeat and wellbeing.", prep: "None.", clinicians: ["Dr. Marcus Thorne", "Sonographer Anna"] },
    { id: "s4", category: "Pregnancy Scans", name: "Gender Scan", price: 65, duration: "20 mins", description: "Determine gender from 16 weeks.", prep: "No special prep.", clinicians: ["Dr. Sarah Jenkins", "Sonographer Anna"] },
    { id: "s5", category: "Pregnancy Scans", name: "Growth Scan", price: 100, duration: "30 mins", description: "Check fetal growth and fluid levels.", prep: "None.", clinicians: ["Dr. Marcus Thorne", "Dr. James Wilson"] },
    { id: "s6", category: "Pregnancy Scans", name: "4D/5D Baby Scan", price: 130, duration: "45 mins", description: "Detailed 4D/5D imaging of your baby.", prep: "Drink cold sweet drink 30 mins before.", clinicians: ["Dr. Sarah Jenkins", "Dr. Marcus Thorne", "Sonographer Anna"] },
    { id: "s7", category: "Pregnancy Scans", name: "Well Woman Scan", price: 120, duration: "30 mins", description: "Check uterus and ovaries.", prep: "Full bladder.", clinicians: ["Dr. Sarah Jenkins", "Dr. Emily Chen"] },
    { id: "s8", category: "Pregnancy Scans", name: "Fertility Scan", price: 110, duration: "30 mins", description: "Follicle tracking and baseline check.", prep: "None.", clinicians: ["Dr. Marcus Thorne", "Dr. James Wilson"] },
    { id: "s9", category: "Blood Tests", name: "NIPT Blood Test", price: 350, duration: "15 mins", description: "Non-invasive prenatal testing for chromosomal anomalies.", prep: "None.", clinicians: ["Nurse Sarah", "Phlebotomist John"] },
    { id: "s10", category: "Blood Tests", name: "General Blood Tests", price: 80, duration: "15 mins", description: "Full blood count, biochemistry.", prep: "Fasting may be required.", clinicians: ["Nurse Sarah", "Phlebotomist John", "Phlebotomist Lisa"] },
    { id: "s11", category: "Blood Tests", name: "Genotype Blood Test", price: 120, duration: "15 mins", description: "Determine blood genotype.", prep: "None.", clinicians: ["Nurse Sarah", "Phlebotomist John"] },
    { id: "s12", category: "Blood Tests", name: "Thalassaemia Screening", price: 150, duration: "15 mins", description: "Screening for Thalassaemia trait.", prep: "None.", clinicians: ["Nurse Sarah", "Phlebotomist Lisa"] },
];

const mockPatients = [
    { id: "P-101", fullName: "Eleanor Vance", dob: "1992-05-14", email: "eleanor@example.com", mobile: "+1 (555) 456-7890", address: "456 Oak Lane, London", emergencyContact: "Thomas Vance (+1 555-456-7891)", medicalInfo: "No known allergies." },
    { id: "P-102", fullName: "Sophia Sterling", dob: "1988-11-23", email: "sophia.s@example.com", mobile: "+1 (555) 890-1234", address: "789 Pine Rd, Manchester", emergencyContact: "Robert Sterling (+1 555-890-1235)", medicalInfo: "Penicillin allergy." },
    { id: "P-103", fullName: "Marcus Thorne", dob: "1975-03-09", email: "mth@example.com", mobile: "+1 (555) 234-5678", address: "12 Elm St, Birmingham", emergencyContact: "Sarah Thorne (+1 555-234-5679)", medicalInfo: "None." }
];

export default function NewAppointmentPage() {
    const [currentStep, setCurrentStep] = useState(1);

    // Step 1 State: Patient & Consent
    const [patientType, setPatientType] = useState<"new" | "existing">("new");
    const [patientSearch, setPatientSearch] = useState("");
    const [savePatient, setSavePatient] = useState(false);
    const [generatedPatientId, setGeneratedPatientId] = useState("");
    const [patientInfo, setPatientInfo] = useState({
        fullName: "", dob: "", email: "", mobile: "", address: "", emergencyContact: "", medicalInfo: "", questionnaire: ""
    });
    const [consent, setConsent] = useState({ policies: false, privacy: false, digitalForms: false, signature: "" });

    // Step 2 State: Service & Schedule
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedService, setSelectedService] = useState<any>(null);
    const [selectedClinician, setSelectedClinician] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    // Step 3 State: Payment & Confirm
    const [paymentMethod, setPaymentMethod] = useState("pay_at_clinic");

    // Final Confirmation
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [bookingRef, setBookingRef] = useState("");

    const steps = [
        { id: 1, title: "Patient & Consent", icon: User },
        { id: 2, title: "Service & Schedule", icon: CalendarIcon },
        { id: 3, title: "Payment & Confirm", icon: CreditCard },
    ];

    const filteredServices = servicesData.filter(s => {
        const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
        const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "01:30 PM", "02:00 PM", "03:30 PM"];

    const filteredPatients = mockPatients.filter(p =>
        p.fullName.toLowerCase().includes(patientSearch.toLowerCase()) ||
        p.id.toLowerCase().includes(patientSearch.toLowerCase())
    );

    const handleConfirmBooking = () => {
        // Simulate API call
        const ref = "APT-" + Math.floor(100000 + Math.random() * 900000);
        setBookingRef(ref);

        if (patientType === "new" && savePatient) {
            const newId = "P-" + Math.floor(104 + Math.random() * 900);
            setGeneratedPatientId(newId);
            mockPatients.push({
                id: newId,
                fullName: patientInfo.fullName,
                dob: patientInfo.dob,
                email: patientInfo.email,
                mobile: patientInfo.mobile,
                address: patientInfo.address,
                emergencyContact: patientInfo.emergencyContact,
                medicalInfo: patientInfo.medicalInfo
            });
        }
        setIsConfirmed(true);
    };

    if (isConfirmed) {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8">
                <div className="flex max-w-md flex-col items-center justify-center rounded-2xl border border-black/[.15] bg-white dark:bg-zinc-900 p-12 text-center dark:border-white/[.22]">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-500 animate-in zoom-in duration-500 ease-out">
                        <style>{`
                            @keyframes drawCheck {
                                to { stroke-dashoffset: 0; }
                            }
                            .animate-check {
                                stroke-dasharray: 24;
                                stroke-dashoffset: 24;
                                animation: drawCheck 0.5s 0.2s ease-in-out forwards;
                            }
                        `}</style>
                        <svg className="h-10 w-10 text-green-600 dark:text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path className="animate-check" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">Booking Confirmed!</h1>
                    <p className="mt-2 text-foreground/70">
                        The appointment for {patientInfo.fullName || "the patient"} has been successfully scheduled.
                    </p>
                    <div className="mt-6 w-full rounded-xl bg-black/[.04] dark:bg-white/[.04] p-4 text-left space-y-2">
                        <div>
                            <p className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Booking Reference</p>
                            <p className="text-xl font-mono font-bold text-foreground tracking-widest">{bookingRef}</p>
                        </div>
                        {generatedPatientId && (
                            <div className="border-t border-black/[.15] dark:border-white/[.22] pt-2">
                                <p className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Generated Patient ID</p>
                                <p className="text-lg font-mono font-bold text-blue-600 tracking-widest">{generatedPatientId}</p>
                            </div>
                        )}
                    </div>
                    <div className="mt-8 flex w-full flex-col gap-3">
                        <Link href="/dashboard/overview" className="w-full">
                            <Button variant="filled" className="w-full">Back to Overview</Button>
                        </Link>
                        <Button variant="outline" className="w-full" onClick={() => {
                            setCurrentStep(1);
                            setSelectedService(null);
                            setSelectedClinician("");
                            setSelectedDate("");
                            setSelectedTime("");
                            setPatientInfo({ fullName: "", dob: "", email: "", mobile: "", address: "", emergencyContact: "", medicalInfo: "", questionnaire: "" });
                            setConsent({ policies: false, privacy: false, digitalForms: false, signature: "" });
                            setSavePatient(false);
                            setGeneratedPatientId("");
                            setIsConfirmed(false);
                        }}>Book Another</Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full flex-col">
            {/* Header & Progress Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-black/[.15] px-8 py-5 dark:border-white/[.22]">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/overview">
                        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[.15] bg-white text-foreground hover:bg-black/[.04] dark:border-white/[.22] dark:bg-zinc-900 dark:hover:bg-white/[.04] transition-colors">
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-foreground">New Appointment</h1>
                        <p className="text-xs text-foreground/60">Complete the flow to book a patient.</p>
                    </div>
                </div>

                {/* Progressive Bar */}
                <div className="relative w-full md:w-[380px] shrink-0">
                    <div className="absolute left-0 top-[16px] -z-10 h-[3px] w-full rounded-full bg-black/[.08] dark:bg-white/[.145]"></div>
                    <div className="absolute left-0 top-[16px] -z-10 h-[3px] rounded-full bg-blue-600 transition-all duration-500 ease-in-out" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>

                    <div className="flex justify-between">
                        {steps.map((step, idx) => (
                            <div key={step.id} className="flex flex-col items-center gap-1.5">
                                <div className={`flex h-8 w-8 items-center justify-center rounded-full border-1 transition-all duration-300 ${currentStep > step.id ? "border-blue-600 bg-blue-600 text-white scale-105" : currentStep === step.id ? "border-blue-600 bg-white dark:bg-zinc-900 text-blue-600 scale-105" : "border-black/[.15] dark:border-white/[.2] bg-white dark:bg-zinc-900 text-foreground/40"}`}>
                                    {currentStep > step.id ? <Check className="h-4 w-4 animate-in zoom-in-50 duration-300" /> : <step.icon className="h-4 w-4" />}
                                </div>
                                <span className={`text-[10px] font-semibold transition-colors duration-300 ${currentStep >= step.id ? "text-foreground" : "text-foreground/40"}`}>{step.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-auto p-8 thin-scrollbar">
                <div className="mx-auto max-w-4xl rounded-2xl border border-black/[.15] bg-white dark:bg-zinc-900 p-8 dark:border-white/[.22]">

                    {/* STEP 2: SERVICE & SCHEDULE */}
                    {currentStep === 2 && (
                        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-8 duration-500">

                            {/* Service Selection */}
                            <div className="flex flex-col gap-4">
                                <h2 className="text-lg font-bold text-foreground">1. Select Service</h2>

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex gap-2">
                                        {["All", "Pregnancy Scans", "Blood Tests"].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-black/[.04] dark:bg-white/[.04] text-foreground hover:bg-black/[.08] dark:hover:bg-white/[.08]"}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                                        <input
                                            type="text"
                                            placeholder="Search services..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-4 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] sm:w-64"
                                        />
                                    </div>
                                </div>

                                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                                    {filteredServices.map(service => (
                                        <div
                                            key={service.id}
                                            onClick={() => {
                                                setSelectedService(service);
                                                setSelectedClinician("");
                                                setSelectedDate("");
                                                setSelectedTime("");
                                            }}
                                            className={`cursor-pointer rounded-xl border p-4 transition-all hover:-translate-y-1 ${selectedService?.id === service.id ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600/30 dark:bg-blue-600/10" : "border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] hover:border-black/[.15] dark:hover:border-white/[.3]"}`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${selectedService?.id === service.id ? "border-blue-600" : "border-black/[.2] dark:border-white/[.3]"}`}>
                                                        {selectedService?.id === service.id && (
                                                            <div className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-in zoom-in-50 duration-200"></div>
                                                        )}
                                                    </div>
                                                    <span className="text-xs font-bold uppercase tracking-wider text-black/60">{service.category}</span>
                                                </div>
                                                <span className="text-sm font-bold text-foreground">£{service.price}</span>
                                            </div>
                                            <h3 className="mt-2 font-bold text-foreground">{service.name}</h3>
                                            <div className="mt-2 flex items-center gap-2 text-xs text-foreground/60">
                                                <Clock className="h-3 w-3" />
                                                {service.duration}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Service Details (appears when selected) */}
                            {selectedService && (
                                <div className="mt-4 rounded-xl border border-black/[.15] bg-black/[.02] dark:bg-white/[.02] p-6 dark:border-white/[.22]">
                                    <h3 className="text-lg font-bold text-foreground">Service Details</h3>
                                    <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <p className="text-sm font-semibold text-foreground/70">Description</p>
                                            <p className="mt-1 text-sm text-foreground">{selectedService.description}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-foreground/70">Preparation Instructions</p>
                                            <p className="mt-1 text-sm text-foreground">{selectedService.prep}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <hr className="border-black/[.15] dark:border-white/[.22]" />

                            {/* Date & Time Selection */}
                            <div className={`flex flex-col gap-6 transition-opacity duration-300 ${!selectedService ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
                                <h2 className="text-lg font-bold text-foreground">2. Date & Time Selection</h2>

                                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-foreground/80">Select Date</label>
                                        <input
                                            type="date"
                                            value={selectedDate}
                                            onChange={(e) => setSelectedDate(e.target.value)}
                                            className="h-12 w-full rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 px-4 text-sm text-foreground focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-white/[.22]"
                                        />
                                    </div>

                                    <div className={`transition-opacity duration-300 ${!selectedDate ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
                                        <label className="mb-2 block text-sm font-semibold text-foreground/80">Available Time Slots</label>
                                        <div className="flex flex-wrap gap-3">
                                            {timeSlots.map(time => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${selectedTime === time ? "border-blue-600 bg-blue-600 text-white" : "border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] text-foreground hover:border-black/[.15] dark:hover:border-white/[.3]"}`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <hr className="border-black/[.15] dark:border-white/[.22]" />

                            {/* Clinician Selection */}
                            <div className={`flex flex-col gap-6 transition-opacity duration-300 ${(!selectedDate || !selectedTime) ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
                                <h2 className="text-lg font-bold text-foreground">3. Select Clinician</h2>
                                <div className="flex flex-wrap gap-3">
                                    {selectedService?.clinicians?.map((c: string) => (
                                        <button
                                            key={c}
                                            onClick={() => setSelectedClinician(c)}
                                            className={`rounded-xl border px-6 py-3 text-sm font-semibold transition-all flex items-center gap-2 ${selectedClinician === c ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600/30 dark:bg-blue-600/10 text-blue-600" : "border-black/[.15] bg-white dark:bg-zinc-900 text-foreground hover:border-black/[.15] dark:border-white/[.22] dark:hover:border-white/[.3]"}`}
                                        >
                                            {c.includes("Phlebotomist") || c.includes("Nurse") ? <Syringe className="h-4 w-4" /> : <Stethoscope className="h-4 w-4" />}
                                            {c}
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </div>
                    )}

                    {/* STEP 1: PATIENT INFO & CONSENT */}
                    {currentStep === 1 && (
                        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <h2 className="text-lg font-bold text-foreground">Patient Information</h2>
                                    <div className="flex gap-2 rounded-xl bg-black/[.04] dark:bg-white/[.04] p-1 self-start">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPatientType("new");
                                                setPatientInfo({ fullName: "", dob: "", email: "", mobile: "", address: "", emergencyContact: "", medicalInfo: "", questionnaire: "" });
                                            }}
                                            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${patientType === "new" ? "bg-blue-600 text-white shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
                                        >
                                            New Patient
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPatientType("existing")}
                                            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${patientType === "existing" ? "bg-blue-600 text-white shadow-sm" : "text-foreground/60 hover:text-foreground"}`}
                                        >
                                            Existing Patient
                                        </button>
                                    </div>
                                </div>

                                {patientType === "existing" && (
                                    <div className="flex flex-col gap-4 rounded-xl border border-black/[.15] bg-black/[.02] dark:bg-white/[.02] p-4 dark:border-white/[.22]">
                                        <label className="text-sm font-semibold text-foreground/80">Search Existing Patient (Name or ID)</label>
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                                            <input
                                                type="text"
                                                placeholder="Search by name or P-101..."
                                                value={patientSearch}
                                                onChange={(e) => setPatientSearch(e.target.value)}
                                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-4 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                            />
                                        </div>

                                        {patientSearch && (
                                            <div className="mt-2 max-h-48 overflow-y-auto divide-y divide-black/[.08] dark:divide-white/[.145] rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22]">
                                                {filteredPatients.length === 0 ? (
                                                    <p className="p-3 text-sm text-foreground/50">No patients found.</p>
                                                ) : (
                                                    filteredPatients.map(p => (
                                                        <div
                                                            key={p.id}
                                                            onClick={() => {
                                                                setPatientInfo({
                                                                    fullName: p.fullName,
                                                                    dob: p.dob,
                                                                    email: p.email,
                                                                    mobile: p.mobile,
                                                                    address: p.address,
                                                                    emergencyContact: p.emergencyContact,
                                                                    medicalInfo: p.medicalInfo,
                                                                    questionnaire: ""
                                                                });
                                                                setPatientSearch("");
                                                            }}
                                                            className="flex cursor-pointer items-center justify-between p-3 hover:bg-black/[.02] dark:hover:bg-white/[.02]"
                                                        >
                                                            <div>
                                                                <p className="text-sm font-semibold text-foreground">{p.fullName}</p>
                                                                <p className="text-xs text-foreground/50">DOB: {p.dob} • Email: {p.email}</p>
                                                            </div>
                                                            <span className="text-xs font-mono font-bold text-blue-600">{p.id}</span>
                                                        </div>
                                                    ))
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={patientInfo.fullName}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, fullName: e.target.value })}
                                            disabled={patientType === "existing"}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] disabled:opacity-60"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Date of Birth</label>
                                        <input
                                            type="date"
                                            value={patientInfo.dob}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, dob: e.target.value })}
                                            disabled={patientType === "existing"}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] disabled:opacity-60"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="johndoe@example.com"
                                            value={patientInfo.email}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, email: e.target.value })}
                                            disabled={patientType === "existing"}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] disabled:opacity-60"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Mobile Number</label>
                                        <input
                                            type="text"
                                            placeholder="+1 (555) 000-0000"
                                            value={patientInfo.mobile}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, mobile: e.target.value })}
                                            disabled={patientType === "existing"}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] disabled:opacity-60"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Address</label>
                                        <input
                                            type="text"
                                            placeholder="123 Main St, City, Country"
                                            value={patientInfo.address}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, address: e.target.value })}
                                            disabled={patientType === "existing"}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22] disabled:opacity-60"
                                        />
                                    </div>
                                    {patientType === "new" && (
                                        <div className="sm:col-span-2 mt-2">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={savePatient}
                                                    onChange={(e) => setSavePatient(e.target.checked)}
                                                    className="h-4 w-4 rounded border-black/[.2] text-blue-600 focus:ring-blue-600"
                                                />
                                                <span className="text-sm font-medium text-foreground/80">Save patient details to database (generates Patient ID)</span>
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <hr className="border-black/[.15] dark:border-white/[.22]" />

                            <div className="flex flex-col gap-6">
                                <h2 className="text-lg font-bold text-foreground">Medical & Emergency</h2>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Emergency Contact (Optional)</label>
                                        <input
                                            type="text"
                                            placeholder="Name & Phone"
                                            value={patientInfo.emergencyContact}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, emergencyContact: e.target.value })}
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Medical Information / Notes</label>
                                        <textarea
                                            rows={3}
                                            placeholder="Any existing conditions, allergies..."
                                            value={patientInfo.medicalInfo}
                                            onChange={(e) => setPatientInfo({ ...patientInfo, medicalInfo: e.target.value })}
                                            className="w-full resize-none rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* <hr className="border-black/[.15] dark:border-white/[.22]" /> */}

                            {/* <div className="flex flex-col gap-6">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                                    <h2 className="text-lg font-bold text-foreground">Consent & Policies</h2>
                                </div>
                                <div className="flex flex-col gap-4 rounded-xl border border-black/[.15] bg-black/[.02] dark:bg-white/[.02] p-6 dark:border-white/[.22]">
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input type="checkbox" checked={consent.policies} onChange={(e) => setConsent({ ...consent, policies: e.target.checked })} className="mt-1 h-4 w-4 rounded border-black/[.2] text-blue-600 focus:ring-blue-600" />
                                        <span className="text-sm text-foreground/80">I confirm the patient accepts the clinic policies regarding cancellations and delays.</span>
                                    </label>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input type="checkbox" checked={consent.privacy} onChange={(e) => setConsent({ ...consent, privacy: e.target.checked })} className="mt-1 h-4 w-4 rounded border-black/[.2] text-blue-600 focus:ring-blue-600" />
                                        <span className="text-sm text-foreground/80">I confirm the patient accepts the Privacy Policy for data processing.</span>
                                    </label>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input type="checkbox" checked={consent.digitalForms} onChange={(e) => setConsent({ ...consent, digitalForms: e.target.checked })} className="mt-1 h-4 w-4 rounded border-black/[.2] text-blue-600 focus:ring-blue-600" />
                                        <span className="text-sm text-foreground/80">Digital consent forms have been provided and reviewed.</span>
                                    </label>

                                    <div className="mt-4">
                                        <label className="mb-1.5 block text-sm font-semibold text-foreground/80">Electronic Signature (Staff Initials or Patient Name)</label>
                                        <input
                                            type="text"
                                            placeholder="Type name here to sign..."
                                            value={consent.signature}
                                            onChange={(e) => setConsent({ ...consent, signature: e.target.value })}
                                            className="h-10 w-full max-w-sm rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                        />
                                    </div>
                                </div>
                            </div> */}

                        </div>
                    )}

                    {/* STEP 3: PAYMENT & CONFIRMATION */}
                    {currentStep === 3 && (
                        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-8 duration-500">

                            <div className="flex flex-col gap-6">
                                <h2 className="text-lg font-bold text-foreground">Review Appointment</h2>
                                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22]">
                                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                                        <div>
                                            <p className="text-foreground/50 font-medium">Service</p>
                                            <p className="font-semibold text-foreground">{selectedService?.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/50 font-medium">Total Price</p>
                                            <p className="font-semibold text-foreground">£{selectedService?.price}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/50 font-medium">Clinician</p>
                                            <p className="font-semibold text-foreground">{selectedClinician}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/50 font-medium">Date</p>
                                            <p className="font-semibold text-foreground">{selectedDate}</p>
                                        </div>
                                        <div>
                                            <p className="text-foreground/50 font-medium">Time</p>
                                            <p className="font-semibold text-foreground">{selectedTime}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-foreground/50 font-medium">Patient</p>
                                            <p className="font-semibold text-foreground">{patientInfo.fullName} ({patientInfo.email})</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <hr className="border-black/[.15] dark:border-white/[.22]" />

                            <div className="flex flex-col gap-6">
                                <h2 className="text-lg font-bold text-foreground">Payment Options</h2>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <div
                                        onClick={() => setPaymentMethod("full")}
                                        className={`cursor-pointer rounded-xl border p-4 transition-all ${paymentMethod === "full" ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600/30 dark:bg-blue-600/10" : "border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] hover:border-black/[.15] dark:hover:border-white/[.3]"}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-4 w-4 items-center justify-center rounded-full border ${paymentMethod === "full" ? "border-blue-600" : "border-black/[.2] dark:border-white/[.3]"}`}>
                                                {paymentMethod === "full" && <div className="h-2 w-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <span className="font-semibold text-foreground">Full Payment</span>
                                        </div>
                                        <p className="mt-2 text-xs text-foreground/60 ml-7">Pay £{selectedService?.price} now</p>
                                    </div>
                                    <div
                                        onClick={() => setPaymentMethod("deposit")}
                                        className={`cursor-pointer rounded-xl border p-4 transition-all ${paymentMethod === "deposit" ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600/30 dark:bg-blue-600/10" : "border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] hover:border-black/[.15] dark:hover:border-white/[.3]"}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-4 w-4 items-center justify-center rounded-full border ${paymentMethod === "deposit" ? "border-blue-600" : "border-black/[.2] dark:border-white/[.3]"}`}>
                                                {paymentMethod === "deposit" && <div className="h-2 w-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <span className="font-semibold text-foreground">Deposit</span>
                                        </div>
                                        <p className="mt-2 text-xs text-foreground/60 ml-7">Pay 50% (£{selectedService ? selectedService.price / 2 : 0}) now to secure booking</p>
                                    </div>
                                    <div
                                        onClick={() => setPaymentMethod("pay_at_clinic")}
                                        className={`cursor-pointer rounded-xl border p-4 transition-all ${paymentMethod === "pay_at_clinic" ? "border-blue-600 bg-blue-600/5 ring-1 ring-blue-600/30 dark:bg-blue-600/10" : "border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] hover:border-black/[.15] dark:hover:border-white/[.3]"}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-4 w-4 items-center justify-center rounded-full border ${paymentMethod === "pay_at_clinic" ? "border-blue-600" : "border-black/[.2] dark:border-white/[.3]"}`}>
                                                {paymentMethod === "pay_at_clinic" && <div className="h-2 w-2 rounded-full bg-blue-600"></div>}
                                            </div>
                                            <span className="font-semibold text-foreground">Pay at Clinic</span>
                                        </div>
                                        <p className="mt-2 text-xs text-foreground/60 ml-7">Settle payment on arrival</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Navigation */}
                <div className="mx-auto mt-6 flex max-w-4xl items-center justify-between">
                    <Button
                        variant="outline"
                        onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                        disabled={currentStep === 1}
                    >
                        Back
                    </Button>

                    {currentStep < 3 ? (
                        <Button
                            variant="filled"
                            onClick={() => setCurrentStep(prev => Math.min(3, prev + 1))}
                            disabled={
                                (currentStep === 1 && (!patientInfo.fullName || !consent.policies || !consent.privacy || !consent.signature)) ||
                                (currentStep === 2 && (!selectedService || !selectedClinician || !selectedDate || !selectedTime))
                            }
                        >
                            Continue to Step {currentStep + 1}
                        </Button>
                    ) : (
                        <Button
                            variant="filled"
                            onClick={handleConfirmBooking}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            Confirm Booking
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

