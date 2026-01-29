import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
    size?: "sm" | "md" | "lg";
    text?: string;
    className?: string;
}

const sizeMap = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
};

/**
 * Reusable loading spinner component with optional text
 */
export function LoadingSpinner({ size = "md", text, className = "" }: LoadingSpinnerProps) {
    return (
        <div className={`flex items-center justify-center gap-3 ${className}`}>
            <Loader2 className={`${sizeMap[size]} animate-spin text-primary`} />
            {text && <span className="text-gray-400 font-mono text-sm">{text}</span>}
        </div>
    );
}

interface LoadingCardProps {
    title?: string;
    height?: string;
}

/**
 * Loading skeleton card for async content
 */
export function LoadingCard({ title = "Loading...", height = "h-[200px]" }: LoadingCardProps) {
    return (
        <div className={`bg-surface-dark neobrutal-border p-4 ${height} flex flex-col items-center justify-center gap-4`}>
            <div className="flex flex-col items-center gap-3">
                <div className="relative">
                    <div className="w-12 h-12 border-4 border-white/10 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <span className="text-gray-400 font-mono text-sm animate-pulse">{title}</span>
            </div>
        </div>
    );
}

/**
 * Skeleton loader for table rows
 */
export function TableRowSkeleton({ columns = 8 }: { columns?: number }) {
    return (
        <tr className="border-b border-white/5 animate-pulse">
            {Array.from({ length: columns }).map((_, i) => (
                <td key={i} className="py-3 px-2">
                    <div className="h-4 bg-white/5 rounded w-full"></div>
                </td>
            ))}
        </tr>
    );
}

/**
 * Full page loading overlay
 */
export function FullPageLoader({ text = "Loading..." }: { text?: string }) {
    return (
        <div className="fixed inset-0 bg-background-dark/90 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-white/10 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <span className="text-white font-bold text-lg">{text}</span>
                <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
            </div>
        </div>
    );
}
