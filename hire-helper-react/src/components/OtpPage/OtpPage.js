import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OtpPage.css';
import otpImage from '../../assets/images/OTPimage.png';

const OtpPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['5', '8', '4', '9', '1', '2']);
  const inputRefs = useRef([]);

  // Focus on first input when component mounts
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if current input is filled
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    const otpValue = otp.join('');
    console.log('OTP submitted:', otpValue);
    
    // Here you would typically verify the OTP with your backend
    // For now, we'll just log it and navigate to the next page
    alert('OTP verified successfully!');
    navigate('/login'); // Redirect to login page after verification
  };

  return (
    <div className="otp-container">
      <div className="otp-form">
        <div className="otp-content">
          <h1>One-Time-Password</h1>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                className="otp-input"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                ref={(el) => (inputRefs.current[index] = el)}
              />
            ))}
          </div>
          <p className="otp-description">Please enter the one-time password sent to your phone.</p>
          
          <button type="button" id="submitOtp" className="submit-button" onClick={handleSubmit}>Submit</button>
        </div>
      </div>
      
      <div className="otp-image">
        <img src={otpImage} alt="OTP Verification Illustration" />
      </div>
    </div>
  );
};

export default OtpPage;