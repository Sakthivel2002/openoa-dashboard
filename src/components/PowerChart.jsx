import { useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Scatter,
    CartesianGrid,
    Legend,
} from "recharts";

/* ---------- Curve Logic ---------- */
function powerCurve(wind) {
    const rated = 2500;
    return rated / (1 + Math.exp(-0.35 * (wind - 13)));
}

/* ---------- Dataset ---------- */
const data = Array.from({ length: 26 }, (_, i) => {
    const theoretical = Math.round(powerCurve(i));
    const actual = Math.round(
        theoretical * (0.9 + Math.random() * 0.12)
    );

    return {
        wind: i,
        theoretical,
        actual,
        deviation: theoretical
            ? (((actual - theoretical) / theoretical) * 100).toFixed(1)
            : 0,
    };
});

/* ---------- Component ---------- */
export default function PowerChart() {
    const [active, setActive] = useState("Last 24h");

    return (
        <div className="bg-gradient-to-b from-[#1f2933] to-[#161e27] border border-white/10 rounded-xl p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="text-[15px] font-semibold">
                        Power Curve Analysis
                    </h3>
                    <p className="text-xs text-gray-400">
                        Actual SCADA Data points vs. Theoretical Power Curve
                    </p>
                </div>

                {/* Filter Bar */}
                <div className="flex bg-[#111827] border border-white/10 rounded-md overflow-hidden text-xs">
                    {["Last 24h", "7 Days", "30 Days", "Custom"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setActive(f)}
                            className={`px-4 py-1.5 transition ${active === f
                                ? "bg-[#1f2937] text-white"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chart */}
            <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
                    >
                        <defs>
                            <pattern
                                id="dotPattern"
                                width="24"
                                height="24"
                                patternUnits="userSpaceOnUse"
                            >
                                <circle cx="1.5" cy="1.5" r="1" fill="#1f2a35" />
                            </pattern>
                        </defs>

                        <rect
                            x="0"
                            y="0"
                            width="100%"
                            height="100%"
                            fill="url(#dotPattern)"
                        />

                        {/* Dotted Grid */}
                        <CartesianGrid
                            stroke="#1f2a35"
                            strokeDasharray="2 6"
                            vertical={false}
                            horizontal={false}
                        />

                        {/* X Axis */}
                        <XAxis
                            dataKey="wind"
                            ticks={[0, 5, 10, 15, 20, 25]}
                            tickFormatter={(v) => `${v} m/s`}
                            stroke="#64748b"
                            tickLine={false}
                            axisLine={{ stroke: "#334155" }}
                        />

                        <YAxis
                            ticks={[0, 500, 1000, 1500, 2000, 2500]}
                            domain={[0, 2500]}
                            tickFormatter={(v) => `${v} kW`}
                            stroke="#64748b"
                            tickLine={false}
                            axisLine={{ stroke: "#334155" }}
                        />


                        {/* Tooltip */}
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ stroke: "#1f2a35", strokeDasharray: "4 6" }}
                        />

                        {/* Legend */}
                        <Legend content={<CustomLegend />} />


                        {/* Curve */}
                        <Line
                            type="monotone"
                            dataKey="theoretical"
                            stroke="#f59e0b"
                            strokeWidth={2.5}
                            dot={false}
                            name="Theoretical Power Curve"
                        />
                        {/* Scatter */}
                        <Scatter
                            dataKey="actual"
                            fill="#22d3ee"
                            name="Actual SCADA Data"
                        />


                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

function CustomTooltip({ active, payload }) {
    if (active && payload?.length) {
        const d = payload[0].payload;

        return (
            <div className="bg-[#0f172a] border border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl min-w-[160px]">

                <p className="text-gray-400 mb-1">
                    Wind Speed:{" "}
                    <span className="text-white font-medium">
                        {d.wind} m/s
                    </span>
                </p>

                <p>
                    <span className="text-white">Actual:</span>{" "}
                    <span className="text-cyan-400">
                        {d.actual} kW
                    </span>
                </p>

                <p>
                    <span className="text-white">Target:</span>{" "}
                    <span className="text-amber-400">
                        {d.theoretical} kW
                    </span>
                </p>

                <p>
                    <span className="text-white">Dev:</span>{" "}
                    <span
                        className={
                            d.deviation < 0 ? "text-red-400" : "text-green-400"
                        }
                    >
                        {d.deviation}%
                    </span>
                </p>

            </div>
        );
    }

    return null;
}


function CustomLegend({ payload }) {
    const ordered = [...payload].reverse();

    return (
        <div className="flex justify-center gap-6 mt-2 text-xs text-gray-300">
            {ordered.map((entry, i) => (
                <div key={i} className="flex items-center gap-2">
                    {entry.dataKey === "theoretical" ? (
                        <span
                            className="w-5 h-[3px] rounded-full"
                            style={{ background: entry.color }}
                        />
                    ) : (
                        <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: entry.color }}
                        />
                    )}
                    <span>{entry.value}</span>
                </div>
            ))}
        </div>
    );
}

