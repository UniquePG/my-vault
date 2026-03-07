'use client'
import { Key, Menu, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react'

const HomeHeader = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const router = useRouter()
    const pathName = usePathname();

  const handleNavClick = (sectionId: string) => {
    console.log("pathName", pathName);
    setIsMenuOpen(false);

    if(pathName !== "/"){
       router.push(`/#${sectionId}`); 
    }else{
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }

  };

    const handleGetStarted = () => {
    // Add smooth scroll to demo or redirect to signup
    // document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
    router.push('/dashboard')
  };


  return (
          <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => router.push('/')}>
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
  )
}

export default HomeHeader