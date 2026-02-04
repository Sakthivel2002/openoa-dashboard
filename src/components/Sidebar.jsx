import {
    LayoutDashboard,
    BarChart3,
    Map,
    Wrench,
    Settings,
    CircleQuestionMark,
} from "lucide-react";

export default function Sidebar() {
    return (
        <aside className="w-[260px] bg-[#0f1720] border-r border-white/5 px-5 py-6 flex flex-col">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-lg">
                    W
                </div>
                <div>
                    <h1 className="text-lg font-semibold leading-tight">
                        WindOps Pro
                    </h1>
                    <p className="text-xs text-gray-400">
                        Global Asset Manager
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
                <NavItem icon={LayoutDashboard} label="Live Dashboard" active />
                <NavItem icon={BarChart3} label="Turbine Analysis" />
                <NavItem icon={Map} label="Geospatial View" />
                <NavItem icon={Wrench} label="Maintenance" />
            </nav>

            {/* Assets */}
            <div className="mt-8">
                <p className="text-xs text-gray-500 mb-3 tracking-wider">
                    ASSETS
                </p>

                <AssetItem label="Sector North-Alpha" status="green" />
                <AssetItem label="Sector North-Beta" status="green" />
                <AssetItem label="Sector South-Delta" status="yellow" />
            </div>

            {/* Footer */}
            <div className="mt-auto pt-6 border-t border-white/10 space-y-1">
                <NavItem icon={Settings} label="Configuration" />
                <NavItem icon={CircleQuestionMark} label="Support Center" />
            </div>
        </aside>
    );
}

function NavItem({ icon: Icon, label, active }) {
    return (
        <div
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition ${active
                    ? "bg-blue-600/20 text-blue-400"
                    : "text-gray-400 hover:bg-white/5"
                }`}
        >
            <Icon size={18} />
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
}

function AssetItem({ label, status }) {
    const dot =
        status === "green"
            ? "bg-green-400"
            : status === "yellow"
                ? "bg-yellow-400"
                : "bg-red-400";

    return (
        <div className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white cursor-pointer">
            <span className={`w-2 h-2 rounded-full ${dot}`} />
            {label}
        </div>
    );
}
