"use client";

import { useState } from "react";

const stats = [
    { title: "Tất cả", value: 120 },
    { title: "Đang làm việc", value: 105 },
    { title: "Đã nghỉ việc", value: 15 },
];

export default function EmployeeStats() {
    const[select, setSelect] = useState("Tất cả"); 

    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl p-2">
            <div className="flex items-center ">
                {stats.map((item, index) => (
                    <div 
                    key={index}
                    className={`flex-1 min-w-0 px-2  ${
                            index !== stats.length - 1 
                            ? "border-r border-gray-200 rounded-none" 
                            : ""
                            }`}>
                    <button
                        onClick={() => setSelect(item.title)}
                        className={`w-full max-w-[90%] mx-auto rounded-lg px-2 py-2 flex flex-col items-center justify-center gap-1 transition-colorss
                        } ${
                            select === item.title    
                            ? "bg-[#E7E7E7] text-black" 
                            : "bg-white text-black"
                        }`}
                    >
                        <span className="font-medium">{item.title}</span>
                        <span className="font-semibold text-lg">{item.value}</span>
                        
                    </button>
                    </div>
                ))}
            </div>
        </div>
    );
}