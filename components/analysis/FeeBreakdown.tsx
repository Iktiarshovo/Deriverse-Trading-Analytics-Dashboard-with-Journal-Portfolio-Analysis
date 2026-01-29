"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import { MOCK_DATA } from "@/lib/mock-data";
import { TrendingUp, TrendingDown } from "lucide-react";

export function FeeBreakdown() {
    const currentFees = MOCK_DATA.fees;
    const feeHistory = MOCK_DATA.feeHistory;
    
    const totalChange = ((feeHistory[feeHistory.length - 1]?.total || 0) - (feeHistory[0]?.total || 0)) / (feeHistory[0]?.total || 1) * 100;
    const isPositive = totalChange >= 0;

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black tracking-tight uppercase">Fee Structure (7D)</h3>
                <div className={`flex items-center gap-1 px-2 py-1 rounded ${isPositive ? 'bg-profit/20 text-profit' : 'bg-loss/20 text-loss'}`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span className="font-mono text-xs font-bold">
                        {isPositive ? '+' : ''}{totalChange.toFixed(1)}%
                    </span>
                </div>
            </div>
            
            <div className="h-[160px] w-full mb-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={feeHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis 
                            dataKey="date" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#999', fontSize: 10, fontWeight: 'bold' }}
                        />
                        <YAxis 
                            hide
                            domain={['auto', 'auto']}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                            contentStyle={{ 
                                backgroundColor: '#1A1A1A', 
                                borderColor: '#333',
                                borderWidth: 2,
                                borderRadius: 0,
                                fontFamily: 'monospace'
                            }}
                            formatter={(value) => [`$${Number(value).toFixed(2)}`, '']}
                            labelFormatter={(label) => `Day: ${label}`}
                        />
                        <Bar 
                            dataKey="funding" 
                            stackId="a" 
                            fill="#8B5CF6" 
                            name="Funding" 
                            radius={[0, 0, 0, 0]}
                        />
                        <Bar 
                            dataKey="execution" 
                            stackId="a" 
                            fill="#f2b90d" 
                            name="Execution" 
                            radius={[0, 0, 0, 0]}
                        />
                        <Bar 
                            dataKey="slippage" 
                            stackId="a" 
                            fill="#EF4444" 
                            name="Slippage" 
                            radius={[0, 0, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center">
                <div className="border border-gray-800 p-2">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Funding</p>
                    <p className="font-mono font-bold text-sm">${currentFees.funding.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-1">
                        {((currentFees.funding / currentFees.total) * 100).toFixed(0)}%
                    </p>
                </div>
                <div className="border border-gray-800 p-2">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Execution</p>
                    <p className="font-mono font-bold text-sm">${currentFees.execution.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-1">
                        {((currentFees.execution / currentFees.total) * 100).toFixed(0)}%
                    </p>
                </div>
                <div className="border border-gray-800 p-2">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Slippage</p>
                    <p className="font-mono font-bold text-sm">${currentFees.slippage.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-1">
                        {((currentFees.slippage / currentFees.total) * 100).toFixed(0)}%
                    </p>
                </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-gray-800">
                <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400">Total Fees (30D)</span>
                    <span className="font-mono font-bold">${currentFees.total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}
