"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    ChevronLeft,
    ChevronRight,
    Calendar as CalendarIcon,
    Plus,
    Filter,
    Settings2,
    Clock,
    Search,
    FileText
} from "lucide-react";

// SRS Status Types
type AppointmentStatus = "Pending" | "Confirmed" | "Checked-In" | "Completed" | "Cancelled" | "No Show";

interface Appointment {
    id: string;
    patient: string;
    service: string;
    staffId: string;
    date: string;
    startTime: string; // e.g., "09:00"
    durationMinutes: number;
    status: AppointmentStatus;
}

type RoleType = "super_admin" | "administrator" | "reception" | "clinician";

export default function CalendarMatrix() {
    // DEMONSTRATION ONLY: Mock role and state loaded from localStorage
    const [userRole, setUserRole] = useState<RoleType>("administrator");
    const [currentDate, setCurrentDate] = useState(new Date("2026-07-08"));
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRole, setSelectedRole] = useState("All");
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const dateInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as RoleType | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);

    const handlePrevDay = () => {
        const prev = new Date(currentDate);
        prev.setDate(prev.getDate() - 1);
        setCurrentDate(prev);
    };

    const handleNextDay = () => {
        const next = new Date(currentDate);
        next.setDate(next.getDate() + 1);
        setCurrentDate(next);
    };

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
        }
    };

    // Mock Staff Roster (expanded to 12 staffs across categories)
    const staff = [
        { id: "S1", name: "Dr. Sarah Jenkins", role: "Sonographer" },
        { id: "S2", name: "Dr. Marcus Thorne", role: "Clinician" },
        { id: "S3", name: "Tech. Anna Lewis", role: "Phlebotomist" },
        { id: "S4", name: "Dr. Robert Chen", role: "Sonographer" },
        { id: "S5", name: "Dr. Lisa Wong", role: "Clinician" },
        { id: "S6", name: "Tech. David Kim", role: "Phlebotomist" },
        { id: "S7", name: "Dr. Emily Taylor", role: "Sonographer" },
        { id: "S8", name: "Dr. John Davis", role: "Clinician" },
        { id: "S9", name: "Tech. Emma Wilson", role: "Phlebotomist" },
        { id: "S10", name: "Dr. Michael Brown", role: "Sonographer" },
        { id: "S11", name: "Dr. Susan Miller", role: "Clinician" },
        { id: "S12", name: "Tech. James Garcia", role: "Phlebotomist" },
    ];

    // Mock Appointments
    const appointments: Appointment[] = [
        { id: "APT-201", patient: "Eleanor Vance", service: "4D/5D Baby Scan", staffId: "S1", date: "2026-07-08", startTime: "09:00", durationMinutes: 60, status: "Confirmed" },
        { id: "APT-202", patient: "James Holden", service: "Well Woman Scan", staffId: "S1", date: "2026-07-08", startTime: "10:30", durationMinutes: 45, status: "Pending" },
        { id: "APT-203", patient: "Sophia Sterling", service: "NIPT Blood Test", staffId: "S3", date: "2026-07-08", startTime: "08:30", durationMinutes: 30, status: "Completed" },
        { id: "APT-204", patient: "Amos Burton", service: "Early Pregnancy Scan", staffId: "S2", date: "2026-07-09", startTime: "11:00", durationMinutes: 60, status: "Checked-In" },
        { id: "APT-205", patient: "Naomi Nagata", service: "Growth Scan", staffId: "S1", date: "2026-07-09", startTime: "13:00", durationMinutes: 45, status: "Cancelled" },
        { id: "APT-206", patient: "Alex Kamal", service: "General Blood Tests", staffId: "S3", date: "2026-07-10", startTime: "14:00", durationMinutes: 30, status: "No Show" },
        { id: "APT-207", patient: "Julie Mao", service: "4D/5D Baby Scan", staffId: "S4", date: "2026-07-07", startTime: "09:30", durationMinutes: 60, status: "Confirmed" },
        { id: "APT-208", patient: "Clarissa Mao", service: "Well Woman Scan", staffId: "S7", date: "2026-07-07", startTime: "11:30", durationMinutes: 45, status: "Pending" },
        // Added Data - 20 more appointments
        { id: "APT-209", patient: "Bobbie Draper", service: "Growth Scan", staffId: "S1", date: "2026-07-08", startTime: "12:00", durationMinutes: 45, status: "Completed" },
        { id: "APT-210", patient: "Chrisjen Avasarala", service: "Nuchal Translucency", staffId: "S4", date: "2026-07-08", startTime: "14:00", durationMinutes: 60, status: "Confirmed" },
        { id: "APT-211", patient: "Fred Johnson", service: "Doppler Scan", staffId: "S7", date: "2026-07-08", startTime: "15:30", durationMinutes: 30, status: "Checked-In" },
        { id: "APT-212", patient: "Sadavir Errinwright", service: "Anomaly Scan", staffId: "S10", date: "2026-07-08", startTime: "16:00", durationMinutes: 60, status: "Pending" },
        { id: "APT-213", patient: "Anderson Dawes", service: "Well Man Scan", staffId: "S2", date: "2026-07-08", startTime: "09:30", durationMinutes: 45, status: "Confirmed" },
        { id: "APT-214", patient: "Josephus Miller", service: "Musculoskeletal Scan", staffId: "S5", date: "2026-07-08", startTime: "11:00", durationMinutes: 30, status: "Completed" },
        { id: "APT-215", patient: "Roberta 'Bobbie' W.", service: "Abdominal Scan", staffId: "S8", date: "2026-07-08", startTime: "13:00", durationMinutes: 45, status: "Checked-In" },
        { id: "APT-216", patient: "Marco Inaros", service: "Thyroid Scan", staffId: "S11", date: "2026-07-08", startTime: "14:30", durationMinutes: 30, status: "Pending" },
        { id: "APT-217", patient: "Filip Inaros", service: "Hormone Profile", staffId: "S3", date: "2026-07-08", startTime: "10:00", durationMinutes: 15, status: "Confirmed" },
        { id: "APT-218", patient: "Karal", service: "Vitamin D Test", staffId: "S6", date: "2026-07-08", startTime: "11:30", durationMinutes: 15, status: "Completed" },
        { id: "APT-219", patient: "Ensign Larson", service: "Full Blood Count", staffId: "S9", date: "2026-07-08", startTime: "13:45", durationMinutes: 15, status: "No Show" },
        { id: "APT-220", patient: "Arjun Avasarala", service: "Lipid Profile", staffId: "S12", date: "2026-07-08", startTime: "15:00", durationMinutes: 15, status: "Checked-In" },
        // Cancelled Appointments per category
        { id: "APT-221", patient: "Antony Dresden", service: "4D/5D Baby Scan", staffId: "S7", date: "2026-07-08", startTime: "10:00", durationMinutes: 60, status: "Cancelled" }, // Sonographer
        { id: "APT-222", patient: "Jules-Pierre Mao", service: "Well Man Scan", staffId: "S8", date: "2026-07-08", startTime: "16:00", durationMinutes: 45, status: "Cancelled" }, // Clinician
        { id: "APT-223", patient: "Katoa", service: "NIPT Blood Test", staffId: "S9", date: "2026-07-08", startTime: "09:00", durationMinutes: 30, status: "Cancelled" }, // Phlebotomist
        // More appointments for different days
        { id: "APT-224", patient: "Praxidike Meng", service: "Growth Scan", staffId: "S1", date: "2026-07-09", startTime: "09:00", durationMinutes: 45, status: "Confirmed" },
        { id: "APT-225", patient: "Mei Meng", service: "Pediatric Blood Draw", staffId: "S6", date: "2026-07-09", startTime: "10:00", durationMinutes: 30, status: "Confirmed" },
        { id: "APT-226", patient: "Elise Holden", service: "Well Woman Scan", staffId: "S5", date: "2026-07-07", startTime: "14:00", durationMinutes: 45, status: "Completed" },
        { id: "APT-227", patient: "Samara Rosenberg", service: "General Blood Tests", staffId: "S12", date: "2026-07-10", startTime: "10:30", durationMinutes: 15, status: "Confirmed" },
        { id: "APT-228", patient: "Carlos c de Baca", service: "Early Pregnancy Scan", staffId: "S10", date: "2026-07-10", startTime: "11:00", durationMinutes: 60, status: "Pending" },
    ];

    // System Config: Clinic Hours (08:00 AM to 05:00 PM)
    const hours = Array.from({ length: 10 }, (_, i) => i + 8);
    const rowHeight = 120; // 120px per hour for absolute positioning calculation

    // Helper mapping for SRS color-coded status indicators
    const getStatusColors = (status: AppointmentStatus) => {
        switch (status) {
            case "Confirmed": return "bg-blue-100 border-blue-300 text-blue-900 dark:bg-blue-900/30 dark:border-blue-700/50 dark:text-blue-200";
            case "Pending": return "bg-orange-100 border-orange-300 text-orange-900 dark:bg-orange-900/30 dark:border-orange-700/50 dark:text-orange-200";
            case "Checked-In": return "bg-purple-100 border-purple-300 text-purple-900 dark:bg-purple-900/30 dark:border-purple-700/50 dark:text-purple-200";
            case "Completed": return "bg-green-100 border-green-300 text-green-900 dark:bg-green-900/30 dark:border-green-700/50 dark:text-green-200";
            case "Cancelled": return "bg-red-100 border-red-300 text-red-900 dark:bg-red-900/30 dark:border-red-700/50 dark:text-red-200 line-through opacity-70";
            case "No Show": return "bg-zinc-100 border-zinc-300 text-zinc-900 dark:bg-zinc-800 dark:border-zinc-700/50 dark:text-zinc-400 opacity-70";
            default: return "bg-gray-100 border-gray-300 text-gray-900 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200";
        }
    };

    // Logic to map time strings ("09:30") to absolute pixel positions within the grid cell
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    const calculatePosition = (startTime: string, durationMinutes: number) => {
        const [hrs, mins] = startTime.split(":").map(Number);
        const startOffset = ((hrs - 8) * rowHeight) + ((mins / 60) * rowHeight);
        const height = (durationMinutes / 60) * rowHeight;
        return { top: `${startOffset}px`, height: `${height}px` };
    };

    // Filter logic
    const filteredStaff = staff.filter(member => {
        const matchesRole = selectedRole === "All" || member.role === selectedRole;
        const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            appointments.some(apt => apt.staffId === member.id && apt.patient.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesRole && matchesSearch;
    });

    const formattedCurrentDate = currentDate.getFullYear() + "-" + String(currentDate.getMonth() + 1).padStart(2, '0') + "-" + String(currentDate.getDate()).padStart(2, '0');

    const filteredAppointments = appointments.filter(apt =>
        apt.date === formattedCurrentDate &&
        (apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
            staff.find(s => s.id === apt.staffId)?.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="flex h-full w-full flex-col p-8">

            {/* Module Toolbar */}
            <div className="mb-6 flex flex-col gap-4 border-b border-black/[.15] pb-6 dark:border-white/[.22]">
                {/* Header Row */}
                <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">Calendar Matrix</h1>
                    {/* Actions */}
                    <Button variant="filled" icon={FileText} onClick={() => router.push('/dashboard/appointments')}>
                        See Appointments
                    </Button>
                </div>
                {/* Filters and Search Row */}
                <div className="flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
                    {/* Date Navigator */}
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-1 dark:border-white/[.22]">
                            <Button variant="ghost" size="xs" icon={ChevronLeft} onClick={handlePrevDay} className="px-2" />
                            <div
                                className="relative flex items-center gap-2 px-3 text-sm font-medium text-foreground cursor-pointer hover:bg-black/[.04] dark:hover:bg-white/[.04] rounded-md py-1 transition-colors"
                                onClick={() => {
                                    if (dateInputRef.current && 'showPicker' in HTMLInputElement.prototype) {
                                        dateInputRef.current.showPicker();
                                    } else if (dateInputRef.current) {
                                        dateInputRef.current.focus();
                                    }
                                }}
                            >
                                <CalendarIcon className="h-4 w-4 text-brand" />
                                {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                                <input
                                    ref={dateInputRef}
                                    type="date"
                                    className="sr-only"
                                    value={formattedCurrentDate}
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            const [year, month, day] = e.target.value.split('-');
                                            setCurrentDate(new Date(parseInt(year), parseInt(month) - 1, parseInt(day)));
                                        }
                                    }}
                                />
                            </div>
                            <Button variant="ghost" size="xs" icon={ChevronRight} onClick={handleNextDay} className="px-2" />
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="flex flex-wrap items-center gap-4">
                        {/* Search Bar */}
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                            <input
                                type="text"
                                placeholder="Search patient or doctor..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-4 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                            />
                        </div>
                        {/* Filter Dropdown */}
                        <div className="relative">
                            <Button variant="outline" icon={Filter} onClick={() => setShowFilterDropdown(!showFilterDropdown)}>
                                Filter: {selectedRole}
                            </Button>
                            {showFilterDropdown && (
                                <div className="absolute right-0 mt-2 z-30 w-48 rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-1 shadow-lg dark:border-white/[.22]">
                                    {["All", "Sonographer", "Clinician", "Phlebotomist"].map(role => (
                                        <button
                                            key={role}
                                            onClick={() => {
                                                setSelectedRole(role);
                                                setShowFilterDropdown(false);
                                            }}
                                            className="w-full rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-black/[.04] dark:hover:bg-white/[.04]"
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Calendar Grid - Horizontal Scroll for dense schedules */}
            <div ref={scrollContainerRef} className="flex-1 overflow-auto thin-scrollbar rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] dark:bg-zinc-900 thin-scrollbar ">
                <div className="flex flex-col" style={{ width: `${80 + (filteredStaff.length * 220)}px` }}>

                    {/* Header Row: Staff Members */}
                    <div className="sticky top-0 z-40 flex border-b border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] dark:bg-zinc-900">
                        <div className="sticky left-0 z-50 w-20 border-r border-black/[.15] bg-white dark:bg-zinc-900 p-4 dark:border-white/[.22] dark:bg-zinc-900">
                            {/* Time Column Header (Empty) */}
                        </div>
                        {filteredStaff.map((member) => (
                            <div key={member.id} className="flex flex-1 min-w-[220px] flex-col items-center justify-center border-r border-black/[.15] py-4 last:border-r-0 dark:border-white/[.22]">
                                <span className="text-sm font-semibold text-foreground">{member.name}</span>
                                <span className="text-xs text-foreground/50">{member.role}</span>
                            </div>
                        ))}
                    </div>

                    {/* Grid Body */}
                    <div className="relative flex">
                        {/* Y-Axis: Time Slots */}
                        <div className="sticky left-0 z-30 w-20 border-r border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] dark:bg-zinc-900">
                            {hours.map((hour) => (
                                <div
                                    key={hour}
                                    className="flex flex-col items-end pr-3 pt-2 text-xs font-medium text-foreground/50 border-b border-black/[.04] dark:border-white/[.04]"
                                    style={{ height: `${rowHeight}px` }}
                                >
                                    {hour === 12 ? '12:00 PM' : hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`}
                                </div>
                            ))}
                        </div>

                        {/* X-Axis: Staff Lanes */}
                        <div className="relative flex flex-1">
                            {/* Background Grid Lines */}
                            <div className="absolute inset-0 flex flex-col pointer-events-none">
                                {hours.map((hour) => (
                                    <div key={`line-${hour}`} className="w-full border-b border-black/[.04] dark:border-white/[.04]" style={{ height: `${rowHeight}px` }} />
                                ))}
                            </div>

                            {/* Staff Appointment Lanes */}
                            {filteredStaff.map((member) => (
                                <div key={`lane-${member.id}`} className="relative flex-1 min-w-[220px] border-r border-black/[.15] last:border-r-0 dark:border-white/[.22]">

                                    {/* Filter and map appointments for this specific staff member */}
                                    {filteredAppointments
                                        .filter(apt => apt.staffId === member.id)
                                        .map(apt => {
                                            const { top, height } = calculatePosition(apt.startTime, apt.durationMinutes);

                                            return (
                                                <div
                                                    key={apt.id}
                                                    onClick={() => router.push(`/dashboard/appointments?id=${apt.id}`)}
                                                    className={`group absolute left-1 right-1 z-10 flex flex-col overflow-hidden rounded-md border p-2 transition-transform hover:z-20 hover:scale-[1.02] cursor-pointer min-h-[52px] ${getStatusColors(apt.status)}`}
                                                    style={{ top, height }}
                                                >
                                                     <div className="flex items-center gap-1.5 justify-start">
                                                         <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-[9px]">
                                                             {getInitials(apt.patient)}
                                                         </div>
                                                         <span className="truncate text-xs font-bold leading-tight">{apt.patient}</span>
                                                     </div>
                                                    <span className="mt-0.5 truncate text-[11px] font-medium opacity-80">{apt.service}</span>

                                                    <div className="mt-auto hidden group-hover:flex items-center gap-1.5 opacity-90">
                                                        <Clock className="h-3 w-3" />
                                                        <span className="text-[10px] font-semibold">{apt.startTime} ({apt.durationMinutes}m)</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>

            {/* Legend & Scroll Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-foreground/70">
                <div className="flex flex-wrap items-center gap-4">
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-orange-400"></div> Pending</span>
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-blue-500"></div> Confirmed</span>
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-purple-500"></div> Checked-In</span>
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-green-500"></div> Completed</span>
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-red-600 opacity-70"></div> Cancelled</span>
                    <span className="flex items-center gap-2"><div className="h-3 w-3 rounded-sm bg-zinc-300 dark:bg-zinc-800 opacity-70"></div> No Show</span>
                </div>

                {/* Horizontal Scroll Controls on the bottom right */}
                <div className="flex items-center gap-2">
                    <button type="button" onClick={scrollLeft} className="flex h-8 w-8 items-center justify-center rounded-md border border-black/[.15] dark:border-white/[.22] bg-white dark:bg-zinc-900 hover:bg-black/[.04] dark:hover:bg-white/[.04] transition-colors">
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={scrollRight} className="flex h-8 w-8 items-center justify-center rounded-md border border-black/[.15] dark:border-white/[.22] bg-white dark:bg-zinc-900 hover:bg-black/[.04] dark:hover:bg-white/[.04] transition-colors">
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

        </div>
    );
}
