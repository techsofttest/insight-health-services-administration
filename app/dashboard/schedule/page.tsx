"use client";

import { useState } from "react";
import {
    Clock,
    User,
    FileText,
    CheckCircle2,
    MoreVertical,
    Stethoscope,
    ShieldAlert,
    Calendar as CalendarIcon
} from "lucide-react";
import Link from "next/link";

// SRS Status Types
type AppointmentStatus = "Pending" | "Confirmed" | "Checked-In" | "Completed" | "Cancelled" | "No Show";

interface ClinicalAppointment {
    id: string;
    patientId: string;
    patientName: string;
    service: string;
    time: string;
    duration: number;
    status: AppointmentStatus;
    notes: boolean;
}

export default function ClinicianSchedule() {
    // DEMONSTRATION ONLY: Mock role and state
    const userRole: "super_admin" | "administrator" | "reception" | "clinician" = "clinician";

    // Hardcoded date for demo purposes
    const today = new Date("2026-07-08");

    // Security layer: Block non-clinical staff (though admins have their own calendar, they shouldn't use this specific route)


    // Mock Data: Pre-filtered for the logged-in clinician's daily queue
    const [appointments, setAppointments] = useState<ClinicalAppointment[]>([
        { id: "APT-101", patientId: "PAT-089", patientName: "Eleanor Vance", service: "4D/5D Baby Scan", time: "09:00 AM", duration: 60, status: "Completed", notes: true },
        { id: "APT-102", patientId: "PAT-102", patientName: "James Holden", service: "Well Woman Scan", time: "10:30 AM", duration: 45, status: "Checked-In", notes: false },
        { id: "APT-103", patientId: "PAT-045", patientName: "Naomi Nagata", service: "Growth Scan", time: "11:30 AM", duration: 45, status: "Confirmed", notes: false },
        { id: "APT-104", patientId: "PAT-211", patientName: "Camina Drummer", service: "Early Pregnancy Scan", time: "02:00 PM", duration: 30, status: "Pending", notes: false },
    ]);

    // Handle local state update for demo purposes
    const updateStatus = (id: string, newStatus: AppointmentStatus) => {
        setAppointments(appointments.map(apt =>
            apt.id === id ? { ...apt, status: newStatus } : apt
        ));
    };

    const getStatusColors = (status: AppointmentStatus) => {
        switch (status) {
            case "Confirmed": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "Pending": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
            case "Checked-In": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
            case "Completed": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
            case "Cancelled": return "bg-zinc- text-zinc- dark:bg-zinc-/30 dark:text-zinc-";
            case "No Show": return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400";
            default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
        }
    };

    if (userRole !== "clinician" && userRole !== "super_admin") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <ShieldAlert className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">Clinical Access Required</h1>
                <p className="mt-2 text-foreground/60">
                    This module is restricted to medical and clinical personnel.
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-8">

            {/* Header & Metrics */}
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-foreground">My Schedule</h1>
                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-foreground/60">
                        <CalendarIcon className="h-4 w-4 text-brand" />
                        {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                </div>

                {/* Clinical Summary Cards */}
                <div className="flex gap-4">
                    <div className="flex flex-col rounded-lg border border-black/[.15] bg-white dark:bg-zinc-900 px-4 py-3 dark:border-white/[.22] dark:bg-zinc-900">
                        <span className="text-xs font-medium uppercase text-foreground/50">Total Patients</span>
                        <span className="text-xl font-bold text-foreground">{appointments.length}</span>
                    </div>
                    <div className="flex flex-col rounded-lg border border-black/[.15] bg-white dark:bg-zinc-900 px-4 py-3 dark:border-white/[.22] dark:bg-zinc-900">
                        <span className="text-xs font-medium uppercase text-foreground/50">Completed</span>
                        <span className="text-xl font-bold text-green-600">
                            {appointments.filter(a => a.status === "Completed").length}
                        </span>
                    </div>
                </div>
            </div>

            {/* Clinical Timeline Feed */}
            <div className="flex flex-col gap-4">
                {appointments.map((apt) => (
                    <div
                        key={apt.id}
                        className={`group relative flex flex-col gap-4 rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 transition-all hover: dark:border-white/[.22] dark:bg-zinc-900 md:flex-row md:items-center md:justify-between ${apt.status === "Checked-In" ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40 ring-2 ring-blue-500/20" : ""
                            }`}
                    >
                        {/* Timeline Indicator Line (Mobile Hidden) */}
                        <div className="absolute bottom-0 left-8 top-0 hidden w-px bg-black/[.04] dark:bg-white/[.04] md:block -z-10" />

                        {/* Left: Time & Patient Info */}
                        <div className="flex items-start gap-6 md:items-center">
                            <div className="flex flex-col items-start md:items-end md:w-24">
                                <span className="text-lg font-bold text-foreground">{apt.time.split(" ")[0]}</span>
                                <span className="text-xs font-medium text-foreground/50">{apt.time.split(" ")[1]}</span>
                                <span className="mt-1 flex items-center gap-1 text-xs font-medium text-foreground/40">
                                    <Clock className="h-3 w-3" /> {apt.duration}m
                                </span>
                            </div>

                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{apt.patientName}</h3>
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusColors(apt.status)}`}>
                                        {apt.status}
                                    </span>
                                </div>
                                <span className="text-sm font-medium text-foreground/70">{apt.service}</span>
                                <span className="text-xs text-foreground/40">ID: {apt.patientId} • Ref: {apt.id}</span>
                            </div>
                        </div>

                        {/* Right: Clinical Actions */}
                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-black/[.15] pt-4 dark:border-white/[.22] md:mt-0 md:border-0 md:pt-0">

                            {/* Status Updater Dropdown (Native) */}
                            <div className="relative">
                                <select
                                    value={apt.status}
                                    onChange={(e) => updateStatus(apt.id, e.target.value as AppointmentStatus)}
                                    className="h-10 cursor-pointer appearance-none rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 pl-3 pr-8 text-sm font-medium text-foreground transition-colors hover:bg-black/[.04] focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22] dark:bg-zinc-900 dark:hover:bg-[#222]"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Checked-In">Checked-In</option>
                                    <option value="Completed">Completed</option>
                                    <option value="No Show">No Show</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-foreground/50">
                                    <MoreVertical className="h-4 w-4" />
                                </div>
                            </div>

                            {/* Direct Link to Patient Database CRM */}
                            <Link
                                href={`/dashboard/patients/clinical?id=${apt.patientId}`}
                                className="flex h-10 items-center justify-center gap-2 rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-4 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.22] dark:hover:bg-[#1a1a1a]"
                            >
                                <User className="h-4 w-4" />
                                Chart
                            </Link>

                            {/* Direct Link to Add Clinical Notes */}
                            <Link
                                href={`/dashboard/clinical-notes?aptId=${apt.id}`}
                                className={`flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-all ${apt.notes
                                    ? "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950/30 dark:text-green-400"
                                    : "bg-brand text-white hover:bg-brand/90 hover:"
                                    }`}
                            >
                                {apt.notes ? <CheckCircle2 className="h-4 w-4" /> : <Stethoscope className="h-4 w-4" />}
                                {apt.notes ? "Notes Saved" : "Start Session"}
                            </Link>

                        </div>
                    </div>
                ))}

                {appointments.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-black/[.15] py-16 dark:border-white/[.22]">
                        <CheckCircle2 className="mb-4 h-8 w-8 text-foreground/30" />
                        <p className="text-sm font-medium text-foreground/60">No appointments remaining for today.</p>
                    </div>
                )}
            </div>

        </div>
    );
}
