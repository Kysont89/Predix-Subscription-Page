
import React from 'react';
import { Package } from '../types';
import { NetworkConfig, getTxExplorerUrl } from '../config/networks';
import { ExternalLink, CheckCircle2, ArrowRight, Copy, Check } from 'lucide-react';

interface SuccessViewProps {
  pkg: Package;
  txHash?: string | null;
  network?: NetworkConfig | null;
  onReturn: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ pkg, txHash, network, onReturn }) => {
  const [copied, setCopied] = React.useState(false);

  const copyTxHash = () => {
    if (txHash) {
      navigator.clipboard.writeText(txHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const openExplorer = () => {
    if (txHash && network) {
      window.open(getTxExplorerUrl(network.id, txHash), '_blank');
    }
  };

  const formatTxHash = (hash: string) => {
    if (hash.length > 20) {
      return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
    }
    return hash;
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-24 flex flex-col items-center text-center">
      {/* Success Icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(180deg, rgba(62, 205, 180, 0.2) 0%, rgba(62, 205, 180, 0.05) 100%)' }}>
          <CheckCircle2 size={48} className="text-[#3ECDB4]" />
        </div>
      </div>

      {/* Success Message */}
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">Welcome to PrediX!</h2>
      <p className="text-[#6B6B73] text-lg mb-8">Your partner membership is now active</p>

      {/* Transaction Info */}
      {txHash && network && (
        <div className="w-full bg-[#0A0A0C] border border-[#1A1A1E] p-4 rounded-xl mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-[#6B6B73] uppercase tracking-wider">Transaction Hash</span>
            <span className="text-xs px-2 py-1 rounded-md font-medium" style={{
              backgroundColor: `${network.color}15`,
              color: network.color
            }}>
              {network.shortName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <code className="text-sm text-white font-mono">{formatTxHash(txHash)}</code>
            <div className="flex items-center gap-2">
              <button
                onClick={copyTxHash}
                className="p-2 rounded-lg bg-[#1A1A1E] border border-[#242428] text-[#6B6B73] hover:text-white hover:border-[#3ECDB4]/30 transition-all"
                title="Copy transaction hash"
              >
                {copied ? <Check size={14} className="text-[#3ECDB4]" /> : <Copy size={14} />}
              </button>
              <button
                onClick={openExplorer}
                className="p-2 rounded-lg bg-[#1A1A1E] border border-[#242428] text-[#6B6B73] hover:text-white hover:border-[#3ECDB4]/30 transition-all"
                title="View on explorer"
              >
                <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Package Details Card */}
      <div
        className="w-full p-8 rounded-xl mb-10 overflow-hidden relative"
        style={{
          background: 'linear-gradient(180deg, rgba(62, 205, 180, 0.08) 0%, #121214 100%)',
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#3ECDB4]" />
        <p className="text-xs text-[#3ECDB4] uppercase tracking-widest font-semibold mb-3">Your Partner Tier</p>
        <h3 className="text-2xl font-bold text-white mb-8">{pkg.name}</h3>

        <div className="grid grid-cols-3 gap-6">
          <Stat label="Affiliate Fee" value={pkg.affiliateFee} />
          <Stat label="Free Tokens" value={pkg.freeToken} />
          <Stat label="Trade Rebate" value={pkg.rebate} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button
          onClick={() => window.open('https://predix.io', '_blank')}
          className="flex-1 px-6 py-4 bg-[#3ECDB4] text-[#0A0A0C] font-semibold text-sm rounded-lg flex items-center justify-center gap-2 transition-all hover:bg-[#35b89f] hover:shadow-[0_0_20px_rgba(62,205,180,0.3)] active:scale-95"
        >
          Launch App
          <ExternalLink size={16} />
        </button>
        <button
          onClick={onReturn}
          className="flex-1 px-6 py-4 bg-transparent border border-[#242428] text-white font-semibold text-sm rounded-lg transition-all hover:bg-[#1A1A1E] active:scale-95"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="text-center">
    <p className="text-xs text-[#6B6B73] uppercase tracking-wider mb-2">{label}</p>
    <p className="text-xl font-bold text-white">{value}</p>
  </div>
);

export default SuccessView;
