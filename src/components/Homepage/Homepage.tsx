'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { KeyRound, ShieldCheck, Lock, Sparkles, Settings, Users, FileText } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Welcome to <span className="text-indigo-500">My Vault</span>
          </h1>
          <p className="mt-6 text-gray-300 text-lg">
            Your one-stop solution for secure, organized, and accessible password management. Take control of your digital life with confidence.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/dashboard">
              <button className="px-6 py-3 cursor-pointer rounded-md bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold shadow-md text-center">
                Go to Dashboard
              </button>
            </Link>
            <Link href="/register">
              <button className="px-6 py-3 cursor-pointer rounded-md border border-gray-500 hover:border-white text-gray-300 hover:text-white transition font-semibold text-center">
                Get Started
              </button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mt-12 md:mt-0"
        >
          <KeyRound className="w-40 h-40 text-indigo-500 animate-pulse" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-800 py-16 px-6 md:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center text-white mb-12"
        >
          Why Choose My Vault?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[{
            icon: <ShieldCheck className="h-10 w-10 text-indigo-500 mb-4" />,
            title: 'Top-notch Security',
            desc: 'Military-grade encryption ensures your data is always protected from unauthorized access.',
          }, {
            icon: <Lock className="h-10 w-10 text-indigo-500 mb-4" />,
            title: 'Privacy First',
            desc: 'Your vault is private, secure, and only accessible by you. Not even we can see your data.',
          }, {
            icon: <Sparkles className="h-10 w-10 text-indigo-500 mb-4" />,
            title: 'Effortless Experience',
            desc: 'Intuitive UI with powerful features like autofill, secure notes, and password strength insights.',
          }].map((feature, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-gray-700 p-6 rounded-lg shadow-md">
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-900 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center text-white mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-gray-800 p-6 rounded-lg">
            <Settings className="h-10 w-10 text-indigo-500 mb-4" />
            <h4 className="text-lg font-semibold mb-2">Create Your Vault</h4>
            <p className="text-gray-400 text-sm">Sign up and set up your vault with a master password — the only key to your data.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <FileText className="h-10 w-10 text-indigo-500 mb-4" />
            <h4 className="text-lg font-semibold mb-2">Add Your Secrets</h4>
            <p className="text-gray-400 text-sm">Securely store login credentials, payment info, notes, and more — all encrypted.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <Users className="h-10 w-10 text-indigo-500 mb-4" />
            <h4 className="text-lg font-semibold mb-2">Access Anywhere</h4>
            <p className="text-gray-400 text-sm">Access your vault securely from any device — always synced, always safe.</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-indigo-600 text-white py-16 px-6 md:px-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Ready to simplify and secure your digital life?
        </motion.h2>
        <p className="mb-8 text-lg">Join thousands who trust My Vault to manage their passwords.</p>
        <Link href="/register">
          <button className="inline-block cursor-pointer px-8 py-3 bg-white text-indigo-600 font-semibold rounded-md hover:bg-gray-100 transition">
            Get Started Free
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 px-6 md:px-20 py-10 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-white font-semibold mb-2">My Vault</h3>
            <p>Secure. Private. Powerful password manager built for everyday use.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-1">
              <li><Link href="/dashboard"><button className="hover:text-white cursor-pointer">Dashboard</button></Link></li>
              <li><Link href="/register"><button className="hover:text-white cursor-pointer">Sign Up</button></Link></li>
              <li><Link href="/login"><button className="hover:text-white cursor-pointer">Login</button></Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Contact</h3>
            <p>Email: support@myvault.app</p>
            <p>Twitter: @myvaultapp</p>
          </div>
        </div>
        <div className="text-center mt-10 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} My Vault — All rights reserved.
        </div>
      </footer>
    </main>
  );
}