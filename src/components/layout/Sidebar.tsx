export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-100 border-r p-4">
            <h2 className="text-lg font-semibold">Sidebar</h2>

            <nav className="flex flex-col gap-4">
                <a href="/dashboard" className="text-gray-700 hover:text-gray-900">
                    Dashboard
                </a>
                <a href="/employees" className="text-gray-700 hover:text-gray-900">
                    Employees
                </a>
                <a href="/departments" className="text-gray-700 hover:text-gray-900">
                    Departments
                </a>
                <a href="/settings" className="text-gray-700 hover:text-gray-900">
                    Settings
                </a>
            </nav>
        </aside>
    )
}