"use client";

import { useState, useEffect } from "react";
import {
    Clock,
    Calendar,
    ShieldAlert,
    PoundSterling,
    Ban,
    Save,
    AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminSettings() {
    // DEMONSTRATION ONLY: Mock role loadable from localStorage/Context
    const [userRole, setUserRole] = useState<"super_admin" | "administrator" | "reception" | "clinician">("reception");

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as "super_admin" | "administrator" | "reception" | "clinician" | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);

    // Security layer: Block clinical staff from global CRM (They use /patients/clinical)
    if (userRole === "clinician") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <ShieldAlert className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">Access Restricted</h1>
                <p className="mt-2 text-foreground/60">
                    Clinical staff must access patient charts directly through their scheduled queue.
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-4xl p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">Clinic Settings</h1>
                <p className="mt-1 text-sm text-foreground/60">Configure global clinic operations, booking rules, and financial policies.</p>
            </div>

            <div className="grid gap-8">

                {/* Section: Clinic Operations */}
                <section className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <div className="mb-6 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-brand" />
                        <h2 className="text-lg font-semibold text-foreground">Clinic Operations</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Opening Hours</label>
                            <div className="flex gap-2">
                                <input type="time" defaultValue="09:00" className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]" />
                                <span className="flex items-center text-foreground/50">to</span>
                                <input type="time" defaultValue="17:00" className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]" />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Public Holidays</label>
                            <input type="text" placeholder="e.g. 25 Dec, 01 Jan" className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]" />
                        </div>
                    </div>
                </section>

                {/* Section: Appointment Rules */}
                <section className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <div className="mb-6 flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-brand" />
                        <h2 className="text-lg font-semibold text-foreground">Appointment Rules</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Advance Booking Limit</label>
                            <input type="number" defaultValue={30} className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]" />
                            <p className="mt-1 text-[10px] text-foreground/50">Days in advance</p>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Same-Day Booking</label>
                            <select className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]">
                                <option>Allowed (Up to 2 hrs before)</option>
                                <option>Disabled</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Cancellation Deadline</label>
                            <input type="number" defaultValue={24} className="h-10 w-full rounded-md border border-black/[.15] bg-white dark:bg-zinc-900 px-3 text-sm focus:border-brand focus:outline-none dark:border-white/[.22]" />
                            <p className="mt-1 text-[10px] text-foreground/50">Hours before appointment</p>
                        </div>
                    </div>
                </section>

                {/* Section: Payment Settings */}
                <section className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <div className="mb-6 flex items-center gap-2">
                        <PoundSterling className="h-5 w-5 text-brand" />
                        <h2 className="text-lg font-semibold text-foreground">Payment Policies</h2>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground/50">Deposit Policy</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm">
                                    <input type="radio" name="deposit" defaultChecked className="accent-brand" /> Full Payment Required
                                </label>
                                <label className="flex items-center gap-2 text-sm">
                                    <input type="radio" name="deposit" className="accent-brand" /> Deposit Only
                                </label>
                            </div>
                        </div>

                        <div className="rounded-md border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/30 dark:bg-amber-950/10">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 mt-0.5" />
                                <p className="text-xs text-amber-800 dark:text-amber-400">
                                    Changing deposit or refund policies will apply globally to all future bookings. Please ensure this aligns with your current Terms of Service.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="flex justify-end">
                    <Button variant="filled" icon={Save} type="submit">
                        Save Configuration
                    </Button>
                </div>

            </div>
        </div>
    );
}
