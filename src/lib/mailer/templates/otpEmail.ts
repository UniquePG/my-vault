// lib/mailer/templates/otpEmail.ts

interface OtpTemplateProps {
    name: string;
    otp: string;
  }
  
  export const generateOtpTemplate = ({ name, otp }: OtpTemplateProps): { subject: string; html: string } => {
    const subject = "Your OTP Code - My Vault";
  
    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2>Welcome to <span style="color:#0070f3">My Vault</span>, ${name}!</h2>
        <p>Use the following OTP to complete your registration:</p>
        <div style="font-size: 24px; font-weight: bold; margin: 20px 0; color: #0070f3;">${otp}</div>
        <p>This OTP will expire in 10 minutes.</p>
        <p>If you didn’t request this, you can safely ignore this email.</p>
        <br />
        <p>– The My Vault Team</p>
      </div>
    `;
  
    return { subject, html };
  };
  