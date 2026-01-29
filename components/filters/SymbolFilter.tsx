"use client";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getUniqueSymbols } from "@/lib/utils";
import { MOCK_DATA } from "@/lib/mock-data";
import { useState } from "react";

interface SymbolFilterProps {
  selectedSymbol: string;
  onSymbolChange: (symbol: string) => void;
}

export function SymbolFilter({ selectedSymbol, onSymbolChange }: SymbolFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const symbols = getUniqueSymbols(MOCK_DATA.trades);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-surface-dark neobrutal-border px-4 py-2 flex items-center gap-2 hover:bg-surface-dark/80 transition-colors"
      >
        <span className="font-mono font-bold">
          {selectedSymbol === 'ALL' ? 'All Symbols' : selectedSymbol}
        </span>
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 bg-surface-dark neobrutal-border z-50 min-w-[180px] shadow-neobrutal">
            {symbols.map((symbol) => (
              <button
                key={symbol}
                onClick={() => {
                  onSymbolChange(symbol);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full px-4 py-2 text-left hover:bg-white/5 transition-colors",
                  selectedSymbol === symbol && "bg-primary text-black font-bold"
                )}
              >
                <span className="font-mono">
                  {symbol === 'ALL' ? 'All Symbols' : symbol}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}