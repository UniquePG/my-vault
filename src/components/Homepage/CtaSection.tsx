import { ArrowRight, Check, Heart, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const CtaSection = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    // Add smooth scroll to demo or redirect to signup
    router.push("/dashboard");
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-12 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {" "}
              True Security?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Join the early adopters who are already experiencing the future of
            password management. Revolutionary security, intuitive design,
            complete privacy. Try it now! 🎉
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleGetStarted}
              className="group bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-4 rounded-full text-lg font-semibold hover:shadow-xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 flex items-center"
            >
              <TrendingUp className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Join the Revolution
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <p className="text-sm text-gray-400 flex items-center">
              <Heart className="w-4 h-4 inline text-red-400 mr-1 animate-pulse" />
              Crafted with passion for security
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-gray-400">
            <div className="flex items-center hover:text-white transition-colors duration-300">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              Completely free to start
            </div>
            <div className="flex items-center hover:text-white transition-colors duration-300">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              No credit card required
            </div>
            <div className="flex items-center hover:text-white transition-colors duration-300">
              <Check className="w-4 h-4 mr-1 text-green-400" />
              Setup in under 2 minutes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
