"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Calendar as CalendarIcon,
    FileText,
    Clock,
    ChevronRight,
    Download,
    FileCheck2,
    Stethoscope,
    ChevronLeft,
    Check,
    AlertCircle,
    User
} from "lucide-react";
import { Patient, AppointmentRecord, mockPatientsData, getAptFinancials, getClinicalNotes } from "../data";

export default function PatientDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;

    const [patients, setPatients] = useState<Patient[]>([]);
    const [patient, setPatient] = useState<Patient | null>(null);
    const [activeTab, setActiveTab] = useState<"profile" | "upcoming" | "past" | "records">("profile");
    const [filterDate, setFilterDate] = useState<string>("");
    const [showNotesDetail, setShowNotesDetail] = useState(false);

    const getStatusBadge = (status: string) => {
        const display = status === "Completed" ? "Attended" : status === "No Show" ? "Missed" : status;
        let colors = "bg-black/[.05] dark:bg-white/[.05] text-foreground/90";
        if (status === "Completed") {
            colors = "bg-green-500/15 text-green-700 dark:text-green-500";
        } else if (status === "Pending") {
            colors = "bg-blue-500/15 text-blue-700 dark:text-blue-500";
        } else if (status === "Cancelled") {
            colors = "bg-red-500/15 text-red-700 dark:text-red-500";
        } else if (status === "No Show") {
            colors = "bg-amber-500/15 text-amber-700 dark:text-amber-500";
        }
        return (
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full self-start sm:self-auto ${colors}`}>
                {display}
            </span>
        );
    };

    // Edit states
    const [editName, setEditName] = useState("");
    const [editDob, setEditDob] = useState("");
    const [editGender, setEditGender] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editPhone, setEditPhone] = useState("");
    const [editAddress, setEditAddress] = useState("");

    // Load data from localStorage on mount
    useEffect(() => {
        const storedPatients = localStorage.getItem("patients_v3");
        let list: Patient[] = [];
        if (storedPatients) {
            try {
                list = JSON.parse(storedPatients);
            } catch (e) {
                list = mockPatientsData;
            }
        } else {
            list = mockPatientsData;
            localStorage.setItem("patients_v3", JSON.stringify(mockPatientsData));
        }
        setPatients(list);

        // Find match
        const match = list.find(p => p.id === id);
        if (match) {
            setPatient(match);
            setEditName(match.name);
            setEditDob(match.dob);
            setEditGender(match.gender);
            setEditEmail(match.email);
            setEditPhone(match.phone);
            setEditAddress(match.address);
        }
    }, [id]);

    // Reset notes detail state when tab swaps
    useEffect(() => {
        setShowNotesDetail(false);
    }, [activeTab]);

    const handleUpdatePatient = () => {
        if (!patient) return;
        const updatedList = patients.map(p => {
            if (p.id === patient.id) {
                const updated = {
                    ...p,
                    name: editName,
                    dob: editDob,
                    gender: editGender,
                    email: editEmail,
                    phone: editPhone,
                    address: editAddress
                };
                setPatient(updated);
                return updated;
            }
            return p;
        });
        setPatients(updatedList);
        localStorage.setItem("patients_v3", JSON.stringify(updatedList));
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .substring(0, 2);
    };

    if (!patient) {
        return (
            <div className="flex h-full w-full items-center justify-center p-8">
                <p className="text-foreground/60">Loading patient details...</p>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full flex-col bg-slate-50 dark:bg-black p-8">
            {/* Back Button */}
            <div className="mb-4">
                <button
                    onClick={() => router.push("/dashboard/patients")}
                    className="flex items-center gap-1 text-sm font-bold text-foreground/70 hover:text-foreground transition-colors"
                >
                    <ChevronLeft className="h-4 w-4" /> Back
                </button>
            </div>

            {/* Header / Breadcrumb */}
            <div className="flex items-center gap-4 border-b border-black/[.15] dark:border-white/[.22] pb-6 mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-xl">
                    {getInitials(patient.name)}
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">{patient.name}</h1>
                    <div className="flex items-center gap-2 mt-1 text-sm text-foreground/80 font-medium">
                        <span>ID: {patient.id}</span>
                        <span>•</span>
                        <span>{patient.gender}</span>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="mx-auto w-full max-w-4xl bg-white dark:bg-zinc-900 border border-black/[.15] dark:border-white/[.22] rounded-2xl p-8 shadow-sm">
                {/* Tabs */}
                <div className="flex text-sm font-bold border-b border-black/[.15] dark:border-white/[.22] mb-6">
                    <button
                        onClick={() => setActiveTab("profile")}
                        className={`mr-6 border-b-2 pb-3 transition-colors ${activeTab === "profile" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/70 hover:text-foreground/90"}`}
                    >
                        Profile Details
                    </button>
                    <button
                        onClick={() => setActiveTab("upcoming")}
                        className={`mr-6 border-b-2 pb-3 transition-colors ${activeTab === "upcoming" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/70 hover:text-foreground/90"}`}
                    >
                        Upcoming
                    </button>
                    <button
                        onClick={() => setActiveTab("past")}
                        className={`mr-6 border-b-2 pb-3 transition-colors ${activeTab === "past" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/70 hover:text-foreground/90"}`}
                    >
                        Past Records
                    </button>
                    <button
                        onClick={() => setActiveTab("records")}
                        className={`border-b-2 pb-3 transition-colors ${activeTab === "records" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/70 hover:text-foreground/90"}`}
                    >
                        Medical Records
                    </button>
                </div>

                {/* PROFILE TAB */}
                {activeTab === "profile" && (
                    <div className="flex flex-col gap-6 animate-in fade-in">
                        <div className="space-y-6 rounded-xl border border-black/[.15] dark:border-white/[.22] p-6 bg-black/[.01] dark:bg-white/[.01]">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/70">Edit Patient Details</h3>

                            <div className="flex flex-col gap-5">
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Full Name</label>
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Date of Birth</label>
                                    <input
                                        type="date"
                                        value={editDob}
                                        onChange={(e) => setEditDob(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Gender</label>
                                    <select
                                        value={editGender}
                                        onChange={(e) => setEditGender(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    >
                                        <option value="Female">Female</option>
                                        <option value="Male">Male</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Email Address</label>
                                    <input
                                        type="email"
                                        value={editEmail}
                                        onChange={(e) => setEditEmail(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Mobile Number</label>
                                    <input
                                        type="text"
                                        value={editPhone}
                                        onChange={(e) => setEditPhone(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-bold text-foreground">Address</label>
                                    <input
                                        type="text"
                                        value={editAddress}
                                        onChange={(e) => setEditAddress(e.target.value)}
                                        className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-blue-600 focus:outline-none dark:border-white/[.22]"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 flex justify-end">
                                <Button variant="filled" onClick={handleUpdatePatient}>
                                    Save Changes
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* UPCOMING TAB */}
                {activeTab === "upcoming" && (
                    <div className="flex flex-col gap-8 animate-in fade-in">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                            <h2 className="text-lg font-bold text-foreground">Upcoming Appointments</h2>
                            <div className="flex items-center gap-2 self-end sm:self-auto">
                                <label className="text-sm font-bold text-foreground">Filter by Date:</label>
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    className="rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                />
                                {filterDate && (
                                    <button
                                        onClick={() => setFilterDate("")}
                                        className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            {patient.history.future.filter(apt => !filterDate || apt.date === filterDate).length === 0 ? (
                                <p className="text-sm text-foreground/60 font-medium">No upcoming appointments{filterDate && ' on this date'}.</p>
                            ) : (
                                patient.history.future
                                    .filter(apt => !filterDate || apt.date === filterDate)
                                    .map(apt => {
                                        const financials = getAptFinancials(apt);
                                        return (
                                            <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border border-black/[.15] dark:border-white/[.22] p-4 gap-4 sm:gap-0">
                                                <div>
                                                    <p className="text-sm font-bold text-foreground">{apt.services.join(", ")}</p>
                                                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                                                        <span className="flex items-center gap-1 text-xs text-foreground/80 font-medium"><CalendarIcon className="h-3.5 w-3.5" /> {apt.date}</span>
                                                        {apt.time && <span className="flex items-center gap-1 text-xs text-foreground/80 font-medium"><Clock className="h-3.5 w-3.5" /> {apt.time}</span>}
                                                        <span className="flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-500"><Check className="h-3.5 w-3.5" /> Paid: £{financials.paid}</span>
                                                        {financials.pending > 0 && (
                                                            <span className="flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-500"><AlertCircle className="h-3.5 w-3.5" /> Pending: £{financials.pending}</span>
                                                        )}
                                                    </div>
                                                </div>
                                                {getStatusBadge(apt.status)}
                                            </div>
                                        );
                                    })
                            )}
                        </div>
                    </div>
                )}

                {/* PAST RECORDS TAB */}
                {activeTab === "past" && (
                    <div className="flex flex-col gap-8 animate-in fade-in">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                            <h2 className="text-lg font-bold text-foreground">Past Records</h2>
                            <div className="flex items-center gap-2 self-end sm:self-auto">
                                <label className="text-sm font-bold text-foreground">Filter by Date:</label>
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    className="rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 py-1.5 text-sm text-foreground focus:border-brand focus:outline-none dark:border-white/[.22]"
                                />
                                {filterDate && (
                                    <button
                                        onClick={() => setFilterDate("")}
                                        className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3 max-h-96 overflow-y-auto thin-scrollbar pr-2">
                            {patient.history.past.filter(apt => !filterDate || apt.date === filterDate).length === 0 ? (
                                <p className="text-sm text-foreground/60 font-medium">No past records{filterDate && ' on this date'}.</p>
                            ) : (
                                patient.history.past
                                    .filter(apt => !filterDate || apt.date === filterDate)
                                    .map(apt => {
                                        const financials = getAptFinancials(apt);
                                        return (
                                            <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border border-black/[.15] dark:border-white/[.22] p-4 gap-4 sm:gap-0 bg-black/[.01] dark:bg-white/[.01]">
                                                <div>
                                                    <p className="text-sm font-bold text-foreground">{apt.services.join(", ")}</p>
                                                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                                                        <span className="flex items-center gap-1 text-xs text-foreground/80 font-medium"><CalendarIcon className="h-3.5 w-3.5" /> {apt.date}</span>
                                                        {apt.time && <span className="flex items-center gap-1 text-xs text-foreground/80 font-medium"><Clock className="h-3.5 w-3.5" /> {apt.time}</span>}
                                                        <span className="flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-500"><Check className="h-3.5 w-3.5" /> Paid: £{financials.paid}</span>
                                                        {financials.pending > 0 && (
                                                            <span className="flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-500"><AlertCircle className="h-3.5 w-3.5" /> Pending: £{financials.pending}</span>
                                                        )}
                                                    </div>
                                                </div>
                                                {getStatusBadge(apt.status)}
                                            </div>
                                        );
                                    })
                            )}
                        </div>
                    </div>
                )}

                {/* MEDICAL RECORDS TAB */}
                {activeTab === "records" && (
                    <div className="flex flex-col gap-4 animate-in fade-in">
                        {showNotesDetail ? (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <button
                                        onClick={() => setShowNotesDetail(false)}
                                        className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[.15] bg-white text-foreground hover:bg-black/[.04] dark:border-white/[.22] dark:bg-zinc-900 dark:hover:bg-white/[.04] transition-colors"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/70">Clinical Notes History</h3>
                                </div>

                                <div className="space-y-4 max-h-[400px] overflow-y-auto thin-scrollbar pr-1">
                                    {getClinicalNotes(patient).length === 0 ? (
                                        <p className="text-sm text-foreground/60 font-medium">No clinical notes recorded.</p>
                                    ) : (
                                        getClinicalNotes(patient).map(note => (
                                            <div key={note.id} className="rounded-xl border border-black/[.15] dark:border-white/[.22] p-4 bg-black/[.01] dark:bg-white/[.01] space-y-2">
                                                <div className="flex justify-between items-center text-xs">
                                                    <span className="font-bold text-foreground">{note.author}</span>
                                                    <span className="text-foreground/70 flex items-center gap-1 font-medium"><CalendarIcon className="h-3.5 w-3.5" /> {note.date}</span>
                                                </div>
                                                <p className="text-sm text-foreground leading-relaxed">{note.note}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center justify-between rounded-xl border border-black/[.15] dark:border-white/[.22] p-4 transition-colors hover:bg-black/[.02] dark:hover:bg-white/[.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[.15] dark:border-white/[.22]">
                                            <FileCheck2 className="h-5 w-5 text-foreground/70" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Forms & Consents</p>
                                            <p className="text-sm text-foreground/70 font-medium">{patient.vault.consents + patient.vault.questionnaires} Documents stored</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-foreground/30" />
                                </div>

                                <div
                                    onClick={() => setShowNotesDetail(true)}
                                    className="flex cursor-pointer items-center justify-between rounded-xl border border-black/[.15] dark:border-white/[.22] p-4 transition-colors hover:bg-black/[.02] dark:hover:bg-white/[.02]"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[.15] dark:border-white/[.22]">
                                            <Stethoscope className="h-5 w-5 text-foreground/70" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Clinical Notes</p>
                                            <p className="text-sm text-foreground/70 font-medium">{patient.vault.notes} Entries</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4 text-foreground/30" />
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-black/[.15] dark:border-white/[.22] p-4 transition-colors hover:bg-black/[.02] dark:hover:bg-white/[.02]">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[.15] dark:border-white/[.22]">
                                            <FileText className="h-5 w-5 text-foreground/70" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-foreground">Scans & External Uploads</p>
                                            <p className="text-sm text-foreground/70 font-medium">Manage physical uploads</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="xs" icon={Download} className="text-foreground/60" />
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
