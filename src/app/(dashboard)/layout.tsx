import  Header from "@/components/layout/Header"
import  Sidebar from "@/components/layout/Sidebar"

export default function DashboardLayout({    
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-[#DEDEDE]">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <main className="flex-1 p-4 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}