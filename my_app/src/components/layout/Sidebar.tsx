"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/employees", label: "Employees" },
    { href: "/departments", label: "Departments" },
    { href: "/settings", label: "Settings" },
];

export default function Sidebar() {
    const [desktopOpen, setDesktopOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Thanh trên cùng chỉ hiện ở Mobile (< lg) */}
            <div className="flex items-center justify-between bg-gray-100 border-b px-4 py-2.5 lg:hidden">
                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Mở menu"
                    className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-700"
                >
                    <Menu size={20} />
                </button>
                <span className="font-semibold text-gray-800">Manage Employee</span>
                <span className="w-8" />
            </div>

            {/* Menu trượt trên Mobile (< lg) */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <div
                        className="fixed inset-0 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="relative z-10 w-64 bg-gray-100 border-r p-4 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Sidebar</h2>
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Đóng menu"
                                className="p-1 rounded-lg hover:bg-gray-200 text-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <nav className="flex flex-col gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-gray-700 hover:text-gray-900"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </aside>
                </div>
            )}

            {/* Sidebar trên Desktop (>= lg) */}
            {desktopOpen ? (
                <aside className="hidden lg:flex w-64 shrink-0 bg-gray-100 border-r p-4 flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Sidebar</h2>
                        <button
                            type="button"
                            onClick={() => setDesktopOpen(false)}
                            aria-label="Ẩn sidebar"
                            title="Ẩn sidebar"
                            className="p-1 rounded-lg hover:bg-gray-200 text-gray-700"
                        >
                            <PanelLeftClose size={18} />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-gray-700 hover:text-gray-900"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </aside>
            ) : (
                <div className="hidden lg:flex flex-col items-center bg-gray-100 border-r py-4 px-2">
                    <button
                        type="button"
                        onClick={() => setDesktopOpen(true)}
                        aria-label="Mở sidebar"
                        title="Mở sidebar"
                        className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-700"
                    >
                        <PanelLeftOpen size={18} />
                    </button>
                </div>
            )}
        </>
    );
}
