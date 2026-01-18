
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import PricingCard from './components/PricingCard';
import SuccessView from './components/SuccessView';
import AdminDashboard from './components/AdminDashboard';
import UserDetailsForm from './components/UserDetailsForm';
import WalletModal from './components/WalletModal';
import AdminAuthGate from './components/AdminAuthGate';
import { PACKAGES } from './constants';
import { Package, AppState, SubscriptionRecord, VipLevel } from './types';
import { useMultiChainWallet } from './hooks/useMultiChainWallet';
import { useSecureRecords } from './hooks/useSecureRecords';
import { sanitizeInput, validateAddress } from './utils/security';
import { NetworkConfig, getTxExplorerUrl } from './config/networks';
import { processPayment, isWalletConfigured } from './services/payment';
import {
  ArrowRight,
  Loader2,
  Sparkles,
  ExternalLink,
  Shield,
  Layers,
  TrendingUp,
  Globe,
  Clock,
  DollarSign,
  BarChart3,
  Zap,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('LANDING');
  const [usdtBalance, setUsdtBalance] = useState<number>(0);
  const [currentVip, setCurrentVip] = useState<VipLevel>(VipLevel.NONE);
  const [subscribingPackage, setSubscribingPackage] = useState<Package | null>(null);
  const [isCollectingDetails, setIsCollectingDetails] = useState(false);
  const [currentUserDetails, setCurrentUserDetails] = useState<{ name: string; email: string; phone: string } | null>(null);
  const [txStep, setTxStep] = useState<0 | 1 | 2>(0);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<string>('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Use multi-chain wallet hook
  const wallet = useMultiChainWallet();

  // Use secure records hook
  const { records, saveRecord, error: recordsError, integrityValid } = useSecureRecords();

  // Set balance when wallet connects
  useEffect(() => {
    if (wallet.isConnected && wallet.address) {
      setUsdtBalance(125000); // Mock balance for demo
    } else {
      setUsdtBalance(0);
    }
  }, [wallet.isConnected, wallet.address]);

  // Continue subscription flow after wallet connects
  useEffect(() => {
    if (wallet.address && subscribingPackage && !isCollectingDetails && txStep === 0) {
      setIsCollectingDetails(true);
    }
  }, [wallet.address, subscribingPackage, isCollectingDetails, txStep]);

  const openWalletModal = useCallback(() => {
    setShowWalletModal(true);
  }, []);

  const handleWalletSelect = useCallback(async (walletId: string, network: NetworkConfig) => {
    setShowWalletModal(false);
    await wallet.connectWallet(walletId, network);
  }, [wallet]);

  const startSubscription = useCallback(async (pkg: Package) => {
    if (!wallet.address) {
      setSubscribingPackage(pkg);
      openWalletModal();
      return;
    }
    setSubscribingPackage(pkg);
    setIsCollectingDetails(true);
  }, [wallet.address, openWalletModal]);

  const handleDetailsSubmit = useCallback((details: { name: string; email: string; phone: string }) => {
    setCurrentUserDetails(details);
    setIsCollectingDetails(false);
    setTxStep(1);
  }, []);

  const handleProcessPayment = useCallback(async () => {
    if (!subscribingPackage || !wallet.address || !currentUserDetails || !wallet.network) return;

    // Validate wallet address (for EVM)
    if (wallet.network.walletType === 'evm' && !validateAddress(wallet.address)) {
      setPaymentError('Invalid wallet address');
      return;
    }

    // Check if receiving wallet is configured
    if (!isWalletConfigured(wallet.network.id)) {
      setPaymentError(`Payment not available for ${wallet.network.name}. Please contact support.`);
      return;
    }

    setIsProcessingPayment(true);
    setPaymentError(null);
    setPaymentStatus('Initiating payment...');

    try {
      const result = await processPayment(
        wallet.address,
        subscribingPackage.price,
        wallet.network,
        (status) => setPaymentStatus(status)
      );

      if (result.success && result.txHash) {
        setLastTxHash(result.txHash);
        setPaymentStatus('Payment confirmed!');

        // Save subscription record with real tx hash
        const newRecord: SubscriptionRecord = {
          id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 11),
          userAddress: wallet.address!,
          userName: sanitizeInput(currentUserDetails.name),
          userEmail: sanitizeInput(currentUserDetails.email),
          userPhone: sanitizeInput(currentUserDetails.phone),
          packageName: subscribingPackage.name,
          amount: subscribingPackage.price,
          timestamp: Date.now(),
          txHash: result.txHash,
          network: wallet.network!.id
        };

        const saved = await saveRecord(newRecord);
        if (saved) {
          setUsdtBalance(prev => prev - subscribingPackage.price);
          setCurrentVip(subscribingPackage.level);
          setTxStep(0);
          setIsProcessingPayment(false);
          setAppState('SUCCESS');
        }
      } else {
        setPaymentError(result.error || 'Payment failed');
        setIsProcessingPayment(false);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Payment failed';
      setPaymentError(errorMessage);
      setIsProcessingPayment(false);
    }
  }, [subscribingPackage, wallet.address, wallet.network, currentUserDetails, saveRecord]);

  const handleCancelPayment = useCallback(() => {
    setTxStep(0);
    setSubscribingPackage(null);
    setCurrentUserDetails(null);
    setPaymentStatus('');
    setPaymentError(null);
    setIsProcessingPayment(false);
  }, []);

  const handleAdminVerify = useCallback(async () => {
    return await wallet.verifyAdminAccess();
  }, [wallet]);

  return (
    <div className="min-h-screen grid-bg relative text-white selection:bg-[#3ECDB4] selection:text-black">
      <Header
        address={wallet.address}
        network={wallet.network}
        onConnect={openWalletModal}
        onSetState={setAppState}
        currentState={appState}
        isAdmin={wallet.isAdmin}
      />

      <main className="pt-24">
        {/* Data Integrity Warning */}
        {!integrityValid && (
          <div className="max-w-7xl mx-auto px-6 mb-4">
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-400">Data Integrity Warning</p>
                  <p className="text-xs text-yellow-400/80 mt-1">
                    Stored data failed integrity verification. Some records may have been modified externally.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Records Error */}
        {recordsError && (
          <div className="max-w-7xl mx-auto px-6 mb-4">
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-400">Error</p>
                  <p className="text-xs text-red-400/80 mt-1">{recordsError}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Error */}
        {wallet.error && (
          <div className="max-w-7xl mx-auto px-6 mb-4">
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-400">Wallet Error</p>
                  <p className="text-xs text-red-400/80 mt-1">{wallet.error}</p>
                </div>
                <button
                  onClick={wallet.clearError}
                  className="ml-auto text-red-400 hover:text-red-300 text-xs"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {appState === 'LANDING' && (
          <LandingHero
            onViewPackages={() => setAppState('DASHBOARD')}
            onVisitWebsite={() => window.open('https://predix.io/', '_blank')}
          />
        )}

        {appState === 'DASHBOARD' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            {/* Header Section */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F05A5A]/10 border border-[#F05A5A]/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#F05A5A] animate-pulse"></span>
                <span className="text-[#F05A5A] text-xs font-semibold uppercase tracking-wider">Partner Program</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                Become a Partner
              </h2>
              <p className="text-[#6B6B73] text-lg max-w-2xl mx-auto">
                Join the PrediX Partner Program. Earn affiliate commissions, receive free tokens at TGE, and get rebates on your trades.
              </p>
            </div>

            {/* Wallet Info Card */}
            <div className="max-w-lg mx-auto mb-16">
              <div
                className="p-6 rounded-xl"
                style={{
                  background: 'linear-gradient(180deg, rgba(62, 205, 180, 0.05) 0%, #121214 100%)',
                  borderTop: '2px solid #3ECDB4',
                }}
              >
                {wallet.address && wallet.network ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#6B6B73] uppercase tracking-wider mb-1">Balance</p>
                      <p className="text-3xl font-bold text-white">
                        {usdtBalance.toLocaleString()} <span className="text-[#3ECDB4] text-lg">USDT</span>
                      </p>
                      <p className="text-xs mt-2 font-medium" style={{ color: wallet.network.color }}>
                        {wallet.network.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#6B6B73] uppercase tracking-wider mb-1">Status</p>
                      <p className="text-lg font-semibold text-white">
                        {currentVip === VipLevel.NONE ? 'Not a Partner' : PACKAGES.find(p => p.level === currentVip)?.name}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-[#6B6B73] text-sm mb-3">Connect your wallet to get started</p>
                    <button
                      onClick={openWalletModal}
                      className="px-6 py-3 bg-[#3ECDB4] text-[#0A0A0C] font-semibold text-sm rounded-lg transition-all hover:bg-[#35b89f]"
                    >
                      Connect Wallet
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
              {PACKAGES.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  onSubscribe={startSubscription}
                  disabled={currentVip >= pkg.level}
                />
              ))}
            </div>

            {/* Supported Networks */}
            <div className="text-center">
              <p className="text-xs text-[#6B6B73] uppercase tracking-wider mb-4">Payment Networks</p>
              <div className="flex items-center justify-center gap-4">
                <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
                  <span className="text-sm text-[#9945FF] font-medium">Solana</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
                  <span className="text-sm text-[#627EEA] font-medium">Ethereum</span>
                </div>
                <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
                  <span className="text-sm text-[#F3BA2F] font-medium">BSC</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {appState === 'SUCCESS' && subscribingPackage && (
          <SuccessView
            pkg={subscribingPackage}
            txHash={lastTxHash}
            network={wallet.network}
            onReturn={() => {
              setAppState('DASHBOARD');
              setLastTxHash(null);
              setSubscribingPackage(null);
            }}
          />
        )}

        {appState === 'ADMIN' && (
          <AdminAuthGate
            isAdmin={wallet.isAdmin}
            isAdminVerified={wallet.isAdminVerified}
            isLoading={wallet.isLoading}
            error={wallet.error}
            onVerify={handleAdminVerify}
            onGoBack={() => setAppState('LANDING')}
          >
            <AdminDashboard records={records} />
          </AdminAuthGate>
        )}
      </main>

      {/* Overlays */}
      {isCollectingDetails && subscribingPackage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <UserDetailsForm
            price={subscribingPackage.price}
            onSubmit={handleDetailsSubmit}
            onCancel={() => {
              setIsCollectingDetails(false);
              setSubscribingPackage(null);
            }}
          />
        </div>
      )}

      {txStep > 0 && subscribingPackage && wallet.network && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
          <div
            className="relative w-full max-w-md rounded-xl p-8 shadow-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, rgba(62, 205, 180, 0.05) 0%, #121214 100%)',
            }}
          >
            {/* Top border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#3ECDB4]" />

            {/* Close button */}
            {!isProcessingPayment && (
              <button
                onClick={handleCancelPayment}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-[#1A1A1E] border border-[#242428] flex items-center justify-center text-[#6B6B73] hover:text-white hover:border-[#3ECDB4]/30 transition-all"
              >
                ✕
              </button>
            )}

            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-white mb-2">
                {isProcessingPayment ? 'Processing Payment' : 'Confirm Payment'}
              </h3>
              <p className="text-[#6B6B73] text-sm">
                Paying {subscribingPackage.price.toLocaleString()} USDT on {wallet.network.name}
              </p>
            </div>

            {/* Payment Details */}
            <div className="bg-[#0A0A0C] rounded-lg p-4 mb-6 border border-[#1A1A1E]">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-[#6B6B73]">Package</span>
                <span className="text-sm text-white font-semibold">{subscribingPackage.name}</span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-[#6B6B73]">Network</span>
                <span className="text-sm font-semibold" style={{ color: wallet.network.color }}>
                  {wallet.network.name}
                </span>
              </div>
              <div className="h-px w-full bg-[#1A1A1E] my-3" />
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6B6B73]">Total</span>
                <span className="text-lg text-white font-bold">{subscribingPackage.price.toLocaleString()} <span className="text-[#3ECDB4]">USDT</span></span>
              </div>
            </div>

            {/* Payment Status */}
            {isProcessingPayment && (
              <div className="mb-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Loader2 className="animate-spin text-[#3ECDB4]" size={24} />
                  <span className="text-sm text-white">{paymentStatus || 'Processing...'}</span>
                </div>
                <div className="w-full bg-[#1A1A1E] rounded-full h-1.5">
                  <div className="bg-[#3ECDB4] h-1.5 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {paymentError && (
              <div className="mb-6 p-4 rounded-lg bg-[#F05A5A]/10 border border-[#F05A5A]/20">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={18} className="text-[#F05A5A] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#F05A5A]">{paymentError}</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {!isProcessingPayment && (
              <div className="space-y-3">
                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessingPayment}
                  className="w-full py-4 bg-[#3ECDB4] text-[#0A0A0C] text-sm font-semibold rounded-lg hover:bg-[#35b89f] hover:shadow-[0_0_20px_rgba(62,205,180,0.3)] transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Confirm Payment
                </button>
                <button
                  onClick={handleCancelPayment}
                  className="w-full py-3 bg-transparent border border-[#242428] text-[#A0A0A8] text-sm font-medium rounded-lg hover:bg-[#1A1A1E] hover:text-white transition-all"
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Processing Info */}
            {isProcessingPayment && (
              <p className="text-center text-xs text-[#6B6B73] mt-4">
                Please confirm the transaction in your wallet. Do not close this window.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Wallet Modal */}
      <WalletModal
        isOpen={showWalletModal}
        onClose={() => setShowWalletModal(false)}
        onSelectWallet={handleWalletSelect}
      />
    </div>
  );
};

const LandingHero: React.FC<{ onViewPackages: () => void; onVisitWebsite: () => void }> = ({ onViewPackages, onVisitWebsite }) => (
  <div className="relative">
    {/* Hero Section */}
    <div className="max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
      {/* Badge */}
      <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F05A5A]/10 border border-[#F05A5A]/20">
        <span className="w-2 h-2 rounded-full bg-[#F05A5A] animate-pulse"></span>
        <span className="text-[#F05A5A] text-xs font-semibold uppercase tracking-wider">Live on Solana</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]">
        <span className="text-white">The Future of</span>
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3ECDB4] via-[#4CC9F0] to-[#3ECDB4]">
          Predictions
        </span>
      </h1>

      {/* Subheading */}
      <p className="max-w-2xl text-[#6B6B73] text-lg md:text-xl mb-4 leading-relaxed">
        The world's first decentralized esports and sports trading & prediction market
      </p>

      {/* Tagline */}
      <p className="text-[#A0A0A8] text-sm mb-12 font-medium tracking-wide">
        By the community. For the community.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onViewPackages}
          className="group px-10 py-4 bg-[#3ECDB4] text-[#0A0A0C] font-semibold text-sm rounded-lg flex items-center justify-center gap-2 transition-all hover:bg-[#35b89f] hover:shadow-[0_0_30px_rgba(62,205,180,0.3)] active:scale-95"
        >
          Become a Partner
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          onClick={onVisitWebsite}
          className="px-10 py-4 bg-transparent border border-[#242428] text-white font-semibold text-sm rounded-lg transition-all hover:bg-[#1A1A1E] hover:border-[#3ECDB4]/30 flex items-center justify-center gap-2 active:scale-95"
        >
          Launch App
          <ExternalLink size={18} />
        </button>
      </div>

      {/* Supported Networks Badge */}
      <div className="mt-16 flex flex-col items-center gap-4">
        <span className="text-xs text-[#6B6B73] uppercase tracking-wider">Supported Networks</span>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
            <span className="text-sm text-[#9945FF] font-medium">Solana</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
            <span className="text-sm text-[#627EEA] font-medium">Ethereum</span>
          </div>
          <div className="px-4 py-2 rounded-lg bg-[#1A1A1E] border border-[#242428]">
            <span className="text-sm text-[#F3BA2F] font-medium">BSC</span>
          </div>
        </div>
      </div>
    </div>

    {/* Features Section */}
    <div className="max-w-7xl mx-auto px-6 py-24 border-t border-[#1A1A1E]">
      <div className="text-center mb-16">
        <p className="text-[#3ECDB4] text-xs font-semibold uppercase tracking-widest mb-4">Why PrediX</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Built Different</h2>
        <p className="text-[#6B6B73] text-lg max-w-2xl mx-auto">
          A truly decentralized prediction exchange where the community drives value
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <FeatureCard
          icon={<Globe size={20} />}
          title="Decentralized"
          description="Community-powered prediction exchange without centralized gatekeepers"
          color="#F05A5A"
        />
        <FeatureCard
          icon={<Layers size={20} />}
          title="User-Created Markets"
          description="Create and trade your own prediction markets as an active participant"
          color="#4CC9F0"
        />
        <FeatureCard
          icon={<TrendingUp size={20} />}
          title="Financial Assets"
          description="Prediction outcomes trade like assets with dynamic pricing"
          color="#3ECDB4"
        />
        <FeatureCard
          icon={<Shield size={20} />}
          title="On-Chain Settlement"
          description="All transactions happen on-chain for complete transparency"
          color="#F05A5A"
        />
        <FeatureCard
          icon={<DollarSign size={20} />}
          title="Fair Economics"
          description="Revenue sharing designed to benefit users, not the platform"
          color="#4CC9F0"
        />
        <FeatureCard
          icon={<Zap size={20} />}
          title="Infrastructure Only"
          description="PrediX is infrastructure—the platform belongs to the community"
          color="#3ECDB4"
        />
      </div>
    </div>

    {/* Footer */}
    <footer className="border-t border-white/5 mt-12 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Social */}
          <div className="col-span-2 md:col-span-1">
            <img src="/logo.png" alt="predix" className="h-8 w-auto mb-6" />
            <div className="flex items-center gap-4">
              <a href="https://x.com/predix" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-[#121214] border border-white/10 flex items-center justify-center text-[#A0A0A8] hover:text-white hover:border-white/20 transition-all">
                <i className="fab fa-x-twitter"></i>
              </a>
              <a href="https://discord.gg/predix" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-[#121214] border border-white/10 flex items-center justify-center text-[#A0A0A8] hover:text-white hover:border-white/20 transition-all">
                <i className="fab fa-discord"></i>
              </a>
              <a href="https://t.me/predix" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-[#121214] border border-white/10 flex items-center justify-center text-[#A0A0A8] hover:text-white hover:border-white/20 transition-all">
                <i className="fab fa-telegram"></i>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="https://predix.io" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Launch App</a></li>
              <li><a href="https://predix.io/markets" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Explore Markets</a></li>
              <li><a href="https://predix.io/create" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Create Market</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="https://docs.predix.io/" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Documentation</a></li>
              <li><a href="https://docs.predix.io/api" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">API Reference</a></li>
              <li><a href="https://github.com/predix" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">GitHub</a></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">About</h4>
            <ul className="space-y-3">
              <li><a href="https://predix.io/about" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">About PrediX</a></li>
              <li><a href="https://predix.io/privacy" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="https://predix.io/terms" target="_blank" rel="noopener noreferrer" className="text-[#A0A0A8] hover:text-white text-sm transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5">
          <p className="text-[#A0A0A8] text-sm">© 2026 PrediX. All rights reserved.</p>
        </div>
      </div>
    </footer>

    {/* Decorative blur elements */}
    <div className="absolute -z-10 top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
      <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-[#3ECDB4]/8 rounded-full blur-[150px]"></div>
      <div className="absolute top-[30%] right-[5%] w-80 h-80 bg-[#3ECDB4]/5 rounded-full blur-[120px]"></div>
    </div>
  </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color?: string }> = ({ icon, title, description, color = '#3ECDB4' }) => (
  <div
    className="p-5 rounded-xl transition-all duration-300 group hover:translate-y-[-2px]"
    style={{
      background: `linear-gradient(180deg, ${color}08 0%, #121214 100%)`,
      borderTop: `2px solid ${color}`,
    }}
  >
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors"
      style={{ backgroundColor: `${color}15`, color: color }}
    >
      {icon}
    </div>
    <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
    <p className="text-sm text-[#6B6B73] leading-relaxed">{description}</p>
  </div>
);

export default App;
