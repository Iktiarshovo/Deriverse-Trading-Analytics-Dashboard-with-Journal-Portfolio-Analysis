"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { MOCK_DATA } from "@/lib/mock-data";

const COLORS = ['#f2b90d', '#10B981', '#8B5CF6', '#3b82f6'];

export function AssetAllocation() {
    const data = MOCK_DATA.assets.map(a => ({ name: a.symbol, value: a.allocation }));

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal flex flex-col md:col-span-1">
            <h3 className="text-lg font-black tracking-tight uppercase mb-4">Asset Allocation</h3>
            <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', border: '2px solid #333' }}
                            itemStyle={{ color: '#fff', fontWeight: 'bold', fontFamily: 'monospace' }}
                        />
                        <Legend verticalAlign="bottom" getLegendEventType={() => "circle"} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm font-bold border-b border-white/10 pb-2">
                    <span>Total Net Worth</span>
                    <span className="font-mono text-xl">$234,800.00</span>
                </div>
            </div>
        </div>
    );
}
