import { JournalTable } from "@/components/journal/JournalTable";

export default function JournalPage() {
    return (
        <div className="pb-24 md:pb-8 max-w-7xl mx-auto w-full">
            <div className="px-4 pt-6 pb-2 md:pt-8 md:pb-4">
                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Trading Journal</h1>
                <p className="text-gray-400 font-mono text-sm">Log, Tag, and Analyze your Psychology</p>
            </div>

            <div className="px-4">
                <JournalTable />
            </div>
        </div>
    );
}
