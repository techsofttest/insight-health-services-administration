"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DetailDrawer } from "@/components/ui/detail-drawer";
import {
    Search,
    Plus,
    Filter,
    MoreVertical,
    Calendar as CalendarIcon,
    Clock,
    User,
    Stethoscope,
    FileText,
    AlertCircle,
    X,
    Check,
    Ban,
    CreditCard
} from "lucide-react";

// SRS Status Types
type AppointmentStatus = "Pending" | "Confirmed" | "Checked-In" | "Completed" | "Cancelled" | "No Show";

type RoleType = "super_admin" | "administrator" | "reception" | "clinician";

interface Appointment {
    id: string;
    patientId: string;
    patientName: string;
    service: string;
    clinician: string;
    date: string;
    time: string;
    status: AppointmentStatus;
    internalNotes: string;
    patientNotes: string;
    cancellationDate?: string;
    cancellationReason?: string;
    cancelledBy?: string;
}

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

export default function AppointmentsManager() {
    // DEMONSTRATION ONLY: Mock role loadable from localStorage/Context
    const [userRole, setUserRole] = useState<RoleType>("reception");

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as RoleType | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);

    // Security layer: Block clinical staff from this operational view


    const generateAppointments = (): Appointment[] => {
        const list: Appointment[] = [];
        const patients = [
            { id: "PAT-001", name: "Eleanor Vance" },
            { id: "PAT-002", name: "James Holden" },
            { id: "PAT-003", name: "Sophia Sterling" },
            { id: "PAT-004", name: "Amos Burton" },
            { id: "PAT-005", name: "Naomi Nagata" },
            { id: "PAT-006", name: "Alex Kamal" },
            { id: "PAT-007", name: "Julie Mao" },
            { id: "PAT-008", name: "Clarissa Mao" },
            { id: "PAT-009", name: "Bobby Draper" },
            { id: "PAT-010", name: "Chrisjen Avasarala" },
            { id: "PAT-011", name: "Sadavir Errinwright" },
            { id: "PAT-012", name: "Fred Johnson" },
        ];
        const services = [
            "4D/5D Baby Scan", "Well Woman Scan", "NIPT Blood Test", "Early Pregnancy Scan", 
            "Growth Scan", "General Blood Tests", "Gender Scan", "Dating Scan", "Reassurance Scan"
        ];
        const clinicians = [
            "Dr. Sarah Jenkins", "Dr. Marcus Thorne", "Tech. Anna Lewis", "Dr. Robert Chen", "Dr. Emily Taylor"
        ];
        const statuses: AppointmentStatus[] = [
            "Confirmed", "Pending", "Checked-In", "Completed", "Cancelled", "No Show"
        ];
        
        let idCounter = 201;
        // Generate from July 8 (08) to July 20 (20)
        for (let day = 8; day <= 20; day++) {
            const dateStr = `2026-07-${String(day).padStart(2, '0')}`;
            // 10 appointments per day
            for (let i = 0; i < 10; i++) {
                const hour = 9 + Math.floor(i / 2);
                const minute = (i % 2) * 30;
                const timeStr = `${String(hour === 12 ? 12 : hour % 12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
                
                const patient = patients[(day * 3 + i) % patients.length];
                const service = services[(day * 2 + i * 5) % services.length];
                const clinician = clinicians[(day + i * 2) % clinicians.length];
                const status = statuses[(day * i + 3) % statuses.length];
                
                list.push({
                    id: `APT-${idCounter++}`,
                    patientId: patient.id,
                    patientName: patient.name,
                    service,
                    clinician,
                    date: dateStr,
                    time: timeStr,
                    status,
                    internalNotes: "",
                    patientNotes: ""
                });
            }
        }
        return list;
    };

    // Mock Database
    const [appointments, setAppointments] = useState<Appointment[]>(() => generateAppointments());

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);
    const [isCancelling, setIsCancelling] = useState(false);

    const [editCategory, setEditCategory] = useState("Pregnancy Scans");
    const [editService, setEditService] = useState("");

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filterStatus, setFilterStatus] = useState<string>("All");
    const [filterCategory, setFilterCategory] = useState<string>("All");
    const [filterService, setFilterService] = useState<string>("All");
    const [filterClinician, setFilterClinician] = useState<string>("All");

    const getTodayDateString = () => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    };

    const [filterDate, setFilterDate] = useState(getTodayDateString());

    const uniqueClinicians = Array.from(new Set(appointments.map(a => a.clinician)));

    const filteredAppointments = appointments.filter(apt => {
        const matchesSearch = searchQuery === "" || 
            apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
            apt.id.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesStatus = filterStatus === "All" || apt.status === filterStatus;
        
        let matchesService = true;
        if (filterCategory !== "All") {
            const aptCategory = servicesData.find(s => s.name === apt.service)?.category;
            matchesService = aptCategory === filterCategory;
            if (matchesService && filterService !== "All") {
                matchesService = apt.service === filterService;
            }
        }
        
        const matchesClinician = filterClinician === "All" || apt.clinician === filterClinician;
        const matchesDate = !filterDate || apt.date === filterDate;
        
        return matchesSearch && matchesStatus && matchesService && matchesClinician && matchesDate;
    });

    useEffect(() => {
        setIsCancelling(false);
        if (selectedApt) {
            const cat = servicesData.find(s => s.name === selectedApt.service)?.category || "Pregnancy Scans";
            setEditCategory(cat);
            setEditService(selectedApt.service);
        }
    }, [selectedApt?.id]);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            const id = params.get("id");
            if (id) {
                const found = appointments.find(a => a.id === id);
                if (found) {
                    setSelectedApt(found);
                }
            }
        }
    }, [appointments]);

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    const getStatusBadge = (status: AppointmentStatus) => {
        switch (status) {
            case "Confirmed": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "Pending": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
            case "Checked-In": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
            case "Completed": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
            case "Cancelled": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
            case "No Show": return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400";
            default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
        }
    };

    const handleStatusUpdate = (id: string, newStatus: AppointmentStatus) => {
        setAppointments(prev => prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt));
        if (selectedApt?.id === id) {
            setSelectedApt(prev => prev ? { ...prev, status: newStatus } : null);
        }
    };

    if (userRole === "clinician") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <Ban className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">Access Denied</h1>
                <p className="mt-2 text-foreground/60">
                    Clinical staff must use the 'My Schedule' module for appointment tracking.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full overflow-hidden">

            {/* Left Pane: Data Table (Shrinks if drawer is open) */}
            <div className={`flex flex-col transition-all duration-300 ease-in-out ${(selectedApt || isFilterOpen) ? "w-2/3 border-r border-black/[.15] dark:border-white/[.22]" : "w-full"}`}>

                {/* Header & Toolbar */}
                <div className="flex flex-col gap-4 border-b border-black/[.15] p-8 dark:border-white/[.22]">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Appointments</h1>
                            <p className="mt-1 text-sm text-foreground/60">Manage bookings, modifications, and cancellations.</p>
                        </div>
                        <Link href="/dashboard/appointments/new">
                            <Button variant="filled" icon={Plus}>
                                New Appointment
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                            <input
                                type="text"
                                placeholder="Search by patient name, ID, or reference..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                            />
                        </div>
                        <div className="flex gap-2">
                            <div className="relative flex-1 sm:flex-none">
                                <CalendarIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    className="h-10 w-full sm:w-auto rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-3 text-sm font-medium text-foreground focus:border-brand focus:outline-none dark:border-white/[.22] cursor-pointer"
                                />
                            </div>
                            <Button variant="outline" icon={Filter} onClick={() => {
                                setSelectedApt(null);
                                setIsFilterOpen(true);
                            }}>
                                Filter
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Table Body */}
                <div className="flex-1 overflow-hidden bg-white dark:bg-zinc-900 p-8">
                    <div className="h-full rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] overflow-auto thin-scrollbar">
                        <table className="w-full text-left text-sm text-foreground">
                            <thead className="border-b border-black/[.15] bg-black/[.02] text-xs uppercase text-foreground/60 dark:border-white/[.22] dark:bg-white/[.02]">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Patient</th>
                                    <th className="px-6 py-4 font-medium">Service & Clinician</th>
                                    <th className="px-6 py-4 font-medium">Date & Time</th>
                                    <th className="px-6 py-4 font-medium">Status</th>
                                    <th className="px-6 py-4 text-right font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/[.15] dark:divide-white/[.22]">
                                {filteredAppointments.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center gap-2">
                                                <CalendarIcon className="h-8 w-8 text-foreground/30" />
                                                <p className="font-semibold text-foreground/80">No appointments scheduled</p>
                                                <p className="text-xs text-foreground/50">Please select a different date or refine your filters.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredAppointments.map((apt) => (
                                        <tr
                                            key={apt.id}
                                            onClick={() => {
                                                setIsFilterOpen(false);
                                                setSelectedApt(apt);
                                            }}
                                            className={`cursor-pointer transition-colors hover:bg-black/[.04] dark:hover:bg-white/[.04] ${selectedApt?.id === apt.id ? "bg-brand/5 dark:bg-brand/10" : ""}`}
                                        >
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-xs">
                                                        {getInitials(apt.patientName)}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-foreground">{apt.patientName}</span>
                                                        <span className="text-xs text-foreground/50">{apt.id}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-foreground/90">{apt.service}</span>
                                                    <span className="text-xs text-foreground/50 flex items-center gap-1 mt-0.5">
                                                        <Stethoscope className="h-3 w-3" /> {apt.clinician}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-foreground/90 flex items-center gap-1">
                                                        <CalendarIcon className="h-3 w-3" /> {apt.date}
                                                    </span>
                                                    <span className="text-xs text-foreground/50 flex items-center gap-1 mt-0.5">
                                                        <Clock className="h-3 w-3" /> {apt.time}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadge(apt.status)}`}>
                                                    {apt.status}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-right">
                                                <Button variant="ghost" size="xs" icon={MoreVertical} />
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Right Pane: Contextual Drawer (Edit / Notes / Cancel) */}
            {selectedApt && (
                <DetailDrawer
                    onClose={() => setSelectedApt(null)}
                    title="Booking Details"
                    subtitle={selectedApt.id}
                >
                    <div className="flex flex-col gap-8">

                        {/* Action Banner */}
                        <div className="flex flex-col gap-4 rounded-lg border border-black/[.15] bg-white dark:bg-zinc-900 p-4 dark:border-white/[.22] dark:bg-zinc-900">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-sm">
                                        {getInitials(selectedApt.patientName)}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-foreground">{selectedApt.patientName}</span>
                                        <span className="text-xs text-foreground/50">{selectedApt.id}</span>
                                    </div>
                                </div>
                                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusBadge(selectedApt.status)}`}>
                                    {selectedApt.status}
                                </span>
                            </div>

                            <hr className="border-black/[.15] dark:border-white/[.22]" />

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-medium text-foreground/70">Update Appointment Status</label>
                                <select
                                    value=""
                                    onChange={(e) => {
                                        if (e.target.value === "cancel_intent") {
                                            setIsCancelling(true);
                                        } else {
                                            setIsCancelling(false);
                                            handleStatusUpdate(selectedApt.id, e.target.value as AppointmentStatus);
                                        }
                                    }}
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm font-medium focus:border-brand focus:outline-none dark:border-white/[.22] dark:bg-zinc-900 cursor-pointer"
                                >
                                    <option value="" disabled>Select new status...</option>
                                    {selectedApt.status !== "Pending" && <option value="Pending">Revert to Pending</option>}
                                    {selectedApt.status !== "Confirmed" && <option value="Confirmed">Mark Confirmed</option>}
                                    {selectedApt.status !== "Checked-In" && <option value="Checked-In">Check-In Patient</option>}
                                    {selectedApt.status !== "Completed" && <option value="Completed">Mark Completed</option>}
                                    {selectedApt.status !== "No Show" && <option value="No Show">Mark No-Show</option>}
                                    {selectedApt.status !== "Cancelled" && <option value="cancel_intent">Cancel Appointment</option>}
                                </select>
                            </div>
                        </div>

                        {/* Billing / Payment Section */}
                        <div className="flex flex-col gap-3 rounded-lg border border-black/[.15] bg-white dark:bg-zinc-900 p-4 dark:border-white/[.22] dark:bg-zinc-900">
                            <label className="text-xs font-semibold uppercase tracking-wider text-foreground/50">Billing Actions</label>
                            <Link href={`/dashboard/payments?new=true&patientName=${encodeURIComponent(selectedApt.patientName)}&appointmentRef=${encodeURIComponent(selectedApt.id)}&service=${encodeURIComponent(selectedApt.service)}`}>
                                <Button variant="outline" className="w-full flex items-center justify-center gap-2 border-brand text-brand hover:bg-[#3C43EC]/5" icon={CreditCard}>
                                    Pay Now
                                </Button>
                            </Link>
                        </div>

                        {selectedApt.status === "Cancelled" ? (
                            <div className="flex flex-col gap-4 pb-8">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Cancellation Details</h3>
                                <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-900/30 dark:bg-zinc-900/10">
                                    <div className="space-y-4">
                                        <div>
                                            <span className="block text-xs font-medium text-zinc-800/70 dark:text-zinc-400/70 mb-1">Reason for Cancellation</span>
                                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-300">{selectedApt.cancellationReason || "No reason provided"}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <span className="block text-xs font-medium text-zinc-800/70 dark:text-zinc-400/70 mb-1">Date</span>
                                                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-300">{selectedApt.cancellationDate || "Unknown"}</span>
                                            </div>
                                            <div>
                                                <span className="block text-xs font-medium text-zinc-800/70 dark:text-zinc-400/70 mb-1">Cancelled By</span>
                                                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-300">{selectedApt.cancelledBy || "Unknown staff"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : isCancelling ? (
                            <div className="flex flex-col gap-4 pb-8">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Cancel Appointment</h3>
                                <div className="flex flex-col gap-3">
                                    <p className="text-xs text-foreground/70">
                                        Cancelling will release this time slot. You must provide a reason.
                                    </p>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-medium text-foreground/80">Cancellation Reason</label>
                                        <input
                                            type="text"
                                            placeholder="e.g., Patient requested, No show..."
                                            className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                        />
                                    </div>

                                    {/* <div className="space-y-1.5">
                                            <label className="text-xs font-medium text-foreground/80">Cancellation Date</label>
                                            <input
                                                type="date"
                                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                            />
                                        </div> */}

                                    <div className="flex gap-2 mt-2">
                                        <Button variant="outline" className="flex-[2] whitespace-nowrap border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20" icon={Ban} onClick={() => {
                                            handleStatusUpdate(selectedApt.id, "Cancelled");
                                            setIsCancelling(false);
                                        }}>
                                            Confirm Cancel
                                        </Button>
                                        <Button variant="outline" className="flex-1" onClick={() => setIsCancelling(false)}>
                                            Back
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Modification Form (SRS Requirement) */}
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Modify Details</h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-foreground/70">Service Category</label>
                                            <select
                                                value={editCategory}
                                                onChange={(e) => {
                                                    setEditCategory(e.target.value);
                                                    const firstService = servicesData.find(s => s.category === e.target.value)?.name || "";
                                                    setEditService(firstService);
                                                }}
                                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                            >
                                                <option value="Pregnancy Scans">Pregnancy Scans</option>
                                                <option value="Blood Tests">Blood Tests</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-foreground/70">Service</label>
                                            <select
                                                value={editService}
                                                onChange={(e) => setEditService(e.target.value)}
                                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                            >
                                                {servicesData.filter(s => s.category === editCategory).map(s => (
                                                    <option key={s.id} value={s.name}>{s.name}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="mb-1 block text-xs font-medium text-foreground/70">Date</label>
                                                <input type="date" defaultValue={selectedApt.date} className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]" />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-xs font-medium text-foreground/70">Time</label>
                                                <input type="time" defaultValue="09:00" className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]" />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-foreground/70">Assigned Clinician</label>
                                            <select className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]">
                                                <option>{selectedApt.clinician}</option>
                                                <option>Dr. Marcus Thorne</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* <hr className="border-black/[.15] dark:border-white/[.22]" /> */}

                                {/* Appointment Notes (SRS Requirement) */}
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">Appointment Notes</h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="mb-1 flex items-center gap-1 text-xs font-medium text-foreground/70">
                                                <AlertCircle className="h-3 w-3" /> Internal Staff Note
                                            </label>
                                            <textarea
                                                defaultValue={selectedApt.internalNotes}
                                                placeholder="Add a private note..."
                                                className="w-full resize-none rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                                rows={2}
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-1 flex items-center gap-1 text-xs font-medium text-foreground/70">
                                                <FileText className="h-3 w-3" /> Patient Note
                                            </label>
                                            <textarea
                                                defaultValue={selectedApt.patientNotes}
                                                placeholder="Notes visible to patient/general..."
                                                className="w-full resize-none rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                                rows={2}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Button variant="filled" className="w-full mt-4">
                                    Save Changes
                                </Button>
                            </>
                        )}

                    </div>
                </DetailDrawer>
            )}

            {/* Filter Drawer */}
            {isFilterOpen && (
                <DetailDrawer
                    onClose={() => setIsFilterOpen(false)}
                    title="Filter Appointments"
                    subtitle="Refine your view"
                >
                    <div className="flex flex-col gap-6">
                        {/* Status Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground/80">Status</label>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Checked-In">Checked-In</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="No Show">No Show</option>
                            </select>
                        </div>

                        {/* Category Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground/80">Service Category</label>
                            <select
                                value={filterCategory}
                                onChange={(e) => {
                                    setFilterCategory(e.target.value);
                                    setFilterService("All");
                                }}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                            >
                                <option value="All">All Categories</option>
                                <option value="Pregnancy Scans">Pregnancy Scans</option>
                                <option value="Blood Tests">Blood Tests</option>
                            </select>
                        </div>

                        {/* Service Filter */}
                        <div className={`transition-opacity duration-300 ${filterCategory === "All" ? "opacity-50 pointer-events-none" : ""}`}>
                            <label className="mb-2 block text-sm font-semibold text-foreground/80">Specific Service</label>
                            <select
                                value={filterService}
                                onChange={(e) => setFilterService(e.target.value)}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                            >
                                <option value="All">All Services</option>
                                {filterCategory !== "All" && servicesData.filter(s => s.category === filterCategory).map(s => (
                                    <option key={s.id} value={s.name}>{s.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Clinician Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-foreground/80">Clinician</label>
                            <select
                                value={filterClinician}
                                onChange={(e) => setFilterClinician(e.target.value)}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                            >
                                <option value="All">All Clinicians</option>
                                {uniqueClinicians.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mt-4 flex gap-2">
                            <Button variant="filled" className="flex-1" onClick={() => setIsFilterOpen(false)}>Apply Filters</Button>
                            <Button variant="outline" className="flex-1" onClick={() => {
                                setFilterStatus("All");
                                setFilterCategory("All");
                                setFilterService("All");
                                setFilterClinician("All");
                            }}>Reset Filters</Button>
                        </div>
                    </div>
                </DetailDrawer>
            )}
        </div>
    );
}
