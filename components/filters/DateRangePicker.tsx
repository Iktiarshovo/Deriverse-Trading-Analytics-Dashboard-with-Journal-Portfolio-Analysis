"use client";
import { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface DateRangePickerProps {
  selectedRange: {
    start: Date;
    end: Date;
  };
  onRangeChange: (range: { start: Date; end: Date }) => void;
}

const predefinedRanges = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
  { label: "1Y", days: 365 },
  { label: "All", days: 0 },
];

export function DateRangePicker({ selectedRange, onRangeChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handlePredefinedRange = (days: number) => {
    const end = new Date();
    const start = days > 0 ? new Date(end.getTime() - days * 24 * 60 * 60 * 1000) : new Date(0);
    onRangeChange({ start, end });
    setIsOpen(false);
  };

  const handleCustomRange = () => {
    // For now, we'll use a simple implementation
    // In a real app, you'd use a date picker library
    const start = new Date();
    start.setDate(start.getDate() - 30);
    const end = new Date();
    onRangeChange({ start, end });
    setIsOpen(false);
  };

  const formatDate = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-surface-dark neobrutal-border px-4 py-2 flex items-center gap-2 hover:bg-surface-dark/80 transition-colors"
      >
        <Calendar className="w-4 h-4" />
        <span className="font-mono font-bold">
          {formatDate(selectedRange.start)} - {formatDate(selectedRange.end)}
        </span>
        <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 bg-surface-dark neobrutal-border z-50 min-w-[220px] shadow-neobrutal">
            <div className="p-3 border-b border-gray-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Quick Ranges
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {predefinedRanges.map((range) => (
                  <button
                    key={range.label}
                    onClick={() => handlePredefinedRange(range.days)}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-center transition-colors font-mono text-sm"
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3">
              <button
                onClick={handleCustomRange}
                className="w-full px-3 py-2 bg-primary text-black font-bold text-center hover:bg-primary-dark transition-colors"
              >
                Custom Range
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Custom date picker coming soon
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
