import { FeeBreakdown } from "@/components/analysis/FeeBreakdown";
import { OrderTypePerf } from "@/components/analysis/OrderTypePerf";
import { LongShortRatio } from "@/components/analysis/LongShortRatio";
import { TimeAnalysis } from "@/components/analysis/TimeAnalysis";

export default function AdvancedPage() {
    return (
        <div className="pb-24 md:pb-8 max-w-7xl mx-auto w-full">
            <div className="px-4 pt-6 pb-2 md:pt-8 md:pb-4">
                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Advanced Analysis</h1>
                <p className="text-gray-400 font-mono text-sm">Deep Dive: Fees, Orders, & Market Bias</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
                <div className="lg:col-span-2">
                    <FeeBreakdown />
                </div>
                <div className="lg:col-span-2">
                    <OrderTypePerf />
                </div>
                <div className="lg:col-span-2">
                    <LongShortRatio />
                </div>
                <div className="lg:col-span-2">
                    <TimeAnalysis />
                </div>
            </div>
        </div>
    );
}
