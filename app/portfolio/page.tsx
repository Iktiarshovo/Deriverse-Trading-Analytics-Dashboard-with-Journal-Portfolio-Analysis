import { AssetAllocation } from "@/components/portfolio/AssetAllocation";
import { RiskMetrics } from "@/components/portfolio/RiskMetrics";
import { AssetList } from "@/components/portfolio/AssetList";

export default function PortfolioPage() {
    return (
        <div className="pb-24 md:pb-8 max-w-7xl mx-auto w-full">
            <div className="px-4 pt-6 pb-2 md:pt-8 md:pb-4">
                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Portfolio</h1>
                <p className="text-gray-400 font-mono text-sm">Risk Assessment & Asset Distribution</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
                <AssetAllocation />
                <RiskMetrics />
                <AssetList />
            </div>
        </div>
    );
}
