"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DetailDrawer } from "@/components/ui/detail-drawer";
import {
    Search,
    Plus,
    ShieldAlert,
    ShieldCheck,
    UserCog,
    Mail,
    Phone,
    GraduationCap,
    CalendarClock,
    MoreVertical,
    X,
    Lock,
    Stethoscope,
    Briefcase
} from "lucide-react";

// SRS Module 8 Staff Structure
type PermissionLevel = "Administrator" | "Clinician" | "Receptionist";

interface WorkingHours {
    days: string;
    hours: string;
}

interface StaffMember {
    id: string;
    name: string;
    position: string; // e.g., "Lead Sonographer", "Front Desk Manager"
    role: PermissionLevel;
    qualifications: string;
    contact: {
        email: string;
        phone: string;
    };
    schedule: WorkingHours;
    breaks?: string;
    holidays?: string[];
    unavailableDates?: string[];
    isActive: boolean;
}

export default function StaffManagement() {
    const [userRole, setUserRole] = useState<"super_admin" | "administrator" | "reception" | "clinician">("administrator");

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as "super_admin" | "administrator" | "reception" | "clinician" | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);

    // Security layer: Strict block for non-admins


    // Mock Database populated strictly to the SRS 5-account limit
    const [staffList, setStaffList] = useState<StaffMember[]>([
        { id: "EMP-001", name: "Dr. Sarah Jenkins", position: "Lead Sonographer", role: "Clinician", qualifications: "BSc Medical Ultrasound, Fetal Medicine Foundation Certified", contact: { email: "s.jenkins@insight.com", phone: "+1 (555) 123-4567" }, schedule: { days: "Mon - Thu", hours: "08:00 AM - 04:00 PM" }, isActive: true },
        { id: "EMP-002", name: "Michael Chang", position: "Clinic Manager", role: "Administrator", qualifications: "Master of Health Administration (MHA)", contact: { email: "m.chang@insight.com", phone: "+1 (555) 987-6543" }, schedule: { days: "Mon - Fri", hours: "09:00 AM - 05:00 PM" }, isActive: true },
        { id: "EMP-003", name: "Dr. Marcus Thorne", position: "Senior Clinician", role: "Clinician", qualifications: "MD, Obstetrics and Gynaecology", contact: { email: "m.thorne@insight.com", phone: "+1 (555) 234-5678" }, schedule: { days: "Tue - Sat", hours: "09:00 AM - 05:00 PM" }, isActive: true },
        { id: "EMP-004", name: "Elena Rostova", position: "Front Desk Coordinator", role: "Receptionist", qualifications: "BA Communications, Certified Medical Admin", contact: { email: "e.rostova@insight.com", phone: "+1 (555) 876-5432" }, schedule: { days: "Mon - Fri", hours: "08:30 AM - 04:30 PM" }, isActive: true },
        { id: "EMP-005", name: "David Kim", position: "Weekend Receptionist", role: "Receptionist", qualifications: "Medical Billing Certificate", contact: { email: "d.kim@insight.com", phone: "+1 (555) 345-6789" }, schedule: { days: "Fri - Sun", hours: "08:00 AM - 06:00 PM" }, isActive: true },
    ]);

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
    const [newHoliday, setNewHoliday] = useState("");
    const [newUnavailable, setNewUnavailable] = useState("");

    const handleAddHoliday = () => {
        if (newHoliday && selectedStaff) {
            setSelectedStaff({
                ...selectedStaff,
                holidays: [...(selectedStaff.holidays || []), newHoliday]
            });
            setNewHoliday("");
        }
    };

    const handleRemoveHoliday = (index: number) => {
        if (selectedStaff) {
            const newHolidays = [...(selectedStaff.holidays || [])];
            newHolidays.splice(index, 1);
            setSelectedStaff({ ...selectedStaff, holidays: newHolidays });
        }
    };

    const handleAddUnavailable = () => {
        if (newUnavailable && selectedStaff) {
            setSelectedStaff({
                ...selectedStaff,
                unavailableDates: [...(selectedStaff.unavailableDates || []), newUnavailable]
            });
            setNewUnavailable("");
        }
    };

    const handleRemoveUnavailable = (index: number) => {
        if (selectedStaff) {
            const newDates = [...(selectedStaff.unavailableDates || [])];
            newDates.splice(index, 1);
            setSelectedStaff({ ...selectedStaff, unavailableDates: newDates });
        }
    };

    // Filter logic
    const filteredStaff = staffList.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getRoleIcon = (role: PermissionLevel) => {
        switch (role) {
            case "Administrator": return <ShieldCheck className="h-4 w-4" />;
            case "Clinician": return <Stethoscope className="h-4 w-4" />;
            case "Receptionist": return <Briefcase className="h-4 w-4" />;
        }
    };

    const getRoleColors = (role: PermissionLevel) => {
        switch (role) {
            case "Administrator": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800";
            case "Clinician": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800";
            case "Receptionist": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800";
        }
    };



    if (userRole !== "super_admin" && userRole !== "administrator") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-900">
                <ShieldAlert className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">Administrative Lock</h1>
                <p className="mt-2 text-foreground/60">
                    Staff directories and permissions are restricted to Administrative personnel.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full overflow-hidden">

            {/* Left Pane: Staff Roster */}
            <div className={`flex flex-col transition-all duration-300 ease-in-out ${selectedStaff ? "hidden md:flex md:w-2/3 border-r border-black/[.15] dark:border-white/[.22]" : "w-full"}`}>

                {/* Header & Seat Tracker */}
                <div className="flex flex-col gap-4 border-b border-black/[.15] p-8 dark:border-white/[.22]">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold tracking-tight text-foreground">Staff Directory</h1>
                            <p className="mt-1 text-sm text-foreground/60">Manage internal accounts, permissions, and schedules.</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <Button
                                variant="filled"
                                icon={Plus}
                            >
                                Add Staff
                            </Button>
                        </div>
                    </div>

                    <div className="mt-2 relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                        <input
                            type="text"
                            placeholder="Search by name or permission role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-10 w-full max-w-md rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                        />
                    </div>
                </div>

                {/* Roster List */}
                <div className="flex-1 overflow-auto thin-scrollbar bg-white dark:bg-zinc-900 p-8 dark:bg-zinc-900 thin-scrollbar ">
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        {filteredStaff.map((staff) => (
                            <div
                                key={staff.id}
                                onClick={() => setSelectedStaff(staff)}
                                className={`group cursor-pointer rounded-xl border bg-white dark:bg-zinc-900 p-6 transition-all hover: dark:bg-zinc-900 ${selectedStaff?.id === staff.id
                                    ? "border-brand ring-1 ring-brand/30 dark:border-brand dark:ring-brand/50"
                                    : "border-black/[.15] dark:border-white/[.22] hover:border-black/[.15] dark:hover:border-white/[.3]"
                                    }`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-base">
                                            {getInitials(staff.name)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-foreground break-words">{staff.name}</h3>
                                            <p className="text-sm font-medium text-foreground/60 break-words">{staff.position}</p>
                                        </div>
                                    </div>
                                    <span className={`flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${getRoleColors(staff.role)}`}>
                                        {getRoleIcon(staff.role)}
                                        {staff.role}
                                    </span>
                                </div>

                                <div className="mt-6 flex flex-col gap-y-3 text-sm">
                                    <div className="flex items-center gap-2 text-foreground/70">
                                        <Mail className="h-4 w-4 shrink-0 opacity-50" />
                                        <span className="break-all">{staff.contact.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-foreground/70">
                                        <Phone className="h-4 w-4 shrink-0 opacity-50" />
                                        <span>{staff.contact.phone}</span>
                                    </div>
                                    <div className="flex items-start gap-2 text-foreground/70">
                                        <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
                                        <span className="break-words">{staff.schedule.days} • {staff.schedule.hours}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Pane: Staff Detail & Edit Drawer */}
            {selectedStaff && (
                <DetailDrawer
                    onClose={() => setSelectedStaff(null)}
                    title="Profile Configuration"
                    subtitle={selectedStaff.id}
                >
                    <div className="flex flex-col gap-8">

                        {/* Core Info */}
                        <div className="space-y-4">
                            <div>
                                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue={selectedStaff.name}
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Job Position</label>
                                <input
                                    type="text"
                                    defaultValue={selectedStaff.position}
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                />
                            </div>
                        </div>

                        <hr className="border-black/[.15] dark:border-white/[.22]" />

                        {/* SRS RBAC Configuration */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/50">
                                <Lock className="h-4 w-4" /> System Permission Level
                            </label>
                            <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-1 dark:border-white/[.22] dark:bg-zinc-900">
                                <select
                                    defaultValue={selectedStaff.role}
                                    className="h-10 w-full rounded-lg bg-white dark:bg-zinc-900 px-3 text-sm font-semibold text-foreground focus:outline-none"
                                >
                                    <option value="Administrator">Administrator (Full Access)</option>
                                    <option value="Clinician">Clinician (Medical / View-Only Admin)</option>
                                    <option value="Receptionist">Receptionist (Bookings & CRM Only)</option>
                                </select>
                            </div>
                            <p className="px-1 text-xs text-foreground/50 leading-relaxed">
                                Warning: Modifying this level instantly updates navigation and operational access across the entire platform.
                            </p>
                        </div>

                        <hr className="border-black/[.15] dark:border-white/[.22]" />

                        {/* Qualifications & Schedule (SRS Requirements) */}
                        <div className="space-y-4">
                            <div>
                                <label className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/50">
                                    <GraduationCap className="h-4 w-4" /> Qualifications
                                </label>
                                <textarea
                                    defaultValue={selectedStaff.qualifications}
                                    rows={2}
                                    className="w-full resize-none rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                />
                            </div>

                            <div>
                                <label className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/50">
                                    <CalendarClock className="h-4 w-4" /> Working Schedule
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <input
                                        type="text"
                                        defaultValue={selectedStaff.schedule.days}
                                        placeholder="e.g. Mon - Fri"
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                    />
                                    <input
                                        type="text"
                                        defaultValue={selectedStaff.schedule.hours}
                                        placeholder="e.g. 09:00 AM - 05:00 PM"
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                            </div>
                        </div>

                        <hr className="border-black/[.15] dark:border-white/[.22]" />

                        {/* Availability & Exceptions */}
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-foreground/50">Availability & Exceptions</label>
                            <div>
                                <label className="mb-1 block text-xs font-semibold text-foreground/70">Daily Breaks</label>
                                <input
                                    type="text"
                                    defaultValue={selectedStaff.breaks}
                                    placeholder="e.g. 12:00 PM - 01:00 PM"
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                />
                            </div>
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-foreground/70">Holidays</label>
                                <div className="space-y-3">
                                    {(!selectedStaff.holidays || selectedStaff.holidays.length === 0) ? (
                                        <p className="text-sm text-foreground/50">No dates currently.</p>
                                    ) : (
                                        <div className="flex flex-wrap gap-2">
                                            {selectedStaff.holidays.map((date, i) => (
                                                <div key={i} className="flex items-center gap-1.5 rounded-md bg-black/[.04] dark:bg-white/[.04] px-2.5 py-1 text-sm text-foreground">
                                                    <span>{date}</span>
                                                    <button type="button" onClick={() => handleRemoveHoliday(i)} className="text-foreground/50 hover:text-foreground">
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex gap-2">
                                        <input
                                            type="date"
                                            value={newHoliday}
                                            onChange={(e) => setNewHoliday(e.target.value)}
                                            className="h-8 flex-1 rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-2 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                        />
                                        <button type="button" onClick={handleAddHoliday} className="h-8 px-3 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90 flex items-center justify-center">
                                            <Plus className="h-4 w-4 mr-1" /> Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-foreground/70">Unavailable Dates</label>
                                <div className="space-y-3">
                                    {(!selectedStaff.unavailableDates || selectedStaff.unavailableDates.length === 0) ? (
                                        <p className="text-sm text-foreground/50">No dates currently.</p>
                                    ) : (
                                        <div className="flex flex-wrap gap-2">
                                            {selectedStaff.unavailableDates.map((date, i) => (
                                                <div key={i} className="flex items-center gap-1.5 rounded-md bg-black/[.04] dark:bg-white/[.04] px-2.5 py-1 text-sm text-foreground">
                                                    <span>{date}</span>
                                                    <button type="button" onClick={() => handleRemoveUnavailable(i)} className="text-foreground/50 hover:text-foreground">
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex gap-2">
                                        <input
                                            type="date"
                                            value={newUnavailable}
                                            onChange={(e) => setNewUnavailable(e.target.value)}
                                            className="h-8 flex-1 rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-2 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                        />
                                        <button type="button" onClick={handleAddUnavailable} className="h-8 px-3 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90 flex items-center justify-center">
                                            <Plus className="h-4 w-4 mr-1" /> Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <hr className="border-black/[.15] dark:border-white/[.22]" />

                        {/* Contact Info */}
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-foreground/50">Contact Details</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                                <input
                                    type="email"
                                    defaultValue={selectedStaff.contact.email}
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                />
                            </div>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
                                <input
                                    type="text"
                                    defaultValue={selectedStaff.contact.phone}
                                    className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-9 pr-3 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                />
                            </div>
                        </div>

                    </div>

                    {/* Action Footer */}
                    <div className="mt-auto flex items-center justify-between border-t border-black/[.15] dark:border-white/[.22] pt-6">
                        <Button variant="ghost" className="text-zinc- hover:text-zinc- hover:bg-zinc- dark:text-zinc- dark:hover:text-zinc- dark:hover:bg-zinc-/30">
                            Revoke Access
                        </Button>
                        <Button
                            variant="filled"
                            onClick={() => setSelectedStaff(null)}
                            className="text-zinc- hover:text-zinc- hover:bg-zinc- dark:text-zinc- dark:hover:text-zinc- dark:hover:bg-zinc-/30"
                        >
                            Save Profile
                        </Button>
                    </div>
                </DetailDrawer>
            )}
        </div>
    );
}
