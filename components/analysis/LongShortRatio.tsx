
export function LongShortRatio() {
    return (
        <div className="bg-surface-dark neobrutal-border p-4 shadow-neobrutal">
            <h3 className="text-lg font-black tracking-tight uppercase mb-4">Long vs Short Bias</h3>

            <div className="space-y-6">
                {/* BTC */}
                <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                        <span className="text-profit">Long 62%</span>
                        <span className="text-white">BTC-PERP</span>
                        <span className="text-loss">Short 38%</span>
                    </div>
                    <div className="w-full h-4 bg-gray-800 flex rounded-sm overflow-hidden border border-black">
                        <div className="h-full bg-profit w-[62%]"></div>
                        <div className="h-full bg-loss flex-1"></div>
                    </div>
                </div>

                {/* ETH */}
                <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                        <span className="text-profit">Long 45%</span>
                        <span className="text-white">ETH-PERP</span>
                        <span className="text-loss">Short 55%</span>
                    </div>
                    <div className="w-full h-4 bg-gray-800 flex rounded-sm overflow-hidden border border-black">
                        <div className="h-full bg-profit w-[45%]"></div>
                        <div className="h-full bg-loss flex-1"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
