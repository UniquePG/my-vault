/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Key, Shield, Twitter, Github, Linkedin, Instagram, Heart, ChevronUp } from 'lucide-react';

export default function AnimatedFooter() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    // { icon: Twitter, href: '#', color: 'hover:text-blue-400', name: 'Twitter' },
    { icon: Github, href: 'https://github.com/UniquePG', color: 'hover:text-gray-300', name: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/pavan-gupta31/', color: 'hover:text-blue-500', name: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/pg__unique/', color: 'hover:text-pink-400', name: 'Instagram' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

    const handleNavClick = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
   <footer className="relative py-16 px-4 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl animate-ping"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main content - Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
          {/* Left Column - Logo and Description */}
          <div className="text-left">
            {/* Logo with enhanced animation */}
            <div className="flex items-center space-x-3 mb-6 group cursor-pointer">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 shadow-lg">
                  <Key className="w-8 h-8 text-white transform transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
              </div>
              <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                MyVault
              </span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-xl text-gray-300 mb-3 leading-relaxed">
                {`India's most trusted password manager`}
              </p>
              <p className="text-lg text-gray-400 flex items-center space-x-2 mb-4">
                <span>Secure your digital life with confidence</span>
              </p>
              <div className="flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300 w-fit">
                <span className="text-sm text-gray-300 font-medium flex items-center space-x-2">
                  <span>Made in India</span>
                  <span className="animate-bounce">🇮🇳</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Navigation, Social Media, and Scroll Button */}
          <div className="text-center lg:text-right">
            {/* Navigation links */}
            <div className="flex justify-center lg:justify-end space-x-12 mb-10">
              {['Features', 'Security'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item.toLowerCase())}
                  className="group relative text-lg text-gray-300 hover:text-white transition-all duration-300 font-medium"
                >
                  <span className="relative z-10">{item}</span>
                  <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  <div className="absolute inset-0 bg-white/5 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></div>
                </button>
              ))}
            </div>

            {/* Social media icons and scroll button container */}
            <div className="flex flex-col items-center lg:items-end space-y-6 mt-[4rem]">
              {/* Social media icons */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`group relative p-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/10`}
                      onMouseEnter={() => setHoveredSocial(index)}
                      onMouseLeave={() => setHoveredSocial(null)}
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animation: 'fadeInUp 0.6s ease-out forwards'
                      }}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                      <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                      
                      {/* Tooltip */}
                      {hoveredSocial === index && (
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded-md whitespace-nowrap animate-fadeIn">
                          {social.name}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
                        </div>
                      )}
                    </a>
                  );
                })}
              </div>


            </div>
          </div>
        </div>

             {/* Scroll to top button */}
              {scrollY > 300 && (
                <button
                  onClick={scrollToTop}
                  className="group p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-110 animate-fadeIn absolute bottom-10 right-[-146px] z-20"
                >
                  <ChevronUp className="w-5 h-5 group-hover:animate-bounce" />
                </button>
              )}

        {/* Bottom section */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-gray-400 flex items-center justify-center space-x-2 text-sm">
            <span>© 2025 MyVault. Made with</span>
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
            <span>in India. All rights reserved.</span>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </footer>
  );
}