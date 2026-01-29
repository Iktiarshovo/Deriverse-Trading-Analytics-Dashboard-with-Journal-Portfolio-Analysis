import { MOCK_DATA } from "@/lib/mock-data";
import { ArrowUpRight, ArrowDownRight, Bitcoin, Zap, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

// Helper to get icon for mock data symbols
const getIcon = (pair: string) => {
    if (pair.includes("BTC")) return <Bitcoin className="text-white" />;
    if (pair.includes("SOL")) return <Zap className="text-white" />;
    if (pair.includes("SUI") || pair.includes("ETH")) return <Droplets className="text-white" />; // Using droplets as generic token icon
    return <Activity className="text-white" />;
};

export function RecentActivity() {
    return (
        <section className="mt-2 text-white">
            <div className="px-4 flex items-center justify-between mb-3">
                <h3 className="text-lg font-black tracking-tight uppercase">Recent Activity</h3>
                <button className="text-primary text-xs font-bold uppercase hover:underline">View All</button>
            </div>

            <div className="flex flex-col gap-2 px-4">
                {MOCK_DATA.trades.map((trade) => (
                    <div key={trade.id} className="bg-surface-dark border-b-2 border-border p-3 flex items-center justify-between active:bg-white/5 transition-colors cursor-pointer group hover:bg-white/5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-[#1e1b10] border border-border flex items-center justify-center shrink-0 group-hover:border-primary transition-colors">
                                {getIcon(trade.pair)}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-sm text-white">{trade.pair}</span>
                                    <span className={cn(
                                        "px-1.5 py-0.5 rounded-sm border text-[10px] font-bold uppercase tracking-wider",
                                        trade.side === "LONG"
                                            ? "bg-profit/20 border-profit/50 text-profit"
                                            : "bg-loss/20 border-loss/50 text-loss"
                                    )}>
                                        {trade.side}
                                    </span>
                                </div>
                                <span className="text-gray-500 text-xs">Today, 10:42 AM</span>
                            </div>
                        </div>

                        <div className="text-right">
                            <span className={cn(
                                "font-mono font-bold text-sm block",
                                trade.pnl > 0 ? "text-profit" : "text-loss"
                            )}>
                                {trade.pnl > 0 ? "+" : ""}${Math.abs(trade.pnl).toFixed(2)}
                            </span>
                            <span className="text-[10px] text-gray-500 font-mono">Fee: ${trade.fee}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// Missing imports handled by lucide generic usually. Activity added.
import { Activity } from "lucide-react"; 
