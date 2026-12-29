import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col lg:flex-row h-dvh bg-[#DEDEDE]">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <main className="flex-1 p-2 md:p-4 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
