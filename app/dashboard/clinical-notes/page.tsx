"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    Save,
    Lock,
    Stethoscope,
    AlertCircle,
    FileCheck2,
    Clock,
    ShieldBan,
    Activity,
    Plus
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Mock interface for the form state
interface ClinicalNoteForm {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
    internalNotes: string;
}

function ClinicalNotesContent() {
    const searchParams = useSearchParams();
    const aptId = searchParams.get("aptId") || "APT-101";

    // DEMONSTRATION ONLY: Mock Role
    const userRole: "super_admin" | "administrator" | "reception" | "clinician" = "clinician";

    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    const [allergiesList, setAllergiesList] = useState<string[]>(["Penicillin"]);
    const [newAllergyInput, setNewAllergyInput] = useState("");

    const [formData, setFormData] = useState<ClinicalNoteForm>({
        subjective: "",
        objective: "",
        assessment: "",
        plan: "",
        internalNotes: ""
    });

    // Mock Patient Context fetched via aptId
    const patientContext = {
        name: "Eleanor Vance",
        dob: "1992-04-15",
        id: "PAT-089",
        service: "4D/5D Baby Scan",
        time: "09:00 AM",
        allergies: ["Penicillin"]
    };

    // Security layer: Block operational staff
    if (userRole !== "clinician" && userRole !== "super_admin") {
        return (
            <div className="flex h-screen w-full flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-900">
                <ShieldBan className="mb-4 h-12 w-12 text-zinc-500" />
                <h1 className="text-2xl font-bold text-foreground">Clinical Clearance Required</h1>
                <p className="mt-2 text-foreground/60">
                    You do not have the required permissions to author or view clinical notes.
                </p>
            </div>
        );
    }

    // Simulate Auto-Save Feature
    useEffect(() => {
        const timer = setTimeout(() => {
            if (formData.objective.length > 0 || formData.subjective.length > 0) {
                setLastSaved(new Date());
            }
        }, 3000);

        return () => clearTimeout(timer);
    }, [formData]);

    const handleSignAndLock = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Simulate API Call
        setTimeout(() => {
            setIsSaving(false);
            alert("Chart locked and cryptographically signed.");
        }, 1500);
    };

    return (
        <div className="flex h-full w-full flex-col bg-white dark:bg-zinc-900 dark:bg-[#050505]">

            {/* Sticky Context Header - Prevents clinician from forgetting who they are charting for */}
            <div className="sticky top-0 z-40 border-b border-black/[.15] bg-white/80 px-8 py-4 backdrop-blur-md dark:border-white/[.22] dark:bg-zinc-900/80">
                <div className="mx-auto flex max-w-5xl items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link
                            href="/dashboard/schedule"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/[.15] bg-white dark:bg-zinc-900 transition-colors hover:bg-black/[.04] dark:border-white/[.22] dark:bg-zinc-900 dark:hover:bg-white/[.04]"
                        >
                            <ArrowLeft className="h-5 w-5 text-foreground/70" />
                        </Link>

                        <div className="flex flex-col">
                            <div className="flex items-center gap-3">
                                <h1 className="text-xl font-bold tracking-tight text-foreground">{patientContext.name}</h1>
                                <span className="rounded bg-brand/10 px-2.5 py-0.5 text-xs font-bold text-brand dark:bg-brand/20 dark:text-white">
                                    {patientContext.service}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-medium text-foreground/60 mt-0.5">
                                <span>DOB: {patientContext.dob}</span>
                                <span>•</span>
                                <span>ID: {patientContext.id}</span>
                                <span>•</span>
                                <span>Ref: {aptId}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {allergiesList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                {allergiesList.map((allergy, idx) => (
                                    <div key={idx} className="flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-700 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
                                        <AlertCircle className="h-3 w-3" />
                                        {allergy}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-xs font-medium text-foreground/50">
                            {lastSaved ? (
                                <>
                                    <Save className="h-3 w-3 text-green-500" />
                                    Draft saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </>
                            ) : (
                                <>
                                    <Clock className="h-3 w-3" />
                                    Not saved
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Clinical Form */}
            <div className="mx-auto w-full max-w-5xl flex-1 overflow-y-auto thin-scrollbar p-8 thin-scrollbar ">
                <form onSubmit={handleSignAndLock} className="flex flex-col gap-8">

                    {/* Section: Allergies */}
                    <div className="flex flex-col gap-6 rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-8 dark:border-white/[.22] dark:bg-zinc-900">
                        <div className="flex items-center gap-2 border-b border-black/[.04] pb-4 dark:border-white/[.04]">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                            <h2 className="text-lg font-semibold tracking-tight text-foreground">Patient Allergies</h2>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Add Allergy Medicine
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newAllergyInput}
                                        onChange={(e) => setNewAllergyInput(e.target.value)}
                                        placeholder="e.g. Penicillin, Latex, Nuts"
                                        className="w-full h-10 rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22]"
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        icon={Plus}
                                        className="h-10 px-3"
                                        onClick={() => {
                                            if (newAllergyInput.trim()) {
                                                setAllergiesList([...allergiesList, newAllergyInput.trim()]);
                                                setNewAllergyInput("");
                                            }
                                        }}
                                    >
                                        Add
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80 block">
                                    Active Allergies List
                                </label>
                                <div className="flex flex-wrap gap-2 p-3 min-h-[40px] rounded-md border border-dashed border-black/[.15] dark:border-white/[.22] bg-black/[.01] dark:bg-white/[.01]">
                                    {allergiesList.length === 0 ? (
                                        <span className="text-xs text-foreground/40 font-medium">No allergies reported.</span>
                                    ) : (
                                        allergiesList.map((allergy, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center gap-1.5 rounded-full bg-red-100 dark:bg-red-950/30 text-red-800 dark:text-red-400 px-2.5 py-1 text-xs font-semibold"
                                            >
                                                {allergy}
                                                <button
                                                    type="button"
                                                    onClick={() => setAllergiesList(allergiesList.filter((_, i) => i !== index))}
                                                    className="hover:text-red-900 dark:hover:text-red-200 transition-colors font-bold ml-0.5"
                                                >
                                                    ×
                                                </button>
                                            </span>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section: Clinical Observations (SOAP Format) */}
                    <div className="flex flex-col gap-6 rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-8 dark:border-white/[.22] dark:bg-zinc-900">
                        <div className="flex items-center gap-2 border-b border-black/[.04] pb-4 dark:border-white/[.04]">
                            <Stethoscope className="h-5 w-5 text-brand" />
                            <h2 className="text-lg font-semibold tracking-tight text-foreground">Consultation Notes</h2>
                        </div>

                        <div className="grid gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Subjective (Patient's reported symptoms/history)
                                </label>
                                <textarea
                                    value={formData.subjective}
                                    onChange={(e) => setFormData({ ...formData, subjective: e.target.value })}
                                    placeholder="Patient reports feeling..."
                                    className="w-full resize-y rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22] min-h-[100px]"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Objective (Clinical findings, scan measurements)
                                </label>
                                <div className="relative">
                                    <textarea
                                        value={formData.objective}
                                        onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                                        placeholder="Gestational sac measures... Heart rate at..."
                                        className="w-full resize-y rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22] min-h-[150px]"
                                    />
                                    {/* Quick-insert tools for Sonographers */}
                                    <div className="absolute bottom-3 right-3 flex gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="xs"
                                            onClick={() => setFormData({ ...formData, objective: formData.objective + "CRL: mm " })}
                                        >
                                            + Insert CRL
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="xs"
                                            onClick={() => setFormData({ ...formData, objective: formData.objective + "FHR: bpm " })}
                                        >
                                            + Insert FHR
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Assessment & Diagnosis
                                </label>
                                <textarea
                                    value={formData.assessment}
                                    onChange={(e) => setFormData({ ...formData, assessment: e.target.value })}
                                    placeholder="Primary diagnosis..."
                                    className="w-full resize-y rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22] min-h-[100px]"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Plan (Treatment, prescriptions, follow-up)
                                </label>
                                <textarea
                                    value={formData.plan}
                                    onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                                    placeholder="Prescribed..."
                                    className="w-full resize-y rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 p-4 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-white/[.22] min-h-[100px]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section: Internal Communications */}
                    <div className="flex flex-col gap-6 rounded-xl border border-amber-200 bg-amber-50 p-8 dark:border-amber-900/30 dark:bg-amber-950/10">
                        <div className="flex items-center gap-2 border-b border-amber-200 pb-4 dark:border-amber-900/50">
                            <Activity className="h-5 w-5 text-amber-600 dark:text-amber-500" />
                            <h2 className="text-lg font-semibold tracking-tight text-amber-900 dark:text-amber-400">Internal Staff Instructions</h2>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-amber-800/80 dark:text-amber-500/80">
                                Notes for reception or other practitioners (Not visible to patient)
                            </label>
                            <textarea
                                value={formData.internalNotes}
                                onChange={(e) => setFormData({ ...formData, internalNotes: e.target.value })}
                                placeholder="Needs follow-up booking in 2 weeks. Ensure bloodwork forms are printed."
                                className="w-full resize-y rounded-md border border-amber-200 bg-white/50 p-4 text-sm text-amber-900 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 dark:border-amber-900/50 dark:bg-zinc-900/50 dark:text-amber-100 min-h-[80px]"
                            />
                        </div>
                    </div>

                    {/* Submission / Lock Block */}
                    <div className="flex items-center justify-between rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 dark:bg-brand/20">
                                <FileCheck2 className="h-6 w-6 text-brand dark:text-white" />
                            </div>
                            <div>
                                <p className="font-semibold text-foreground">Finalize Chart</p>
                                <p className="text-sm text-foreground/60">By locking this note, it becomes a permanent medical record.</p>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="filled"
                            loading={isSaving}
                            icon={Lock}
                            className="px-8 py-3 text-sm font-bold"
                        >
                            Sign & Lock Record
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
}

// Next.js requires components utilizing useSearchParams to be wrapped in a Suspense boundary
export default function ClinicalNotes() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center text-foreground/50">Loading chart...</div>}>
            <ClinicalNotesContent />
        </Suspense>
    );
}
