
import React from 'react';
import { Package, VipLevel } from '../types';
import { Check, Gift, Coins, PercentCircle, Sparkles } from 'lucide-react';

interface PricingCardProps {
  pkg: Package;
  onSubscribe: (pkg: Package) => void;
  disabled?: boolean;
}

// Color schemes based on level
const getLevelColors = (level: VipLevel, isFeatured: boolean) => {
  if (isFeatured) {
    return {
      border: '#3ECDB4',
      accent: '#3ECDB4',
      gradient: 'linear-gradient(180deg, rgba(62, 205, 180, 0.08) 0%, #121214 100%)',
      shadow: '0 0 40px rgba(62, 205, 180, 0.15)',
    };
  }
  switch (level) {
    case VipLevel.BRONZE:
      return {
        border: '#F05A5A',
        accent: '#F05A5A',
        gradient: 'linear-gradient(180deg, rgba(240, 90, 90, 0.08) 0%, #121214 100%)',
        shadow: 'none',
      };
    case VipLevel.SILVER:
      return {
        border: '#4CC9F0',
        accent: '#4CC9F0',
        gradient: 'linear-gradient(180deg, rgba(76, 201, 240, 0.08) 0%, #121214 100%)',
        shadow: 'none',
      };
    default:
      return {
        border: '#3ECDB4',
        accent: '#3ECDB4',
        gradient: 'linear-gradient(180deg, rgba(62, 205, 180, 0.08) 0%, #121214 100%)',
        shadow: '0 0 40px rgba(62, 205, 180, 0.15)',
      };
  }
};

const PricingCard: React.FC<PricingCardProps> = ({ pkg, onSubscribe, disabled }) => {
  const isFeatured = pkg.featured;
  const colors = getLevelColors(pkg.level, !!isFeatured);

  return (
    <div
      className="relative flex flex-col rounded-xl transition-all duration-300 overflow-hidden hover:translate-y-[-4px]"
      style={{
        background: colors.gradient,
        boxShadow: colors.shadow,
      }}
    >
      {/* Colored Top Border */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: colors.border }}
      />

      <div className="p-6 flex flex-col flex-grow">
        {isFeatured && (
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ backgroundColor: `${colors.accent}20`, color: colors.accent }}
          >
            BEST VALUE
          </div>
        )}

        {/* Package Name */}
        <div className="mb-6 pt-2">
          <h3
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: colors.accent }}
          >
            {pkg.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-white">
              {(pkg.price / 1000).toLocaleString()}K
            </span>
            <span className="text-[#6B6B73] text-sm font-medium">USDT</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10 mb-6" />

        {/* Features */}
        <div className="space-y-4 mb-6 flex-grow">
          <Feature
            icon={<PercentCircle size={14} />}
            label="Affiliate Commission"
            value={pkg.affiliateFee}
            accentColor={colors.accent}
          />
          <Feature
            icon={<Gift size={14} />}
            label="Free Tokens at TGE"
            value={pkg.freeToken}
            accentColor={colors.accent}
          />
          <Feature
            icon={<Coins size={14} />}
            label="Trade Rebate"
            value={pkg.rebate}
            accentColor={colors.accent}
          />
          <Feature
            icon={<Sparkles size={14} />}
            label="Early Point Earnings"
            value="Enabled"
            accentColor={colors.accent}
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-1.5 w-full bg-[#1A1A1E] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: pkg.level === VipLevel.BRONZE ? '33%' : pkg.level === VipLevel.SILVER ? '66%' : '100%',
                backgroundColor: colors.accent,
              }}
            />
          </div>
        </div>

        {/* Subscribe Button */}
        <button
          disabled={disabled}
          onClick={() => onSubscribe(pkg)}
          className="w-full py-4 rounded-lg font-semibold text-sm transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: isFeatured ? colors.accent : 'transparent',
            color: isFeatured ? '#0A0A0C' : colors.accent,
            border: isFeatured ? 'none' : `1px solid ${colors.accent}`,
          }}
        >
          {disabled ? 'Current Plan' : 'Become a Partner'}
        </button>
      </div>
    </div>
  );
};

const Feature: React.FC<{ icon: React.ReactNode; label: string; value: string; accentColor: string }> = ({ icon, label, value, accentColor }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div
        className="w-6 h-6 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
      >
        {icon}
      </div>
      <span className="text-sm text-[#A0A0A8]">{label}</span>
    </div>
    <span className="text-sm font-semibold text-white">{value}</span>
  </div>
);

export default PricingCard;
