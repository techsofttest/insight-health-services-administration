"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
    LayoutDashboard,
    Calendar,
    Users,
    FolderHeart,
    FileText,
    Settings,
    CreditCard,
    Stethoscope,
    BriefcaseMedical,
    Building2,
    Undo2,
    LogOut,
    PieChart,
    MoreVertical,
    Bell
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

// 1. Define the Master Route Configuration based on the SRS RBAC Matrix
const sidebarConfig = [
    { label: "Overview", route: "/dashboard/overview", roles: ["super_admin", "administrator", "reception"], icon: LayoutDashboard },
    // { label: "Clinic Management", route: "/dashboard/clinics", roles: ["super_admin"], icon: Building2 },
    { label: "Calendar Matrix", route: "/dashboard/calendar", roles: ["super_admin", "administrator", "reception"], icon: Calendar },
    { label: "My Schedule", route: "/dashboard/schedule", roles: ["clinician"], icon: Calendar },
    { label: "Appointments", route: "/dashboard/appointments", roles: ["super_admin", "administrator", "reception"], icon: FolderHeart },
    { label: "Patient Profiles", route: "/dashboard/patients", roles: ["super_admin", "administrator", "reception"], icon: Users },
    { label: "Patient Database", route: "/dashboard/patients/clinical", roles: ["clinician"], icon: Users },
    // { label: "Clinical Notes", route: "/dashboard/clinical-notes", roles: ["clinician"], icon: Stethoscope },
    { label: "Service Catalogs", route: "/dashboard/services", roles: ["super_admin", "administrator"], icon: BriefcaseMedical },
    { label: "Staff Directories", route: "/dashboard/staff", roles: ["super_admin", "administrator"], icon: Users },
    { label: "Financial Ledgers", route: "/dashboard/payments", roles: ["super_admin", "administrator", "reception"], icon: CreditCard },
    { label: "Refund Management", route: "/dashboard/payments/refunds", roles: ["super_admin", "administrator"], icon: Undo2 },
    // { label: "Forms & Documents", route: "/dashboard/forms", roles: ["super_admin", "administrator"], icon: FileText },
    { label: "System Analytics", route: "/dashboard/reports", roles: ["super_admin", "administrator"], icon: PieChart },
    { label: "Global Settings", route: "/dashboard/settings", roles: ["super_admin", "administrator"], icon: Settings },
];

interface SidebarProps {
    // In the real app, this will come from your Zustand store or JWT payload
    userRole: "super_admin" | "administrator" | "reception" | "clinician";
    firstName?: string;
    lastName?: string;
}

export default function Sidebar({ userRole, firstName = "John", lastName = "Doe" }: SidebarProps) {
    const pathname = usePathname();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowProfileMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // 2. Filter the navigation items down to only what this specific user role is allowed to see
    const authorizedLinks = sidebarConfig.filter((item) =>
        item.roles.includes(userRole)
    );

    return (
        <aside className="flex h-screen w-64 flex-col bg-transparent text-slate-900 dark:text-white transition-colors">

            {/* Brand Header */}
            <div className="flex h-20 items-center px-6 border-b border-black/10 dark:border-white/10">
                <div className="flex flex-col">
                    <Image
                        src="/logo/logo.png"
                        alt="Insight Health Services Logo"
                        width={140}
                        height={35}
                    />
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-1 overflow-y-auto p-4 thin-scrollbar">
                {authorizedLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = link.route === "/dashboard/payments"
                        ? pathname === link.route
                        : pathname.startsWith(link.route);

                    return (
                        <Link
                            key={link.route}
                            href={link.route}
                            className={`group flex items-center gap-3 rounded-md px-4 py-2.5 text-sm font-medium transition-all ${isActive
                                ? "bg-[#3C43EC] text-white"
                                : "text-slate-600 dark:text-white/70 hover:bg-slate-200 dark:hover:bg-[#01068B] hover:text-slate-900 dark:hover:text-white"
                                }`}
                        >
                            <Icon
                                className={`h-5 w-5 transition-colors ${isActive ? "text-white" : "text-slate-500 dark:text-white/50 group-hover:text-slate-900 dark:group-hover:text-white"
                                    }`}
                            />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer Profile / Logout Area */}
            <div className="relative p-4 border-t border-black/10 dark:border-white/10" ref={menuRef}>
                {showProfileMenu && (
                    <div className="absolute bottom-full left-4 mb-2 w-[calc(100%-2rem)] rounded-xl border border-slate-200 bg-white p-2 dark:border-white/10 dark:bg-[#0f172a] z-50">
                        <div className="mb-2 px-2 py-1 flex items-center justify-center">
                            <ThemeToggle />
                        </div>
                        <Link
                            href="/login"
                            className="flex w-full items-center justify-center gap-3 rounded-lg px-3 py-2 text-sm font-normal text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/20 transition-all hover:bg-red-100 dark:hover:bg-red-950/40 hover:text-red-700 dark:hover:text-red-300"
                        >
                            <LogOut className="h-4 w-4" />
                            Logout
                        </Link>
                    </div>
                )}

                <div
                    className="flex items-center justify-between rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 p-2 transition-colors cursor-pointer select-none"
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3C43EC] text-xs font-bold text-white border border-black/10 dark:border-white/10">
                            {firstName.charAt(0)}{lastName.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                {firstName} {lastName}
                            </span>
                            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {userRole.replace('_', ' ')}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <Link href="/dashboard/notifications" className="relative text-slate-600 dark:text-white p-1 rounded-md bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 transition-colors">
                            <Bell className="h-4 w-4" />
                            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-900" />
                        </Link>
                        <button className="text-slate-600 dark:text-white p-1 rounded-md bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 transition-colors">
                            <MoreVertical className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

        </aside>
    );
}
