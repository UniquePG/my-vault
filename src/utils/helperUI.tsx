
import { useEffect, useRef, useState } from "react";
import { motion } from 'framer-motion';


//---------------------------------------Register Form---------------------------------------
// Password strength indicator component
export const PasswordStrengthIndicator = ({ password }: { password: string }) => {
  const hasLowerCase = /[a-z]/.test(password);
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isLongEnough = password.length >= 8;
  
  const strengthChecks = [
    { label: 'At least 8 characters', valid: isLongEnough },
    { label: 'At least one lowercase letter', valid: hasLowerCase },
    { label: 'At least one uppercase letter', valid: hasUpperCase },
    { label: 'At least one number', valid: hasNumber },
    { label: 'At least one special character', valid: hasSpecialChar },
  ];
  
  const getStrengthLevel = () => {
    const validChecks = strengthChecks.filter(check => check.valid).length;
    if (validChecks === 0) return { level: 0, text: 'Very Weak', color: 'bg-red-500' };
    if (validChecks <= 2) return { level: 1, text: 'Weak', color: 'bg-red-400' };
    if (validChecks <= 3) return { level: 2, text: 'Medium', color: 'bg-yellow-400' };
    if (validChecks <= 4) return { level: 3, text: 'Strong', color: 'bg-green-400' };
    return { level: 4, text: 'Very Strong', color: 'bg-green-500' };
  };
  
  const strength = getStrengthLevel();
  
  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-400">Password strength:</span>
        <span className={`text-sm font-medium ${
          strength.level <= 1 ? 'text-red-400' : 
          strength.level === 2 ? 'text-yellow-400' : 
          'text-green-400'
        }`}>{strength.text}</span>
      </div>
      
      <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${strength.color} transition-all duration-300 ease-out`} 
          style={{ width: `${(strength.level / 4) * 100}%` }}
        ></div>
      </div>
      
      <ul className="mt-3 space-y-1">
        {strengthChecks.map((check, index) => (
          <li key={index} className="flex items-center text-sm">
            <span className={`mr-2 flex-shrink-0 ${check.valid ? 'text-green-400' : 'text-gray-500'}`}>
              {check.valid ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"></path>
                </svg>
              )}
            </span>
            <span className={check.valid ? 'text-gray-300' : 'text-gray-500'}>
              {check.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};


//----------------------------------------OTP Input Component---------------------------------------

// OTP Input component
export const OtpInput = ({ 
  length = 6, 
  onComplete 
}: { 
  length: number; 
  onComplete: (otp: string) => void; 
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  useEffect(() => {
    // Focus the first input when component mounts
    if (inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, []);

  useEffect(() => {
    // Check if OTP is complete
    if (otp.every(digit => digit !== '')) {
      onComplete(otp.join(''));
    }
  }, [otp, onComplete]);

  const handleChange = (index: number, value: string) => {
    // Allow only digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only last character
    setOtp(newOtp);

    // Move to next input if current one is filled
    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    
    // Check if pasted content is numeric and doesn't exceed length
    if (!/^\d+$/.test(pastedData)) return;
    
    const digits = pastedData.slice(0, length).split('');
    const newOtp = [...otp];
    
    digits.forEach((digit, index) => {
      newOtp[index] = digit;
    });
    
    setOtp(newOtp);
    
    // Focus last filled input or the next empty one
    const focusIndex = Math.min(digits.length, length - 1);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };

  return (
    <div className="flex gap-2 justify-center">
      {Array.from({ length }).map((_, index) => (
        <motion.input
          key={index}
          type="text"
          maxLength={1}
          value={otp[index]}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          className="w-12 h-14 text-center text-xl font-semibold border-2 text-white rounded-md focus:border-blue-500 focus:outline-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            transition: { delay: index * 0.1 } 
          }}
        />
      ))}
    </div>
  );
};

// Countdown Timer component
export const CountdownTimer = ({ 
  initialSeconds = 30, 
  onExpire 
}: { 
  initialSeconds: number; 
  onExpire: () => void; 
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onExpire();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onExpire]);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="text-sm text-gray-500">
      Time remaining: {formatTime(seconds)}
    </div>
  );
};