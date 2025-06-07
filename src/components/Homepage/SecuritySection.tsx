import { Fingerprint, Lock, Shield } from 'lucide-react'
import React from 'react'

const SecuritySection = () => {
  return (
      <section id="security" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Security So Advanced,
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                {" "}{`Even I Can't Crack It`}
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transparent security architecture with zero-knowledge encryption. 
              Your data is mathematically impossible for anyone else to decrypt - including me! 🔐
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4 animate-fadeInLeft">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Military-Grade AES-256</h3>
                  <p className="text-gray-300">Industry-standard encryption used by governments and financial institutions worldwide. Your passwords are computationally secure.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 animate-fadeInLeft delay-100">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">True Zero-Knowledge</h3>
                  <p className="text-gray-300">Your master password never leaves your device. All encryption happens client-side. Even with full server access, your data remains locked.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 animate-fadeInLeft delay-200">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform duration-300">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Multi-Layer Authentication</h3>
                  <p className="text-gray-300">Optional 2FA for critical operations. Your security preferences, your control. Privacy and convenience in perfect harmony.</p>
                </div>
              </div>
            </div>

            <div className="relative animate-fadeInRight">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-8 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500">
                <div className="text-center">
                  <Shield className="w-20 h-20 text-green-400 mx-auto mb-6 hover:rotate-12 transition-transform duration-300" />
                  <h3 className="text-2xl font-bold mb-4">Mathematically Unbreakable</h3>
                  <p className="text-gray-300 mb-6">
                    Built on proven cryptographic principles with complete transparency. 
                    Open architecture means you can verify our security claims.
                  </p>
                  <div className="flex justify-center space-x-4">
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-green-400 group-hover:scale-110 transition-transform duration-300">256-bit</div>
                      <div className="text-sm text-gray-400">Encryption</div>
                    </div>
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-blue-400 group-hover:scale-110 transition-transform duration-300">0</div>
                      <div className="text-sm text-gray-400">Backdoors</div>
                    </div>
                    <div className="text-center group">
                      <div className="text-3xl font-bold text-purple-400 group-hover:scale-110 transition-transform duration-300">100%</div>
                      <div className="text-sm text-gray-400">Privacy</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default SecuritySection