import React, { useState } from 'react';
import { Crown, Check, Star, Zap, Shield, Eye, Download, MessageCircle, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PremiumPage: React.FC = () => {
  const { currentUser, setCurrentUser, setCurrentPage } = useApp();
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [isUpgrading, setIsUpgrading] = useState(false);

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly Premium',
      price: 19.99,
      period: 'month',
      originalPrice: 24.99,
      savings: 20,
      popular: false
    },
    {
      id: 'quarterly',
      name: 'Quarterly Premium',
      price: 49.99,
      period: '3 months',
      originalPrice: 74.97,
      savings: 33,
      popular: true
    },
    {
      id: 'yearly',
      name: 'Yearly Premium',
      price: 149.99,
      period: 'year',
      originalPrice: 299.88,
      savings: 50,
      popular: false
    }
  ];

  const features = [
    {
      icon: Crown,
      title: 'Unlimited Premium Content',
      description: 'Access to all premium videos, photo sets, and exclusive content',
      premium: true
    },
    {
      icon: Eye,
      title: '4K Ultra HD Streaming',
      description: 'Watch content in the highest quality available',
      premium: true
    },
    {
      icon: Download,
      title: 'Download for Offline',
      description: 'Download content to watch anytime, anywhere',
      premium: true
    },
    {
      icon: MessageCircle,
      title: 'Priority Support',
      description: '24/7 premium customer support with faster response times',
      premium: true
    },
    {
      icon: Zap,
      title: 'Early Access',
      description: 'Get first access to new releases and exclusive premieres',
      premium: true
    },
    {
      icon: Shield,
      title: 'Ad-Free Experience',
      description: 'Enjoy content without any interruptions or advertisements',
      premium: true
    },
    {
      icon: Star,
      title: 'Exclusive Live Shows',
      description: 'Access to premium-only live streams and events',
      premium: true
    },
    {
      icon: Sparkles,
      title: 'Special Creator Content',
      description: 'Behind-the-scenes content and creator exclusives',
      premium: true
    }
  ];

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        isPremium: true
      });
    }
    
    setIsUpgrading(false);
    setCurrentPage('home');
  };

  if (currentUser?.isPremium) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Crown className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">You're Already Premium!</h2>
          <p className="text-white/70 mb-6">
            Thank you for being a premium member. Enjoy all the exclusive benefits and content.
          </p>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
          >
            Continue Browsing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Crown className="w-16 h-16 text-yellow-400" />
            <h1 className="text-5xl font-bold text-white">Premium</h1>
          </div>
          <p className="text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
            Unlock the ultimate adult entertainment experience with exclusive content, 4K streaming, and premium features
          </p>
          <div className="bg-gradient-to-r from-yellow-900/30 via-yellow-800/30 to-yellow-700/30 border border-yellow-500/20 rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-yellow-400 font-semibold text-lg">
              ⚡ Limited Time: Save up to 50% on yearly plans!
            </p>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative cursor-pointer rounded-2xl p-8 border-2 transition-all hover:scale-105 ${
                  selectedPlan === plan.id
                    ? 'border-yellow-500 bg-gradient-to-b from-yellow-900/20 to-yellow-800/20'
                    : 'border-slate-600 bg-slate-800 hover:border-slate-500'
                } ${plan.popular ? 'ring-2 ring-yellow-400' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-yellow-400 mb-2">
                      ${plan.price}
                    </div>
                    <div className="text-white/60">per {plan.period}</div>
                    
                    {plan.savings > 0 && (
                      <div className="mt-3">
                        <span className="text-slate-400 line-through text-lg">${plan.originalPrice}</span>
                        <span className="ml-2 bg-green-600 text-white px-2 py-1 rounded-full text-sm font-semibold">
                          Save {plan.savings}%
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="text-white/80 text-sm">
                    {plan.id === 'yearly' && 'Best Value - '}
                    {plan.id === 'quarterly' && 'Great Savings - '}
                    Billed {plan.period === 'month' ? 'monthly' : plan.period === '3 months' ? 'quarterly' : 'annually'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Premium Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-colors">
                <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{feature.title}</h3>
                <p className="text-white/60 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Free vs Premium</h2>
          <div className="bg-slate-800 rounded-2xl overflow-hidden max-w-4xl mx-auto">
            <div className="grid grid-cols-3 gap-px bg-slate-700">
              {/* Header */}
              <div className="bg-slate-800 p-6">
                <h3 className="text-white font-bold text-lg">Features</h3>
              </div>
              <div className="bg-slate-800 p-6 text-center">
                <h3 className="text-white font-bold text-lg">Free</h3>
              </div>
              <div className="bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 border border-yellow-500/20 p-6 text-center">
                <h3 className="text-yellow-400 font-bold text-lg flex items-center justify-center space-x-2">
                  <Crown className="w-5 h-5" />
                  <span>Premium</span>
                </h3>
              </div>

              {/* Features */}
              {[
                { feature: 'Basic Content Access', free: true, premium: true },
                { feature: 'HD Streaming', free: true, premium: true },
                { feature: '4K Ultra HD', free: false, premium: true },
                { feature: 'Download for Offline', free: false, premium: true },
                { feature: 'Ad-Free Experience', free: false, premium: true },
                { feature: 'Exclusive Content', free: false, premium: true },
                { feature: 'Early Access', free: false, premium: true },
                { feature: 'Priority Support', free: false, premium: true }
              ].map((row, index) => (
                <React.Fragment key={index}>
                  <div className="bg-slate-800 p-4">
                    <span className="text-white">{row.feature}</span>
                  </div>
                  <div className="bg-slate-800 p-4 text-center">
                    {row.free ? (
                      <Check className="w-5 h-5 text-green-400 mx-auto" />
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </div>
                  <div className="bg-slate-800 p-4 text-center">
                    <Check className="w-5 h-5 text-yellow-400 mx-auto" />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-yellow-900/30 via-yellow-800/30 to-yellow-700/30 border border-yellow-500/20 rounded-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Go Premium?</h2>
            <p className="text-white/80 text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of premium members enjoying the best adult entertainment experience. 
              Cancel anytime with our no-questions-asked policy.
            </p>
            
            <div className="mb-8">
              <div className="text-yellow-400 font-bold text-3xl mb-2">
                ${plans.find(p => p.id === selectedPlan)?.price}/
                <span className="text-lg">{plans.find(p => p.id === selectedPlan)?.period}</span>
              </div>
              {plans.find(p => p.id === selectedPlan)?.savings && (
                <div className="text-green-400 font-semibold">
                  Save {plans.find(p => p.id === selectedPlan)?.savings}% compared to monthly billing
                </div>
              )}
            </div>

            <button
              onClick={handleUpgrade}
              disabled={isUpgrading}
              className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white px-12 py-4 rounded-full font-bold text-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpgrading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <>Upgrade to Premium</>
              )}
            </button>

            <p className="text-white/60 text-sm mt-6">
              Secure payment • Cancel anytime • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumPage;