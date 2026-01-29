import { TrendingUp, Trophy, Wallet, Activity } from "lucide-react";
import { MOCK_DATA } from "@/lib/mock-data";
import { calculateWinRate, calculateProfitFactor, getActivePositionsCount } from "@/lib/utils";

export function StatsGrid() {
    const totalPnL = MOCK_DATA.pnlHistory[MOCK_DATA.pnlHistory.length - 1].value - MOCK_DATA.pnlHistory[0].value;
    const pnlPercent = (totalPnL / MOCK_DATA.pnlHistory[0].value) * 100;

    // Dynamic calculations from trades
    const winRate = calculateWinRate(MOCK_DATA.trades);
    const profitFactor = calculateProfitFactor(MOCK_DATA.trades);
    const activePositions = getActivePositionsCount(MOCK_DATA.trades);

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4">
            {/* Total PnL */}
            <div className="bg-surface-dark neobrutal-border p-4 flex flex-col gap-1 shadow-neobrutal">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total PnL</p>
                <p className="text-white font-mono text-2xl font-bold leading-tight tracking-tight">
                    ${totalPnL.toFixed(2)}
                </p>
                <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="text-profit w-4 h-4" />
                    <span className="text-profit text-xs font-bold font-mono">+{pnlPercent.toFixed(1)}%</span>
                </div>
            </div>

            {/* Win Rate - Now Dynamic */}
            <div className="bg-primary neobrutal-border p-4 flex flex-col gap-1 shadow-neobrutal">
                <p className="text-black/70 text-xs font-bold uppercase tracking-wider">Win Rate</p>
                <p className="text-black font-mono text-2xl font-bold leading-tight tracking-tight">{winRate.toFixed(0)}%</p>
                <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden mt-2">
                    <div className="bg-black h-full" style={{ width: `${winRate}%` }}></div>
                </div>
            </div>

            {/* Profit Factor - Now Dynamic */}
            <div className="bg-surface-dark neobrutal-border p-4 flex flex-col gap-1 shadow-neobrutal">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Profit Factor</p>
                <p className="text-white font-mono text-2xl font-bold leading-tight tracking-tight">
                    {profitFactor === Infinity ? '∞' : profitFactor.toFixed(2)}
                </p>
                <div className="flex items-center gap-1 mt-1 opacity-50">
                    <Trophy className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold">
                        {profitFactor >= 2 ? 'Excellent' : profitFactor >= 1.5 ? 'Good' : profitFactor >= 1 ? 'Average' : 'Poor'}
                    </span>
                </div>
            </div>

            {/* Active Positions - Now Dynamic */}
            <div className="bg-surface-dark neobrutal-border p-4 flex flex-col gap-1 shadow-neobrutal">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Active</p>
                <p className="text-white font-mono text-2xl font-bold leading-tight tracking-tight">{activePositions}</p>
                <div className="flex items-center gap-1 mt-1">
                    <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
                    <span className="text-purple-400 text-xs font-bold">Live</span>
                </div>
            </div>
        </div>
    );
}

