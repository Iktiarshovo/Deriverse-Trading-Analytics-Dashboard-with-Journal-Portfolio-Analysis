import { AlertTriangle, TrendingUp, ShieldAlert } from "lucide-react";

export function RiskMetrics() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:col-span-2">
            {/* Risk Alert Card */}
            <div className="bg-red-500/10 neobrutal-border border-red-500 p-4 flex items-start gap-4">
                <div className="bg-red-500 p-2 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="font-black uppercase text-red-500 text-lg leading-none mb-1">High Leverage Alert</h4>
                    <p className="text-gray-400 text-xs font-mono mb-2">Portfolio leverage exceeds recommended safety margin (5x).</p>
                    <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden border border-red-900">
                        <div className="bg-red-500 h-full w-[85%] animate-pulse"></div>
                    </div>
                    <span className="text-red-400 font-bold text-xs mt-1 block text-right">8.5x Current</span>
                </div>
            </div>

            {/* Liquidation Risk */}
            <div className="bg-surface-dark neobrutal-border p-4">
                <div className="flex items-center gap-2 mb-4">
                    <ShieldAlert className="text-primary w-5 h-5" />
                    <h3 className="font-bold uppercase tracking-tight">Liquidation Risk</h3>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-gray-400">BTC-PERP</span>
                        <div className="text-right">
                            <span className="block font-mono text-white">$54,200.00</span>
                            <span className="text-[10px] text-red-400 font-bold">Liq: $51,800.00</span>
                        </div>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full">
                        <div className="bg-primary h-full w-[80%] rounded-full shadow-[0_0_8px_rgba(242,185,13,0.5)]"></div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-white/5">
                        <span className="text-sm font-bold text-gray-400">ETH-PERP</span>
                        <div className="text-right">
                            <span className="block font-mono text-white">$3,450.00</span>
                            <span className="text-[10px] text-red-400 font-bold">Liq: $3,120.00</span>
                        </div>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full">
                        <div className="bg-purple-500 h-full w-[40%] rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
