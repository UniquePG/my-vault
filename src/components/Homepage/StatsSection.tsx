import React, { useEffect, useState } from 'react'

const StatsSection = () => {

  const [animatedNumbers, setAnimatedNumbers] = useState({
    users: 0,
    passwords: 0,
    uptime: 0,
    rating: 0
  });




//   Animate numbers on load
  useEffect(() => {
    const targets = { users: 2500, passwords: 25000, uptime: 99.9, rating: 4.8 };
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedNumbers({
        users: Math.floor(targets.users * progress),
        passwords: Math.floor(targets.passwords * progress),
        uptime: Math.min(99.9, (targets.uptime * progress)),
        rating: Math.min(4.8, (targets.rating * progress))
      });

      if (step >= steps) {
        clearInterval(timer);
        setAnimatedNumbers(targets);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);


  return (
      <section className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">Growing Fast, Staying Secure</h3>
            <p className="text-gray-300">Real numbers from real users who trust us with their digital lives</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2 group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {animatedNumbers.users.toLocaleString()}+
              </div>
              <div className="text-gray-300">Early Users</div>
            </div>
            <div className="space-y-2 group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {animatedNumbers.passwords.toLocaleString()}+
              </div>
              <div className="text-gray-300">Passwords Secured</div>
            </div>
            <div className="space-y-2 group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {animatedNumbers.uptime.toFixed(1)}%
              </div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div className="space-y-2 group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {animatedNumbers.rating.toFixed(1)}★
              </div>
              <div className="text-gray-300">User Rating</div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default StatsSection