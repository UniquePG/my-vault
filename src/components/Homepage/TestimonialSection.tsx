'use client'
import { Star } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const TestimonialSection = () => {

      const [currentTestimonial, setCurrentTestimonial] = useState(0);


      const testimonials = [
    {
      name: "Arjun Singh",
      role: "Tech Enthusiast, Pune",
      text: "Finally! Ek password manager jo actually samajhta hai security. Zero knowledge encryption matlab real privacy. Early adopter hun aur loving the experience so far!",
      rating: 5
    },
    {
      name: "Sneha Gupta",
      role: "Freelancer, Bangalore",
      text: "Clean interface, solid security features. PWA functionality is smooth! Perfect for someone who values both simplicity and advanced security. Impressed with the approach.",
      rating: 5
    },
    {
      name: "Vikash Kumar",
      role: "Developer, Delhi",
      text: "As a developer, I appreciate the zero-knowledge architecture. The fact that even the creator can't see my passwords gives me confidence. Great work on the security implementation!",
      rating: 5
    }
  ];

    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 4000);
      return () => clearInterval(interval);
    }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Early Adopters Love It
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Hear from our first users who trusted us with their digital security 💝
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center hover:border-white/20 transition-all duration-500">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current hover:scale-110 transition-transform duration-300" style={{animationDelay: `${i * 100}ms`}} />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-medium mb-8 leading-relaxed animate-fadeIn">
                {`"${testimonials[currentTestimonial].text}"`}
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300">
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
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    index === currentTestimonial 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
  )
}

export default TestimonialSection