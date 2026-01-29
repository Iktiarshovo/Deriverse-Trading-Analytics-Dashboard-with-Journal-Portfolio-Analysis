const HOURS = ["00-04", "04-08", "08-12", "12-16", "16-20", "20-24"];

export function TimeAnalysis() {
    // Mock heatmap data: darker color = better PnL
    const heatmap = [
        {
            label: "PnL", data: [
                { val: 1, color: "bg-green-900" },
                { val: 2, color: "bg-green-700" },
                { val: 5, color: "bg-green-500" }, // Best (08-12)
                { val: 3, color: "bg-green-600" },
                { val: 0, color: "bg-red-500" },   // Loss (16-20)
                { val: 1, color: "bg-green-800" }
            ]
        }
    ];

    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal">
            <h3 className="text-lg font-black tracking-tight uppercase mb-4">Time-of-Day Performance</h3>
            <p className="text-xs text-gray-400 mb-4">Best Trading Session: <span className="text-primary font-bold">New York Open (08:00 - 12:00)</span></p>

            <div className="grid grid-cols-6 gap-1">
                {HOURS.map((h) => (
                    <div key={h} className="text-[10px] text-center text-gray-500 font-mono">{h}</div>
                ))}

                {heatmap[0].data.map((d, i) => (
                    <div
                        key={i}
                        className={`h-8 rounded-sm border border-black/20 ${d.color} hover:opacity-80 transition-opacity cursor-pointer`}
                        title={`Performance Score: ${d.val}`}
                    ></div>
                ))}
            </div>
            <div className="mt-2 text-center">
                <span className="text-[10px] uppercase font-bold text-gray-500">Global Session Heatmap</span>
            </div>
        </div>
    );
}
