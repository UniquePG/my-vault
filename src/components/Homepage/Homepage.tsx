/* eslint-disable @typescript-eslint/no-unused-vars */

'use client'
import React, { useState } from 'react';
import { 
  Shield, Lock, Eye, EyeOff,  Globe, 
ArrowRight,Menu, X,
  Key,  Sparkles, Zap,

} from 'lucide-react';
import SecuritySection from './SecuritySection';
import TestimonialSection from './TestimonialSection';
import StatsSection from './StatsSection';
import CtaSection from './CtaSection';
import FooterSection from './FooterSection';
import FeatureSection from './FeatureSection';
import { useRouter } from 'next/navigation';

export default function MyVaultHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter()

  // const [passwordVisible, setPasswordVisible] = useState(false);





  const handleGetStarted = () => {
    // Add smooth scroll to demo or redirect to signup
    // document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    router.push('/dashboard')
  };


  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Mobile Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <Key className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                MyVault
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => handleNavClick('features')} className="hover:text-purple-300 transition-colors duration-300">Features</button>
              <button onClick={() => handleNavClick('security')} className="hover:text-purple-300 transition-colors duration-300">Security</button>
              {/* <button onClick={() => handleNavClick('testimonials')} className="hover:text-purple-300 transition-colors duration-300">Early Users</button> */}
              <button 
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300" 
                onClick={handleGetStarted}
              >
                Try Now
              </button>
            </div>

            <button 
              className="md:hidden transform hover:scale-110 transition-transform duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-transparent backdrop-blur-lg border-t border-white/10 animate-fadeIn">
            <div className="px-4 py-6 space-y-4">
              <button onClick={() => handleNavClick('features')} className="block w-full text-left hover:text-purple-300 transition-colors duration-300">Features</button>
              <button onClick={() => handleNavClick('security')} className="block w-full text-left hover:text-purple-300 transition-colors duration-300">Security</button>
              {/* <button onClick={() => handleNavClick('testimonials')} className="block w-full text-left hover:text-purple-300 transition-colors duration-300">Early Users</button> */}
              <button 
                onClick={handleGetStarted}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300"
              >
                Try Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-bounce">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
            <span className="text-sm">New Launch - Revolutionary Password Security!</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-bold mb-8 leading-tight animate-fadeInUp">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Next-Gen Password
            </span>
            <br />
            <span className="text-white">Management is Here</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fadeInUp delay-100">
            Meet the password manager that takes security seriously. Built with 
            <span className="text-purple-400 font-semibold"> zero-knowledge encryption</span> - 
            {`so advanced that even the developer can't access your passwords.`} 
            <span className="text-pink-400"> Privacy redefined. Security reimagined. </span> ✨
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fadeInUp delay-200">
            <button 
              className="group bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 flex items-center"
              onClick={handleGetStarted}
            >
              <Zap className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Demo Interface */}
          {/* <div id="demo" className="max-w-4xl mx-auto animate-fadeInUp delay-300">
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl hover:shadow-purple-500/10 transition-all duration-500">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-100"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-200"></div>
                <span className="text-gray-400 text-sm ml-4">MyVault Dashboard Preview</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-lg border border-blue-500/30 hover:scale-105 transition-transform duration-300">
                  <Globe className="w-6 h-6 text-blue-400 mb-2" />
                  <p className="text-sm text-gray-300">Social Media</p>
                  <p className="text-2xl font-bold text-white">8 accounts</p>
                </div>
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-4 rounded-lg border border-green-500/30 hover:scale-105 transition-transform duration-300">
                  <Shield className="w-6 h-6 text-green-400 mb-2" />
                  <p className="text-sm text-gray-300">Banking</p>
                  <p className="text-2xl font-bold text-white">4 accounts</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-4 rounded-lg border border-purple-500/30 hover:scale-105 transition-transform duration-300">
                  <Lock className="w-6 h-6 text-purple-400 mb-2" />
                  <p className="text-sm text-gray-300">Work</p>
                  <p className="text-2xl font-bold text-white">6 accounts</p>
                </div>
              </div>

              <div className="mt-4 bg-white/5 rounded-lg p-4 flex items-center justify-between hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold">G</span>
                  </div>
                  <div>
                    <p className="text-white text-sm">Gmail Account</p>
                    <p className="text-gray-400 text-xs">Added today</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    className="p-2 hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    {passwordVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <span className="text-sm text-gray-300 font-mono">
                    {passwordVisible ? "Str0ng@Pass2024" : "••••••••••••"}
                  </span>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Features Section */}
        <FeatureSection />

      {/* Security Section */}
      <SecuritySection />

      {/* Testimonials Section */}
      {/* <TestimonialSection /> */}

      {/* Stats Section */}
        {/* <StatsSection /> */}

      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}