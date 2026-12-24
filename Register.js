document.addEventListener('DOMContentLoaded', function () {
    const registerForm = document.getElementById('register-form');
    const registrationSection = document.getElementById('registration-section');
    const verificationSection = document.getElementById('verification-section');
    const sendVerificationBtn = document.getElementById('send-verification');
    const otpInputs = document.querySelectorAll('.otp-input');

    // Twilio Verification Details
    const TWILIO_ACCOUNT_SID = 'YOUR_TWILIO_ACCOUNT_SID';
    const TWILIO_AUTH_TOKEN = 'YOUR_TWILIO_AUTH_TOKEN';
    const TWILIO_VERIFY_SERVICE_SID = 'YOUR_TWILIO_VERIFY_SERVICE_SID';

    if (!registerForm) {
        console.error("❌ Form not found! Check if 'register-form' exists in HTML.");
        return;
    }

    // Add event listeners for OTP input functionality
    otpInputs.forEach((input, index) => {
        // Auto-focus next input after entry
        input.addEventListener('input', function() {
            if (this.value.length === 1) {
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            }
        });

        // Handle backspace to go to previous input
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0) {
                if (index > 0) {
                    otpInputs[index - 1].focus();
                }
            }
        });

        // Ensure only numbers are entered
        input.addEventListener('keypress', function(e) {
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });

        // Handle paste events to distribute across inputs
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text').trim();
            
            if (/^\d+$/.test(pastedData)) {
                const digits = pastedData.split('');
                
                otpInputs.forEach((input, i) => {
                    if (digits[i]) {
                        input.value = digits[i];
                        if (i < otpInputs.length - 1 && digits[i+1]) {
                            otpInputs[i + 1].focus();
                        }
                    }
                });
            }
        });
    });

    // Function to get full OTP value
    function getOtpValue() {
        return Array.from(otpInputs).map(input => input.value).join('');
    }

    // Send Verification Code Button Handler
    sendVerificationBtn.addEventListener('click', function (e) {
        // Get input values and trim spaces
        const fullname = document.getElementById('name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const phone = document.getElementById('phone')?.value.trim();
        const password = document.getElementById('password')?.value.trim();

        // Validate inputs
        if (!fullname || !email || !phone || !password) {
            alert('Please fill in all fields.');
            return;
        }

        // Validate phone number (ensure it starts with country code)
        const phoneRegex = /^\+?[1-9]\d{9,14}$/;
        if (!phoneRegex.test(phone)) {
            alert('Please enter a valid phone number with country code (e.g., +1234567890)');
            return;
        }

        // Send OTP using Twilio Verify API
        fetch('https://verify.twilio.com/v2/Services/' + TWILIO_VERIFY_SERVICE_SID + '/Verifications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + btoa(TWILIO_ACCOUNT_SID + ':' + TWILIO_AUTH_TOKEN)
            },
            body: new URLSearchParams({
                To: phone,
                Channel: 'sms'
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to send verification code');
            }
            return response.json();
        })
        .then(data => {
            // Hide registration section and show verification section
            registrationSection.style.display = 'none';
            verificationSection.style.display = 'block';

            // Store user details for later use
            localStorage.setItem('agrismart_fullname', fullname);
            localStorage.setItem('agrismart_email', email);
            localStorage.setItem('agrismart_phone', phone);
            localStorage.setItem('agrismart_password', password);

            // Focus on first OTP input
            if (otpInputs.length > 0) {
                otpInputs[0].focus();
            }

            alert(`Your AgriSmart Assistant OTP has been sent to ${phone}. Please enter it within 2 minutes.`);
            console.log('Verification initiated:', data);
        })
        .catch(error => {
            console.error('Verification error:', error);
            alert('Failed to send verification code. Please try again.');
        });
    });

    // Form Submit Handler (Verification)
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get the combined OTP value from the input boxes
        const userVerificationCode = getOtpValue();
        const phone = localStorage.getItem('agrismart_phone');

        // Validate the OTP is complete
        if (userVerificationCode.length !== 6) {
            alert('Please enter the complete 6-digit verification code.');
            return;
        }

        // Verify OTP using Twilio Verify API
        fetch('https://verify.twilio.com/v2/Services/' + TWILIO_VERIFY_SERVICE_SID + '/VerificationCheck', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + btoa(TWILIO_ACCOUNT_SID + ':' + TWILIO_AUTH_TOKEN)
            },
            body: new URLSearchParams({
                To: phone,
                Code: userVerificationCode
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Verification failed');
            }
            return response.json();
        })
        .then(data => {
            if (data.status === 'approved') {
                // Successful verification
                alert('🎉 Phone verified! Registration successful! Redirecting to login...');
                
                // Clear sensitive data from localStorage
                localStorage.removeItem('agrismart_password');
                
                // Redirect to login page
                window.location.href = "Agri.html";
            } else {
                alert('Verification failed. Please try again.');
            }
        })
        .catch(error => {
            console.error('Verification check error:', error);
            alert('Verification failed. Please try again.');
        });
    });
});