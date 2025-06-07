import React, { useState } from 'react';
import { X, Shield, CreditCard, Zap, Star, Crown } from 'lucide-react';

interface TokenPackage {
  id: string;
  tokens: number;
  price: number;
  bonus: number;
  popular?: boolean;
  bestValue?: boolean;
}

interface TokenPurchaseProps {
  onClose: () => void;
  onPurchaseComplete: (tokens: number) => void;
}

const TokenPurchase: React.FC<TokenPurchaseProps> = ({ onClose, onPurchaseComplete }) => {
  const [selectedPackage, setSelectedPackage] = useState<string>('medium');
  const [paymentMethod, setPaymentMethod] = useState<string>('card');
  const [processing, setProcessing] = useState(false);

  const packages: TokenPackage[] = [
    {
      id: 'small',
      tokens: 100,
      price: 9.99,
      bonus: 0
    },
    {
      id: 'medium',
      tokens: 250,
      price: 19.99,
      bonus: 25,
      popular: true
    },
    {
      id: 'large',
      tokens: 500,
      price: 34.99,
      bonus: 75
    },
    {
      id: 'mega',
      tokens: 1000,
      price: 59.99,
      bonus: 200,
      bestValue: true
    },
    {
      id: 'premium',
      tokens: 2500,
      price: 129.99,
      bonus: 750
    }
  ];

  const selectedPkg = packages.find(pkg => pkg.id === selectedPackage);

  const handlePurchase = async () => {
    if (!selectedPkg) return;
    
    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const totalTokens = selectedPkg.tokens + selectedPkg.bonus;
    onPurchaseComplete(totalTokens);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-pink-500/20">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Zap className="w-6 h-6 text-yellow-400" />
            <span>Purchase Tokens</span>
          </h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Token Packages */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-4">Choose Your Package</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`relative cursor-pointer rounded-xl p-4 border-2 transition-all hover:scale-105 ${
                    selectedPackage === pkg.id
                      ? 'border-pink-500 bg-pink-500/10'
                      : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                  }`}
                >
                  {/* Badges */}
                  {pkg.popular && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-pink-600 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        MOST POPULAR
                      </span>
                    </div>
                  )}
                  {pkg.bestValue && (
                    <div className="absolute -top-2 right-2">
                      <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                        <Crown className="w-3 h-3" />
                        <span>BEST VALUE</span>
                      </div>
                    </div>
                  )}

                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-1">{pkg.tokens.toLocaleString()}</div>
                    <div className="text-white/60 text-sm mb-2">Tokens</div>
                    {pkg.bonus > 0 && (
                      <div className="text-green-400 text-sm font-semibold mb-2">
                        +{pkg.bonus} Bonus Tokens!
                      </div>
                    )}
                    <div className="text-2xl font-bold text-pink-400">${pkg.price}</div>
                    {pkg.bonus > 0 && (
                      <div className="text-cyan-400 text-sm mt-1">
                        Total: {(pkg.tokens + pkg.bonus).toLocaleString()} tokens
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-4">Payment Method</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                onClick={() => setPaymentMethod('card')}
                className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-pink-500 bg-pink-500/10'
                    : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-6 h-6 text-white" />
                  <div>
                    <div className="text-white font-semibold">Credit/Debit Card</div>
                    <div className="text-white/60 text-sm">Visa, Mastercard, Amex</div>
                  </div>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('crypto')}
                className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                  paymentMethod === 'crypto'
                    ? 'border-pink-500 bg-pink-500/10'
                    : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">₿</div>
                  <div>
                    <div className="text-white font-semibold">Cryptocurrency</div>
                    <div className="text-white/60 text-sm">Bitcoin, Ethereum</div>
                  </div>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('paypal')}
                className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                  paymentMethod === 'paypal'
                    ? 'border-pink-500 bg-pink-500/10'
                    : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">P</div>
                  <div>
                    <div className="text-white font-semibold">PayPal</div>
                    <div className="text-white/60 text-sm">Secure payments</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          {selectedPkg && (
            <div className="bg-slate-700 rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-white">
                  <span>{selectedPkg.tokens.toLocaleString()} Tokens</span>
                  <span>${selectedPkg.price}</span>
                </div>
                {selectedPkg.bonus > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Bonus Tokens</span>
                    <span>+{selectedPkg.bonus} FREE</span>
                  </div>
                )}
                <div className="border-t border-slate-600 pt-2 mt-2">
                  <div className="flex justify-between text-white font-semibold text-lg">
                    <span>Total: {(selectedPkg.tokens + selectedPkg.bonus).toLocaleString()} Tokens</span>
                    <span>${selectedPkg.price}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Notice */}
          <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-semibold">Secure Payment</span>
            </div>
            <p className="text-white/80 text-sm">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your data.
            </p>
          </div>

          {/* Purchase Button */}
          <button
            onClick={handlePurchase}
            disabled={processing}
            className="w-full bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white py-4 rounded-xl font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span>Processing Payment...</span>
              </div>
            ) : (
              `Complete Purchase - $${selectedPkg?.price}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TokenPurchase;