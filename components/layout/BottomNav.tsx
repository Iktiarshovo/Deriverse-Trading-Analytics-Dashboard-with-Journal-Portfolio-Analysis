"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, PieChart, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Dash", href: "/", icon: LayoutDashboard },
    { label: "Port", href: "/portfolio", icon: PieChart },
    { label: "Stats", href: "/advanced", icon: BarChart2 },
    { label: "Journal", href: "/journal", icon: BookOpen },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-dark border-t-2 border-primary z-50 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
            <div className="flex justify-around items-center h-16">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full gap-1 transition-all",
                                isActive ? "text-primary" : "text-gray-500 hover:text-white"
                            )}
                        >
                            <item.icon
                                size={22}
                                strokeWidth={isActive ? 3 : 2}
                                className={cn("transition-transform", isActive && "-translate-y-1")}
                            />
                            <span className={cn("text-[10px] font-bold uppercase", isActive ? "opacity-100" : "opacity-70")}>
                                {item.label}
                            </span>
                            {isActive && (
                                <span className="absolute bottom-0 w-8 h-1 bg-primary rounded-t-full shadow-[0_0_8px_rgba(242,185,13,0.8)]"></span>
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
