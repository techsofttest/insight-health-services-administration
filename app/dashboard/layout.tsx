"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Sidebar from "@/components/global/Sidebar";
import ClinicSelectionModal from "@/components/global/ClinicSelectionModal";

type RoleType = "super_admin" | "administrator" | "reception" | "clinician";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [userRole, setUserRole] = useState<RoleType | null>(null);
    const [selectedClinic, setSelectedClinic] = useState<string | null>(null);

    useEffect(() => {
        const storedRole = localStorage.getItem("userRole") as RoleType | null;
        const activeRole = storedRole || "super_admin";
        setUserRole(activeRole);

        if (activeRole === "clinician" && (pathname === "/dashboard" || pathname === "/dashboard/overview")) {
            router.push("/dashboard/schedule");
        }

        const storedClinic = localStorage.getItem("selectedClinic");
        if (storedClinic) {
            setSelectedClinic(storedClinic);
        }
    }, [pathname, router]);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-transparent">
            {/* {userRole === "super_admin" && !selectedClinic && (
                <ClinicSelectionModal onSelect={(id) => setSelectedClinic(id)} />
            )} */}
            <div className="flex h-full w-full border border-black/10 dark:border-white/10 bg-transparent">
                {userRole && <Sidebar userRole={userRole} />}

                <main className="flex-1 overflow-hidden m-2 ml-0 rounded-[2rem] bg-slate-50/60 dark:bg-black/60 backdrop-blur-md border border-black/10 dark:border-white/10">
                    <div className="h-full w-full overflow-y-auto thin-scrollbar ">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
