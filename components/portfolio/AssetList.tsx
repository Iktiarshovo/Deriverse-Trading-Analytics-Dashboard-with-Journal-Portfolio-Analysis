import { MOCK_DATA } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function AssetList() {
    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal md:col-span-3">
            <h3 className="text-lg font-black tracking-tight uppercase mb-4">Asset Breakdown</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-border text-gray-500 text-xs uppercase tracking-wider">
                            <th className="pb-2 font-black">Asset</th>
                            <th className="pb-2 font-black text-right">Balance</th>
                            <th className="pb-2 font-black text-right">Price</th>
                            <th className="pb-2 font-black text-right">Value (USD)</th>
                            <th className="pb-2 font-black text-right">24h Change</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono text-sm">
                        {MOCK_DATA.assets.map((asset) => (
                            <tr key={asset.symbol} className="group hover:bg-white/5">
                                <td className="py-3 font-bold text-white flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20"></div>
                                    {asset.symbol}
                                </td>
                                <td className="py-3 text-right text-gray-300">{asset.amount.toLocaleString()}</td>
                                <td className="py-3 text-right text-gray-300">${asset.price.toLocaleString()}</td>
                                <td className="py-3 text-right font-bold text-white">${asset.value.toLocaleString()}</td>
                                <td className={cn(
                                    "py-3 text-right font-bold",
                                    asset.change >= 0 ? "text-profit" : "text-loss"
                                )}>
                                    {asset.change > 0 ? "+" : ""}{asset.change}%
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
