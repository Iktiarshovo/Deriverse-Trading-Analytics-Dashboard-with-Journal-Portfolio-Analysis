"use client";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Wallet, LogOut, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function WalletConnect() {
  const { publicKey, disconnect, connected } = useWallet();
  const [copied, setCopied] = useState(false);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const copyToClipboard = () => {
    if (publicKey) {
      navigator.clipboard.writeText(publicKey.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const viewOnExplorer = () => {
    if (publicKey) {
      window.open(`https://solscan.io/account/${publicKey.toString()}?cluster=devnet`, '_blank');
    }
  };

  if (connected && publicKey) {
    return (
      <div className="flex items-center gap-2">
        <div className="bg-green-500/10 border border-green-500/20 rounded-sm px-3 py-1.5 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs font-mono font-bold text-green-500">
            Connected
          </span>
        </div>
        
        <div className="relative group">
          <button
            onClick={copyToClipboard}
            className="bg-surface-dark neobrutal-border px-3 py-1.5 flex items-center gap-2 hover:bg-surface-dark/80 transition-colors"
          >
            <span className="font-mono text-sm font-bold">
              {formatAddress(publicKey.toString())}
            </span>
            <Copy className="w-3 h-3" />
          </button>
          
          {copied && (
            <div className="absolute top-full mt-1 left-0 bg-black text-white text-xs px-2 py-1 rounded-sm">
              Copied!
            </div>
          )}
        </div>

        <button
          onClick={viewOnExplorer}
          className="bg-surface-dark neobrutal-border p-1.5 hover:bg-surface-dark/80 transition-colors"
          title="View on Explorer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => disconnect()}
          className="bg-surface-dark neobrutal-border p-1.5 hover:bg-surface-dark/80 transition-colors text-red-400 hover:text-red-300"
          title="Disconnect"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="bg-red-500/10 border border-red-500/20 rounded-sm px-3 py-1.5 flex items-center gap-2">
        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
        <span className="text-xs font-mono font-bold text-red-500">
          Disconnected
        </span>
      </div>
      
      <div className="relative">
        <WalletMultiButton className="!bg-primary !text-black !font-bold !font-mono !border-2 !border-black !shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:!bg-primary-dark active:!translate-x-[1px] active:!translate-y-[1px] active:!shadow-none !transition-all">
          <div className="flex items-center gap-2">
            <Wallet className="w-3.5 h-3.5" />
            <span>Connect Wallet</span>
          </div>
        </WalletMultiButton>
      </div>
    </div>
  );
}