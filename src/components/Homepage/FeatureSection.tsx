import { Database, FolderOpen, ShieldCheck, Smartphone } from 'lucide-react';
import React from 'react'

const FeatureSection = () => {

  const features = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Zero Knowledge Encryption",
      subtitle: "Revolutionary!",
      description: "Even I, the developer, can't see your passwords! Complete client-side encryption ensures your data remains yours alone. Privacy by design, not by promise.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FolderOpen className="w-8 h-8" />,
      title: "Smart Organization",
      subtitle: "Effortless Management",
      description: "Intelligently categorize your accounts - Social, Banking, Work, Personal. Find what you need instantly with our intuitive organization system.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Advanced 2FA Security",
      subtitle: "Extra Protection",
      description: "Multi-layer security with 2FA for viewing sensitive passwords. Because when it comes to your digital life, one lock isn't enough.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Progressive Web App",
      subtitle: "Future-Ready",
      description: "Native app experience right in your browser. Works offline, installs like an app, but with the flexibility of the web. Best of both worlds!",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Why Choose MyVault?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Built from the ground up with cutting-edge security and user experience in mind. 
              Every feature is crafted to give you complete control over your digital identity. 🚀
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group hover:scale-105 transition-all duration-500 animate-fadeInUp" style={{animationDelay: `${index * 150}ms`}}>
                <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8 h-full hover:border-white/20 transition-all duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    {feature.icon}
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 rounded-full text-xs font-bold animate-pulse">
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
  )
}

export default FeatureSection