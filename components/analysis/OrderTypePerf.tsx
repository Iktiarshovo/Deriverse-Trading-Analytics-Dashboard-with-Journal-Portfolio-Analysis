"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MOCK_DATA } from "@/lib/mock-data";

export function OrderTypePerf() {
    const data = MOCK_DATA.orderTypes;

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal">
            <h3 className="text-lg font-black tracking-tight uppercase mb-4">Order Efficiency (Win Rate %)</h3>
            <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="type" tick={{ fill: '#888', fontSize: 12, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                        <Tooltip
                            cursor={{ fill: '#FFFFFF10' }}
                            contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }}
                        />
                        <Bar dataKey="winRate" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.winRate > 50 ? '#10B981' : '#f2b90d'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
