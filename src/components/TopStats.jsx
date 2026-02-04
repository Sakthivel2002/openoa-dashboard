import { Zap, Wind, BadgeCheck, TrendingUp, TrendingDown } from "lucide-react";

export default function TopStats() {
    const stats = [
        {
            title: "Power Output",
            value: "14.2",
            unit: "MW",
            trend: "+2.4%",
            positive: true,
            icon: <Zap size={18} className="text-blue-400" />,
        },
        {
            title: "Avg Wind Speed",
            value: "9.8",
            unit: "m/s",
            trend: "-0.5%",
            positive: false,   // 👈 falling
            icon: <Wind size={18} className="text-cyan-400" />,
        },
        {
            title: "Efficiency",
            value: "94.5",
            unit: "%",
            trend: "+1.2%",
            positive: true,
            label: "optimal", // 👈 ADD THIS
            icon: <BadgeCheck size={18} className="text-blue-400" />,
        },

    ];


    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
                <div
                    key={i}
                    className={`relative bg-gradient-to-b ${s.bg} border border-white/10 rounded-xl p-5 overflow-hidden`}
                >
                    {/* Icon */}
                    <div className="absolute top-4 right-4 opacity-80">
                        {s.icon}
                    </div>

                    {/* Header */}
                    <p className="text-gray-400 text-xs uppercase tracking-wide">
                        {s.title}
                    </p>

                    {/* Value */}
                    <h2 className="text-3xl font-bold mt-2">
                        {s.value}
                        <span className="text-lg text-gray-400 ml-1">
                            {s.unit}
                        </span>
                    </h2>

                    {/* Trend */}
                    <div className="flex items-center gap-1.5 mt-2">
                        {s.positive ? (
                            <TrendingUp size={14} className="text-green-400" />
                        ) : (
                            <TrendingDown size={14} className="text-orange-400" />
                        )}

                        <p
                            className={`text-sm ${s.positive ? "text-green-400" : "text-orange-400"
                                }`}
                        >
                            {s.trend} {s.label || "vs prev hr"}
                        </p>

                    </div>


                    {/* Fake mini-graph glow */}
                    <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-blue-500/10 to-transparent pointer-events-none" />
                </div>
            ))}

            {/* Active Turbines Card */}
            <div className="relative bg-gradient-to-br from-[#3b82f6] to-[#2563eb] rounded-xl p-5 overflow-hidden">
                {/* Glow */}
                <div className="absolute inset-0 bg-white/5" />

                <p className="text-blue-100 text-xs uppercase tracking-wide relative">
                    Active Turbines
                </p>

                <h2 className="text-3xl font-bold mt-2 relative">
                    42 <span className="text-blue-200">/ 45</span>
                </h2>

                <button className="mt-4 bg-white/15 hover:bg-white/20 transition px-4 py-2 rounded-lg text-sm font-medium relative">
                    View Maintenance Log
                </button>
            </div>
        </div>
    );
}
