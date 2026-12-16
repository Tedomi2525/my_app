"use client";

import {Search, X} from "lucide-react";
import {useState} from "react";

export default function EmployeeToolbar() {
    const [sort, setSort] = useState("newest");
    const [showSearch, setShowSearch] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="flex flex-1 min-w-0 w-full items-center justify-between gap-3 bg-white rounded-t-lg ">
            <div className="flex items-center gap-2 shrink-0 ml-8 p-2">
                <button 
                    onClick={() => setSort("newest")}
                    className={` px-4 py-2 rounded-lg  ${
                        sort === "newest"
                             ? "bg-[#E5E7EB] text-black" 
                             : "bg-white text-gray-700 hover:bg-gray-100"
                     }`}
                >
                    Mới nhất
                </button>
                <button 
                    onClick={() => setSort("oldest")}
                    className={` px-4 py-2 rounded-lg  ${
                        sort === "oldest"
                             ? "bg-[#E5E7EB] text-black" 
                             : "bg-white text-gray-700 hover:bg-gray-100"
                     }`}
                >
                    Cũ nhất
                </button>
            </div>
            <div className="flex items-center gap-2 shrink-0">
                {showSearch && (
                    <input
                        type="text"
                        placeholder="Tìm kiếm nhân viên..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                )}
                <button
                    onClick={() => setShowSearch(!showSearch)}
                    className="px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100"
                >
                    {showSearch ? <X size={20} /> : <Search size={20} />}
                </button>
            </div>
        </div>
        
    );}