import type { Metadata } from "next";
import AppHeader from "@/components/app-header";
import { AppSidebar } from "@/components/app-sidebar";

export const metadata: Metadata = {
    title: "Dashboard | MyApp",
    description: "Main app pages",
};

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex gap-3 m-3">
            <AppSidebar />
            <div className="flex flex-col flex-1">
                <AppHeader />
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
