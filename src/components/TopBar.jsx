import { Bell, Search, Clock, User } from "lucide-react";

export default function TopBar() {
    return (
        <header className="h-16 bg-[#101922] border-b border-white/5 flex items-center justify-between px-6">

            {/* Left */}
            <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold">
                    Wind Farm Performance
                </h2>

                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock size={14} />
                    <span>Last updated: Oct 24, 2023 - 14:45 GMT</span>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-2.5 text-gray-400"
                    />
                    <input
                        placeholder="Search assets..."
                        className="bg-[#1b252e] pl-9 pr-4 py-2 rounded-lg text-sm outline-none focus:ring-2 ring-blue-500/40"
                    />
                </div>

                <button className="relative">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="h-9 w-9 bg-[#f8ba94] rounded-full flex items-center justify-center font-semibold cursor-pointer">
                    <User size={14} />
                </div>
            </div>
        </header>
    );
}
