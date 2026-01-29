"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_DATA } from "@/lib/mock-data";

export function EquityChart() {
    const data = MOCK_DATA.pnlHistory;

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal mt-4 mx-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black tracking-tight uppercase">Equity Curve (7D)</h3>
                <div className="flex gap-2">
                    <span className="px-2 py-1 bg-primary text-black text-xs font-bold font-mono">7D</span>
                    <span className="px-2 py-1 bg-white/5 text-gray-400 text-xs font-bold font-mono hover:bg-white/10 cursor-pointer">30D</span>
                </div>
            </div>

            <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f2b90d" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#f2b90d" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="date" hide />
                        <YAxis hide domain={['auto', 'auto']} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', border: '2px solid #333' }}
                            itemStyle={{ color: '#fff', fontWeight: 'bold', fontFamily: 'monospace' }}
                            labelStyle={{ display: 'none' }}
                            cursor={{ stroke: '#f2b90d', strokeWidth: 2 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#f2b90d"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPnL)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
