"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, PieChart, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Portfolio", href: "/portfolio", icon: PieChart },
    { label: "Analysis", href: "/advanced", icon: BarChart2 },
    { label: "Journal", href: "/journal", icon: BookOpen },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex flex-col w-64 bg-surface-dark border-r-2 border-dashed border-white/10 h-screen fixed top-0 left-0 bg-[#1A1A1A] z-50">
            <div className="p-6 border-b-2 border-white/10 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center border-2 border-white">
                    <span className="font-black text-black text-lg">D</span>
                </div>
                <h1 className="text-xl font-bold uppercase tracking-tighter text-white">Deriverse</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-sm font-bold uppercase tracking-wide transition-all duration-200 border-2",
                                isActive
                                    ? "bg-primary text-black border-black shadow-neobrutal-sm translate-x-[2px] translate-y-[2px]"
                                    : "bg-transparent text-gray-400 border-transparent hover:bg-white/5 hover:text-white hover:border-white/10"
                            )}
                        >
                            <item.icon size={20} strokeWidth={2.5} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t-2 border-white/10">
                <div className="flex items-center justify-between gap-3 px-4 py-3 bg-black/20 rounded-sm border border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-500 border-2 border-white"></div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-white uppercase">Pro Trader</span>
                            <span className="text-[10px] font-mono text-gray-400">0x...8a21</span>
                        </div>
                    </div>
                    <ThemeToggle />
                </div>
            </div>
        </aside>
    );
}
