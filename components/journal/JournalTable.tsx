"use client";
import { useState, useCallback } from "react";
import { MOCK_DATA } from "@/lib/mock-data";
import { Search, Filter, Tag, Plus, Clock, TrendingUp, AlertCircle, Download } from "lucide-react";
import {
    calculateAverageDuration,
    calculateTotalVolume,
    filterTradesBySymbol,
    filterTradesByDateRange,
    getUniqueSymbols,
    formatDuration,
    formatCurrency
} from "@/lib/utils";
import { SymbolFilter } from "@/components/filters/SymbolFilter";
import { DateRangePicker } from "@/components/filters/DateRangePicker";
import { TradeData } from "@/lib/types";

// Input validation constants
const MAX_SEARCH_LENGTH = 100;
const INVALID_CHARS_REGEX = /[<>{}[\]\\]/g;

// Sanitize and validate search input
function sanitizeSearchInput(input: string): string {
    return input
        .slice(0, MAX_SEARCH_LENGTH)
        .replace(INVALID_CHARS_REGEX, '')
        .trim();
}

/**
 * Export trades to CSV format and trigger download
 */
function exportToCSV(trades: TradeData[], filename: string = 'trades_export.csv'): void {
    if (trades.length === 0) {
        alert('No trades to export');
        return;
    }

    // CSV headers
    const headers = ['Date', 'Pair', 'Side', 'Size', 'Entry', 'Exit', 'Fee', 'PnL', 'Duration (min)', 'Volume', 'Notes', 'Tags'];

    // Convert trades to CSV rows
    const rows = trades.map(trade => [
        trade.date,
        trade.pair,
        trade.side,
        trade.size,
        trade.entry.toString(),
        trade.exit.toString(),
        trade.fee.toString(),
        trade.pnl.toString(),
        trade.duration.toString(),
        trade.volume.toString(),
        `"${trade.notes.replace(/"/g, '""')}"`, // Escape quotes in notes
        `"${trade.tags.join(', ')}"` // Join tags
    ]);

    // Build CSV content
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    // Create blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

import { AddTradeModal } from "./AddTradeModal";

export function JournalTable() {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchError, setSearchError] = useState<string | null>(null);
    const [selectedSymbol, setSelectedSymbol] = useState("ALL");
    const [isExporting, setIsExporting] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [dateRange, setDateRange] = useState({
        start: new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        end: new Date()
    });

    // Validated search handler
    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;

        // Check for invalid characters
        if (INVALID_CHARS_REGEX.test(rawValue)) {
            setSearchError("Invalid characters detected");
            return;
        }

        // Check length
        if (rawValue.length > MAX_SEARCH_LENGTH) {
            setSearchError(`Max ${MAX_SEARCH_LENGTH} characters allowed`);
            return;
        }

        setSearchError(null);
        setSearchTerm(sanitizeSearchInput(rawValue));
    }, []);

    // Export handler
    const handleExport = useCallback((trades: TradeData[]) => {
        setIsExporting(true);
        try {
            const dateStr = new Date().toISOString().split('T')[0];
            exportToCSV(trades, `trades_${selectedSymbol}_${dateStr}.csv`);
        } finally {
            setTimeout(() => setIsExporting(false), 500);
        }
    }, [selectedSymbol]);

    // Apply all filters
    const filteredTrades = MOCK_DATA.trades.filter(trade => {
        // Symbol filter
        const symbolFiltered = selectedSymbol === 'ALL' || trade.pair.includes(selectedSymbol);

        // Date range filter
        const tradeDate = new Date(trade.date);
        const dateFiltered = tradeDate >= dateRange.start && tradeDate <= dateRange.end;

        // Search filter
        const searchFiltered =
            trade.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
            trade.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
            trade.notes.toLowerCase().includes(searchTerm.toLowerCase());

        return symbolFiltered && dateFiltered && searchFiltered;
    });

    const averageDuration = calculateAverageDuration(filteredTrades);
    const totalVolume = calculateTotalVolume(filteredTrades);
    const uniqueSymbols = getUniqueSymbols(MOCK_DATA.trades);

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal">
            {/* Stats Row */}
            <div className="flex flex-wrap gap-4 mb-6 p-4 bg-black/20 neobrutal-border">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                        <div className="text-xs text-gray-400 uppercase">Avg Duration</div>
                        <div className="font-mono font-bold text-lg">{formatDuration(averageDuration)}</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <div>
                        <div className="text-xs text-gray-400 uppercase">Total Volume</div>
                        <div className="font-mono font-bold text-lg">{formatCurrency(totalVolume)}</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    <div>
                        <div className="text-xs text-gray-400 uppercase">Trades Count</div>
                        <div className="font-mono font-bold text-lg">{filteredTrades.length}</div>
                    </div>
                </div>
            </div>

            {/* Filters Row */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div className="flex flex-wrap gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search pair, tag, or note..."
                            className={`w-full bg-black/20 border rounded-sm py-2 pl-9 pr-4 text-sm text-white focus:outline-none placeholder:text-gray-600 ${searchError ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-primary'
                                }`}
                            value={searchTerm}
                            onChange={handleSearchChange}
                            maxLength={MAX_SEARCH_LENGTH}
                        />
                        {searchError && (
                            <div className="absolute top-full left-0 mt-1 flex items-center gap-1 text-red-400 text-xs">
                                <AlertCircle className="w-3 h-3" />
                                <span>{searchError}</span>
                            </div>
                        )}
                    </div>

                    <SymbolFilter
                        selectedSymbol={selectedSymbol}
                        onSymbolChange={setSelectedSymbol}
                    />

                    <DateRangePicker
                        selectedRange={dateRange}
                        onRangeChange={setDateRange}
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <button
                        onClick={() => handleExport(filteredTrades)}
                        disabled={isExporting || filteredTrades.length === 0}
                        className={`flex items-center gap-2 px-3 py-2 border text-xs font-bold uppercase transition-all ${isExporting || filteredTrades.length === 0
                            ? 'bg-white/5 border-white/5 text-gray-500 cursor-not-allowed'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-primary'
                            }`}
                    >
                        <Download className={`w-3 h-3 ${isExporting ? 'animate-bounce' : ''}`} />
                        {isExporting ? 'Exporting...' : 'Export CSV'}
                    </button>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center gap-2 px-3 py-2 bg-primary text-black border-2 border-black text-xs font-bold uppercase hover:bg-primary-dark shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                    >
                        <Plus className="w-3 h-3" /> Add Trade
                    </button>
                </div>
            </div>


            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-border text-gray-500 text-xs uppercase tracking-wider">
                            <th className="pb-3 pl-2 font-black">Date</th>
                            <th className="pb-3 font-black">Pair</th>
                            <th className="pb-3 font-black">Side</th>
                            <th className="pb-3 text-right font-black">Entry</th>
                            <th className="pb-3 text-right font-black">Exit</th>
                            <th className="pb-3 text-right font-black">Duration</th>
                            <th className="pb-3 text-right font-black">Volume</th>
                            <th className="pb-3 text-right font-black">PnL</th>
                            <th className="pb-3 pl-4 font-black">Tags</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono text-sm">
                        {filteredTrades.map((trade) => (
                            <tr key={trade.id} className="group hover:bg-white/5 border-b border-white/5">
                                <td className="py-3 pl-2 text-gray-400 text-xs">{new Date(trade.date).toLocaleDateString()}</td>
                                <td className="py-3 font-bold">{trade.pair}</td>
                                <td className="py-3">
                                    <span className={`px-1.5 py-0.5 text-[10px] font-bold uppercase border ${trade.side === "LONG" ? "text-profit border-profit/30 bg-profit/10" : "text-loss border-loss/30 bg-loss/10"}`}>
                                        {trade.side}
                                    </span>
                                </td>
                                <td className="py-3 text-right">${trade.entry.toLocaleString()}</td>
                                <td className="py-3 text-right">${trade.exit.toLocaleString()}</td>
                                <td className="py-3 text-right text-gray-400">{formatDuration(trade.duration)}</td>
                                <td className="py-3 text-right text-gray-400">{formatCurrency(trade.volume)}</td>
                                <td className={`py-3 text-right font-bold ${trade.pnl > 0 ? "text-profit" : "text-loss"}`}>
                                    {trade.pnl > 0 ? "+" : ""}${trade.pnl}
                                </td>
                                <td className="py-3 pl-4">
                                    <div className="flex gap-1 flex-wrap">
                                        {trade.tags.map(tag => (
                                            <span key={tag} className="flex items-center gap-1 text-[10px] text-gray-400 bg-white/5 px-2 py-1 rounded-full border border-white/10">
                                                <Tag className="w-2 h-2" /> {tag.replace("#", "")}
                                            </span>
                                        ))}
                                        {trade.tags.length === 0 && (
                                            <button className="text-[10px] text-gray-600 hover:text-primary uppercase font-bold">+ Tag</button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Footer Stats */}
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-500">
                Showing {filteredTrades.length} of {MOCK_DATA.trades.length} trades •
                Symbol: {selectedSymbol === 'ALL' ? 'All' : selectedSymbol} •
                Date Range: {dateRange.start.toLocaleDateString()} - {dateRange.end.toLocaleDateString()}
            </div>

            {/* Add Trade Modal */}
            <AddTradeModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSave={(trade) => {
                    // In a real app, this would save to backend/state
                    console.log('New trade:', trade);
                    alert(`Trade saved! PnL: $${trade.pnl.toFixed(2)}`);
                }}
            />
        </div>
    );
}

