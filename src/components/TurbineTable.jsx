import { MoreVertical } from "lucide-react";
import { turbines } from "../data/turbines";

export default function TurbineTable() {
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Turbine Health Overview</h3>

                <button className="text-sm text-blue-400 hover:underline">
                    See detailed list
                </button>
            </div>

            <table className="w-full text-sm">
                <thead>
                    <tr className="text-gray-400 border-b border-white/10">
                        <th className="py-3 text-left font-medium">ASSET ID</th>
                        <th className="text-left font-medium">STATUS</th>
                        <th className="text-left font-medium">GENERATION</th>
                        <th className="text-left font-medium">TEMP</th>
                        <th className="text-right font-medium">ACTION</th>
                    </tr>
                </thead>

                <tbody>
                    {turbines.map((t) => (
                        <tr
                            key={t.id}
                            className="border-b border-white/5 hover:bg-white/5 transition"
                        >
                            <td className="py-4">{t.id}</td>

                            <td>
                                <StatusBadge status={t.status} />
                            </td>

                            <td>{t.gen}</td>

                            <td
                                className={
                                    t.status === "WARNING"
                                        ? "text-orange-400 font-semibold"
                                        : "text-gray-300"
                                }
                            >
                                {t.temp}
                            </td>

                            <td className="text-right">
                                <button className="p-2 rounded-lg hover:bg-white/10">
                                    <MoreVertical size={18} className="text-gray-400" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function StatusBadge({ status }) {
    const colors = {
        ONLINE: "bg-green-500/20 text-green-400",
        WARNING: "bg-yellow-500/20 text-yellow-400",
        MAINTENANCE: "bg-red-500/20 text-red-400",
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status]}`}
        >
            {status}
        </span>
    );
}
