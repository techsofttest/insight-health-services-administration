"use client";

import { useState, useEffect } from "react";
import {
    ArrowLeft,
    Activity,
    AlertTriangle,
    Stethoscope,
    FileText,
    FileCheck2,
    Download,
    Plus,
    Clock,
    ShieldBan,
    FileDigit
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type RoleType = "super_admin" | "administrator" | "reception" | "clinician";

// Mock Clinical Interfaces based on SRS Module 6
interface ClinicalNote {
    id: string;
    date: string;
    author: string;
    service: string;
    content: string;
}

interface MedicalDocument {
    id: string;
    title: string;
    type: "Scan" | "Lab Result" | "Consent" | "Questionnaire";
    date: string;
    status: "Completed" | "Signed" | "Pending Review";
}

export default function ClinicalChart() {
    // DEMONSTRATION ONLY: Mock role loadable from localStorage/Context
    const [userRole, setUserRole] = useState<RoleType>("clinician");

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as RoleType | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);

    // Security layer: Block operational staff from viewing detailed medical charts


    // Mock Active Patient Data (In production, fetched via URL param ?id=PAT-089)
    const patient = {
        id: "PAT-089",
        name: "Eleanor Vance",
        dob: "1992-04-15 (34y)",
        bloodType: "O+",
        allergies: ["Penicillin", "Latex"],
        lastVisit: "2026-06-12",
    };

    const clinicalNotes: ClinicalNote[] = [
        { id: "NOTE-1", date: "2026-06-12", author: "Dr. Sarah Jenkins", service: "Early Pregnancy Scan", content: "Patient presents at 8 weeks. Gestational sac and yolk sac visible. Crown-rump length measures within normal limits. Fetal heart rate detected at 145 BPM. No subchorionic bleeding observed. Advised standard prenatal vitamins." },
        { id: "NOTE-2", date: "2026-05-01", author: "Dr. Marcus Thorne", service: "General Blood Tests", content: "Routine panel drawn. Iron levels slightly low (Ferritin 22 ng/mL). Prescribed oral iron supplementation. All other metabolic markers normal." }
    ];

    const vaultDocuments: MedicalDocument[] = [
        { id: "DOC-881", title: "First Trimester Screening", type: "Scan", date: "2026-06-12", status: "Completed" },
        { id: "DOC-882", title: "Complete Blood Count (CBC)", type: "Lab Result", date: "2026-05-01", status: "Completed" },
        { id: "DOC-883", title: "Standard Ultrasound Consent", type: "Consent", date: "2026-06-12", status: "Signed" },
        { id: "DOC-884", title: "Maternal Health Intake", type: "Questionnaire", date: "2026-04-20", status: "Completed" }
    ];

    const [activeTab, setActiveTab] = useState<"notes" | "vault">("notes");

    if (userRole === "reception") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <ShieldBan className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">HIPAA / Data Privacy Lock</h1>
                <p className="mt-2 text-foreground/60">
                    Reception staff do not have clearance to view detailed clinical charts.
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">

            {/* Top Navigation */}
            <div className="flex items-center gap-4">
                <Link
                    href="/dashboard/schedule"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[.15] bg-white dark:bg-zinc-900 transition-colors hover:bg-black/[.04] dark:border-white/[.22] dark:bg-zinc-900 dark:hover:bg-white/[.04]"
                >
                    <ArrowLeft className="h-5 w-5 text-foreground/70" />
                </Link>
                <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand">Return to Schedule</span>
                    <span className="text-sm font-medium text-foreground/60">Active Chart: {patient.id}</span>
                </div>
            </div>

            {/* Vitals & Bio Header (Read-Only for Clinicians per SRS) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                <div className="col-span-1 flex flex-col justify-between rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900 md:col-span-3">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-5">
                            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand/10 text-2xl font-bold text-brand dark:bg-brand/20 dark:text-white">
                                {patient.name.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-3xl font-bold tracking-tight text-foreground">{patient.name}</h1>
                                <p className="font-medium text-foreground/60">DOB: {patient.dob}</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-1">
                            <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground/70">
                                <Activity className="h-4 w-4 text-brand" /> Blood Type: <span className="text-foreground">{patient.bloodType}</span>
                            </span>
                            <span className="text-xs text-foreground/50">Last Visit: {patient.lastVisit}</span>
                        </div>
                    </div>
                </div>

                {/* Clinical Alerts Block */}
                <div className="col-span-1 flex flex-col justify-center rounded-xl border border-zinc- bg-zinc- p-6 dark:border-zinc-/30 dark:bg-zinc-/20">
                    <div className="mb-2 flex items-center gap-2 text-zinc- dark:text-zinc-">
                        <AlertTriangle className="h-5 w-5" />
                        <span className="font-bold uppercase tracking-wide">Allergies</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {patient.allergies.map(allergy => (
                            <span key={allergy} className="rounded-md bg-zinc- px-2.5 py-1 text-sm font-bold text-zinc- dark:bg-zinc-/50 dark:text-zinc-">
                                {allergy}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Clinical Workspace */}
            <div className="mt-4 flex flex-col rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 dark:border-white/[.22] dark:bg-zinc-900">

                {/* Workspace Tabs */}
                <div className="flex border-b border-black/[.15] px-6 pt-4 dark:border-white/[.22]">
                    <button
                        onClick={() => setActiveTab("notes")}
                        className={`flex items-center gap-2 border-b-2 px-4 pb-3 text-sm font-semibold transition-colors ${activeTab === "notes" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/50 hover:text-foreground"}`}
                    >
                        <Stethoscope className="h-4 w-4" />
                        Clinical Notes
                    </button>
                    <button
                        onClick={() => setActiveTab("vault")}
                        className={`flex items-center gap-2 border-b-2 px-4 pb-3 text-sm font-semibold transition-colors ${activeTab === "vault" ? "border-brand text-brand dark:text-white" : "border-transparent text-foreground/50 hover:text-foreground"}`}
                    >
                        <FileDigit className="h-4 w-4" />
                        Medical Vault & Documents
                    </button>
                </div>

                {/* Workspace Content */}
                <div className="p-6">

                    {/* TAB: CLINICAL NOTES */}
                    {activeTab === "notes" && (
                        <div className="flex flex-col gap-6 animate-in fade-in">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-foreground">Treatment History</h2>
                                <Link
                                    href={`/dashboard/clinical-notes?aptId=NEW&patientId=${patient.id}`}
                                    className="flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand/90 hover:"
                                >
                                    <Plus className="h-4 w-4" /> Add Clinical Note
                                </Link>
                            </div>

                            <div className="relative border-l-2 border-black/[.15] pl-6 dark:border-white/[.22]">
                                {clinicalNotes.map((note) => (
                                    <div key={note.id} className="mb-8 flex flex-col gap-2 last:mb-0">
                                        <div className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-white bg-brand dark:border-black" />

                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-bold text-foreground">{note.date}</span>
                                            <span className="rounded bg-black/[.04] px-2 py-0.5 text-xs font-semibold text-foreground/70 dark:bg-white/[.04]">
                                                {note.service}
                                            </span>
                                        </div>

                                        <div className="rounded-lg border border-black/[.15] bg-white dark:bg-zinc-900 p-4 dark:border-white/[.22] dark:bg-zinc-900">
                                            <p className="text-sm leading-relaxed text-foreground/90">{note.content}</p>
                                            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-foreground/50">
                                                <Stethoscope className="h-3 w-3" /> Signed by {note.author}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* TAB: MEDICAL VAULT */}
                    {activeTab === "vault" && (
                        <div className="flex flex-col gap-6 animate-in fade-in">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-foreground">Scans, Labs & Consents</h2>
                                <div className="flex gap-2">
                                    <Button variant="outline">
                                        Upload Scan
                                    </Button>
                                    <Button variant="outline">
                                        Request Form
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {vaultDocuments.map((doc) => (
                                    <div key={doc.id} className="flex items-center justify-between rounded-lg border border-black/[.15] p-4 transition-colors hover:bg-black/[.02] dark:border-white/[.22] dark:hover:bg-white/[.02]">
                                        <div className="flex items-center gap-4">
                                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${doc.type === "Scan" ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" :
                                                    doc.type === "Lab Result" ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" :
                                                        "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                                                }`}>
                                                {doc.type === "Scan" ? <Activity className="h-5 w-5" /> :
                                                    doc.type === "Lab Result" ? <FileText className="h-5 w-5" /> :
                                                        <FileCheck2 className="h-5 w-5" />}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-foreground">{doc.title}</span>
                                                <div className="flex items-center gap-2 text-xs text-foreground/60">
                                                    <span>{doc.date}</span>
                                                    <span>•</span>
                                                    <span>{doc.type}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <Button variant="ghost" size="xs" icon={Download} className="rounded-full text-foreground/40 hover:text-foreground" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>

        </div>
    );
}
