"use client";

import { useState, useEffect } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from "recharts";
import {
    Download,
    Calendar as CalendarIcon,
    Filter,
    ShieldAlert,
    TrendingUp,
    AlertTriangle,
    FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock Data
const trendData = [
    { name: 'Mon', appointments: 24 }, { name: 'Tue', appointments: 32 },
    { name: 'Wed', appointments: 28 }, { name: 'Thu', appointments: 40 },
    { name: 'Fri', appointments: 35 }, { name: 'Sat', appointments: 20 },
];

const serviceData = [
    { name: 'Baby Scans', value: 400 },
    { name: 'Blood Tests', value: 300 },
    { name: 'Consultations', value: 200 },
];

const COLORS = ['#171717', '#525252', '#3B82F6'];

export default function AnalyticsDashboard() {
    // DEMONSTRATION ONLY: Mock role
    const [userRole, setUserRole] = useState<"super_admin" | "administrator" | "reception" | "clinician">("reception");

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as "super_admin" | "administrator" | "reception" | "clinician" | null;
        if (storedRole) {
            setUserRole(storedRole);
        }
    }, []);
    // RBAC Lock
    // Security layer: Block clinical staff entirely
    if (userRole === "clinician") {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-900">
                <ShieldAlert className="mb-4 h-12 w-12 text-zinc-" />
                <h1 className="text-2xl font-bold text-foreground">Financial Lock</h1>
                <p className="mt-2 text-foreground/60">
                    Clinical personnel do not have clearance to view financial ledgers or process payments.
                </p>
            </div>
        );
    }

    return (
        <div className="flex w-full flex-col gap-8 p-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-foreground">Reports & Analytics</h1>
                    <p className="mt-1 text-sm text-foreground/60">Clinic operational trends and financial performance monitoring.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Filter}>
                        Date Range
                    </Button>
                    <Button variant="filled" icon={Download}>
                        Export Report (PDF)
                    </Button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <span className="text-xs font-bold uppercase text-foreground/50">Total Revenue</span>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold">£42,500</span>
                        <span className="text-sm text-green-600">+12%</span>
                    </div>
                </div>
                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <span className="text-xs font-bold uppercase text-foreground/50">Avg. Cancellation</span>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold">4.2%</span>
                        <span className="text-sm text-zinc-">High vs. Avg</span>
                    </div>
                </div>
                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <span className="text-xs font-bold uppercase text-foreground/50">Utilization Rate</span>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold">88%</span>
                        <span className="text-sm text-green-600">Stable</span>
                    </div>
                </div>
            </div>

            {/* Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Trend Chart */}
                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <h3 className="mb-6 font-semibold text-foreground flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-brand" /> Appointment Trends
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33333333" />
                                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                                <YAxis stroke="#888" fontSize={12} />
                                <Tooltip />
                                <Area type="monotone" dataKey="appointments" stroke="#171717" fill="#171717" fillOpacity={0.1} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Service Distribution */}
                <div className="rounded-xl border border-black/[.15] bg-white dark:bg-zinc-900 p-6 dark:border-white/[.22] dark:bg-zinc-900">
                    <h3 className="mb-6 font-semibold text-foreground flex items-center gap-2">
                        <FileText className="h-4 w-4 text-brand" /> Volume by Service
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={serviceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                    {serviceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

        </div>
    );
}
