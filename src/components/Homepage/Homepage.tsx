'use client'
import React, { useState, useEffect } from 'react';
import { 
  Shield, Lock, Eye, EyeOff, Smartphone, Globe, 
 Star, ArrowRight, Check, Menu, X,
  Key, Fingerprint, ShieldCheck, Database, 
  FolderOpen, Heart, Coffee,  Sparkles
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MyVaultHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const router = useRouter();

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer, Bangalore",
      text: "Yaar, pehle main har jagah same password use karta tha. Ab MyVault ke saath, har account ke liye alag strong password! Zero knowledge encryption ka matlab hai ki even developers nahi dekh sakte mere passwords. Trust level 💯",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Digital Marketer, Mumbai",
      text: "Category-wise organization is a game-changer! Social media, banking, work - sab kuch properly organized. Aur 2FA protection toh cherry on top hai. Highly recommend!",
      rating: 5
    },
    {
      name: "Amit Kumar",
      role: "Student, Delhi",
      text: "Mobile app jaisa feel on browser! PWA technology rocks. Password sharing with family members bhi secure hai. MyVault has made my digital life stress-free.",
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const features = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Zero Knowledge Architecture",
      subtitle: "हमारा USP!",
      description: "Even हम developers नहीं देख सकते आपके passwords! Client-side encryption means आपका data सिर्फ आपका है।",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FolderOpen className="w-8 h-8" />,
      title: "Category-wise Organization",
      subtitle: "Smart Management",
      description: "Social Media, Banking, Work, Personal - सब कुछ properly categorized. Find karna ab बहुत easy!",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "2-Factor Security",
      subtitle: "Double Protection",
      description: "Password view करने के लिए extra security layer. Your sensitive data के साथ कोई compromise नहीं!",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "PWA Technology",
      subtitle: "App-like Experience",
      description: "Browser में भी mobile app jaisa smooth experience! Offline access भी available है।",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Mobile Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Key className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                MyVault
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-purple-300 transition-colors">Features</a>
              <a href="#security" className="hover:text-purple-300 transition-colors">Security</a>
              <a href="#testimonials" className="hover:text-purple-300 transition-colors">Reviews</a>
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all" 
                onClick={() => router.push('/login')}
              >
                Get Started
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/80 backdrop-blur-lg border-t border-white/10">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block hover:text-purple-300 transition-colors">Features</a>
              <a href="#security" className="block hover:text-purple-300 transition-colors">Security</a>
              <a href="#testimonials" className="block hover:text-purple-300 transition-colors">Reviews</a>
              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full hover:shadow-lg transition-all">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
            <span className="text-sm">{`India's Most Trusted Password Manager`}</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Password Management
            </span>
            <br />
            <span className="text-white">Made Simple & Secure</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            भूल जाइए weak passwords और security tension! MyVault के साath enjoy करिए 
            <span className="text-purple-400 font-semibold"> zero-knowledge encryption</span>, 
            category-wise organization, और military-grade security. 
            <span className="text-pink-400"> Ekdum tension-free digital life! </span> ✨
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="group bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all flex items-center"
            onClick={() => router.push('/login')}
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            {/* <button className="flex items-center px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all">
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </button> */}
          </div>

          {/* Demo Interface */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-4">MyVault Dashboard</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-lg border border-blue-500/30">
                  <Globe className="w-6 h-6 text-blue-400 mb-2" />
                  <p className="text-sm text-gray-300">Social Media</p>
                  <p className="text-2xl font-bold text-white">12 accounts</p>
                </div>
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-4 rounded-lg border border-green-500/30">
                  <Shield className="w-6 h-6 text-green-400 mb-2" />
                  <p className="text-sm text-gray-300">Banking</p>
                  <p className="text-2xl font-bold text-white">8 accounts</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-4 rounded-lg border border-purple-500/30">
                  <Lock className="w-6 h-6 text-purple-400 mb-2" />
                  <p className="text-sm text-gray-300">Work</p>
                  <p className="text-2xl font-bold text-white">15 accounts</p>
                </div>
              </div>

              <div className="mt-4 bg-white/5 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold">G</span>
                  </div>
                  <div>
                    <p className="text-white text-sm">Gmail Account</p>
                    <p className="text-gray-400 text-xs">Last used 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    {passwordVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <span className="text-sm text-gray-300">
                    {passwordVisible ? "MyStr0ng@Pass123" : "••••••••••••"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Why MyVault Rocks?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              हमने बनाया है India के लिए perfect password manager - 
              जो समझता है आपकी जरूरतें और देता है world-class security! 🚀
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group hover:scale-105 transition-all duration-300">
                <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8 h-full hover:border-white/20 transition-all">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full text-xs font-bold">
                      {feature.subtitle}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Security जो आपको 
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                {" "}Chain se Sone Dे
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Bank-level security with Indian jugaad! क्योंकि आपका data आपका है, 
              और हम इसे वैसे ही treat करते हैं। 🔐
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">AES-256 Encryption</h3>
                  <p className="text-gray-300">Same encryption जो banks और government use करते हैं। Your data is virtually uncrackable!</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Zero Knowledge Architecture</h3>
                  <p className="text-gray-300">हम developers भी नहीं देख सकते आपके passwords! Client-side encryption means complete privacy।</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">2FA Protection</h3>
                  <p className="text-gray-300">Password देखने के लिए भी extra security! Double protection for your peace of mind।</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-8 backdrop-blur-xl border border-white/10">
                <div className="text-center">
                  <Shield className="w-20 h-20 text-green-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">100% Secure Guarantee</h3>
                  <p className="text-gray-300 mb-6">
                    ISO 27001 certified security standards के साथ built। 
                    आपका trust हमारी सबसे बड़ी responsibility है।
                  </p>
                  <div className="flex justify-center space-x-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400">256-bit</div>
                      <div className="text-sm text-gray-400">Encryption</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-400">0</div>
                      <div className="text-sm text-gray-400">Data Breaches</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-400">24/7</div>
                      <div className="text-sm text-gray-400">Monitoring</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Users का प्यार
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              देखिए क्या कहते हैं हमारे happy users! Real reviews from real people 💝
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-medium mb-8 leading-relaxed">
                {`"${testimonials[currentTestimonial].text}"`}
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold">
                    {testimonials[currentTestimonial].name.charAt(0)}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[currentTestimonial].role}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                50K+
              </div>
              <div className="text-gray-300">Happy Users</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                1M+
              </div>
              <div className="text-gray-300">Passwords Secured</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                99.9%
              </div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                4.9★
              </div>
              <div className="text-gray-300">App Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-12 backdrop-blur-xl border border-white/10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Go 
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {" "}Tension-Free?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join 50,000+ Indians जो already enjoy कर रहे हैं stress-free digital life! 
              शुरू करिए आज ही - FREE trial के साथ। No credit card needed! 🎉
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all flex items-center">
                <Coffee className="w-5 h-5 mr-2" />
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-sm text-gray-400">
                <Heart className="w-4 h-4 inline text-red-400" /> Made with love in India
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-gray-400">
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-1 text-green-400" />
                30-day free trial
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-1 text-green-400" />
                No credit card required
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-1 text-green-400" />
                Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Key className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  MyVault
                </span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                {`India's most trusted password manager. Built by Indians, for Indians. 
                आपकी digital security, हमारी जिम्मेदारी! 🇮🇳`}
              </p>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Shield className="w-4 h-4" />
                <span>ISO 27001 Certified • Made in India</span>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white">Product</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Download</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
            <p>© 2025 MyVault. Made with ❤️ in India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}