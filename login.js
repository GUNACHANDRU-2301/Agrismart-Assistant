document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const languageSelector = document.getElementById('login-language');
    const rememberCheckbox = document.getElementById('remember');
    
    // Check if there are saved credentials in localStorage
    function checkSavedCredentials() {
        const savedUsername = localStorage.getItem('agrismart_username');
        const savedRemember = localStorage.getItem('agrismart_remember');
        
        if (savedUsername && savedRemember === 'true') {
            usernameInput.value = savedUsername;
            rememberCheckbox.checked = true;
        }
    }
    
    // Initialize language based on saved preference or browser
    function initializeLanguage() {
        const savedLanguage = localStorage.getItem('agrismart_language');
        if (savedLanguage) {
            languageSelector.value = savedLanguage;
        } else {
            // Try to detect browser language and match with available options
            const browserLang = navigator.language.split('-')[0];
            const availableLanguages = Array.from(languageSelector.options).map(opt => opt.value);
            
            if (availableLanguages.includes(browserLang)) {
                languageSelector.value = browserLang;
            }
        }
        
        updateLanguageContent(languageSelector.value);
    }
    
    // Translations object
    const translations = {
        'en': {
            'title': 'AgriSmart',
            'subtitle': 'Assistant',
            'username': 'Username or Phone',
            'password': 'Password',
            'remember': 'Remember me',
            'forgot': 'Forgot Password?',
            'signin': 'Sign In',
            'or': 'Or',
            'register': 'Don\'t have an account? Register here',
            'placeholder_username': 'Enter username or phone',
            'placeholder_password': 'Enter password'
        },
        'hi': {
            'title': 'एग्रीस्मार्ट',
            'subtitle': 'सहायक',
            'username': 'उपयोगकर्ता नाम या फोन',
            'password': 'पासवर्ड',
            'remember': 'मुझे याद रखें',
            'forgot': 'पासवर्ड भूल गए?',
            'signin': 'साइन इन करें',
            'or': 'या',
            'register': 'खाता नहीं है? यहां पंजीकरण करें',
            'placeholder_username': 'उपयोगकर्ता नाम या फोन दर्ज करें',
            'placeholder_password': 'पासवर्ड दर्ज करें'
        },
        'te': {
            'title': 'అగ్రిస్మార్ట్',
            'subtitle': 'సహాయకుడు',
            'username': 'వినియోగదారు పేరు లేదా ఫోన్',
            'password': 'పాస్వర్డ్',
            'remember': 'నన్ను గుర్తుంచుకో',
            'forgot': 'పాస్వర్డ్ మర్చిపోయారా?',
            'signin': 'సైన్ ఇన్ చేయండి',
            'or': 'లేదా',
            'register': 'ఖాతా లేదా? ఇక్కడ నమోదు చేయండి',
            'placeholder_username': 'వినియోగదారు పేరు లేదా ఫోన్ నంబర్ను నమోదు చేయండి',
            'placeholder_password': 'పాస్వర్డ్ నమోదు చేయండి'
        },
        'ta': {
            'title': 'அக்ரிஸ்மார்ட்',
            'subtitle': 'உதவியாளர்',
            'username': 'பயனர்பெயர் அல்லது தொலைபேசி',
            'password': 'கடவுச்சொல்',
            'remember': 'என்னை நினைவில் கொள்ளுங்கள்',
            'forgot': 'கடவுச்சொல் மறந்துவிட்டதா?',
            'signin': 'உள்நுழைக',
            'or': 'அல்லது',
            'register': 'கணக்கு இல்லையா? இங்கே பதிவு செய்யுங்கள்',
            'placeholder_username': 'பயனர்பெயர் அல்லது தொலைபேசி எண்ணை உள்ளிடவும்',
            'placeholder_password': 'கடவுச்சொல்லை உள்ளிடவும்'
        },
        'pa': {
            'title': 'ਅਗਰੀਸਮਾਰਟ',
            'subtitle': 'ਸਹਾਇਕ',
            'username': 'ਯੂਜ਼ਰਨੇਮ ਜਾਂ ਫੋਨ',
            'password': 'ਪਾਸਵਰਡ',
            'remember': 'ਮੈਨੂੰ ਯਾਦ ਰੱਖੋ',
            'forgot': 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
            'signin': 'ਸਾਈਨ ਇਨ ਕਰੋ',
            'or': 'ਜਾਂ',
            'register': 'ਖਾਤਾ ਨਹੀਂ ਹੈ? ਇੱਥੇ ਪੰਜੀਕਰਨ ਕਰੋ',
            'placeholder_username': 'ਯੂਜ਼ਰਨੇਮ ਜਾਂ ਫੋਨ ਦਾਖਲ ਕਰੋ',
            'placeholder_password': 'ਪਾਸਵਰਡ ਦਾਖਲ ਕਰੋ'
        }
    };
    
    // Update page content based on selected language
    function updateLanguageContent(language) {
        if (!translations[language]) {
            language = 'en'; // Default to English if translation not available
        }
        
        const trans = translations[language];
        
        // Update text elements
        document.querySelector('.login-header h2').textContent = trans.title;
        document.querySelector('.login-header p').textContent = trans.subtitle;
        document.querySelector('label[for="username"]').textContent = trans.username;
        document.querySelector('label[for="password"]').textContent = trans.password;
        document.querySelector('label[for="remember"]').textContent = trans.remember;
        document.querySelector('.forgot-password').textContent = trans.forgot;
        document.querySelector('.login-btn').textContent = trans.signin;
        document.querySelector('.login-divider span').textContent = trans.or;
        document.querySelector('.register-link p').innerHTML = trans.register.replace('Register here', `<a href="register.html">${trans.register.split(' ').slice(-2).join(' ')}</a>`);
        
        // Update placeholders
        usernameInput.placeholder = trans.placeholder_username;
        passwordInput.placeholder = trans.placeholder_password;
        
        // Save language preference
        localStorage.setItem('agrismart_language', language);
        
        // Update document title
        document.title = `${trans.title} - ${trans.signin}`;
    }
    
    // Form validation
    function validateForm() {
        let isValid = true;
        
        // Reset error states
        usernameInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
        
        // Validate username (can be phone number or email)
        if (!usernameInput.value.trim()) {
            usernameInput.style.borderColor = 'red';
            isValid = false;
        }
        
        // Validate password (at least 6 characters)
        if (passwordInput.value.length < 6) {
            passwordInput.style.borderColor = 'red';
            isValid = false;
        }
        
        return isValid;
    }
    
    // Handle form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = "Agri.html"; 
        
        if (validateForm()) {
            // Save credentials if remember me is checked
            if (rememberCheckbox.checked) {
                localStorage.setItem('agrismart_username', usernameInput.value);
                localStorage.setItem('agrismart_remember', 'true');
            } else {
                localStorage.removeItem('agrismart_username');
                localStorage.removeItem('agrismart_remember');
            }
            
            // Show loading state
            const loginBtn = document.querySelector('.login-btn');
            const originalBtnText = loginBtn.textContent;
            loginBtn.textContent = 'Signing in...';
            loginBtn.disabled = true;
            
            // Simulate API call with setTimeout (replace with actual API call)
            setTimeout(function() {
                // For demonstration - in real app, replace with actual authentication
                console.log('Login attempt with:', {
                    username: usernameInput.value,
                    password: passwordInput.value.replace(/./g, '*'),
                    remember: rememberCheckbox.checked
                });
                
                // Redirect to dashboard (simulate successful login)
                // window.location.href = 'dashboard.html';
                
                // For demo, reset the button
                loginBtn.textContent = originalBtnText;
                loginBtn.disabled = false;
                
                // Show success message (for demo)
                alert('Login successful! Redirecting to dashboard...');
            }, 1500);
        }
    });
    
    // Toggle password visibility
    const passwordField = document.getElementById('password');
    
    // Add password toggle functionality
    if (passwordField) {
        const toggleIcon = document.createElement('i');
        toggleIcon.className = 'fas fa-eye password-toggle';
        toggleIcon.style.position = 'absolute';
        toggleIcon.style.right = '15px';
        toggleIcon.style.top = '50%';
        toggleIcon.style.transform = 'translateY(-50%)';
        toggleIcon.style.cursor = 'pointer';
        toggleIcon.style.color = 'var(--text-light)';
        
        passwordField.parentElement.appendChild(toggleIcon);
        
        toggleIcon.addEventListener('click', function() {
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            this.className = `fas fa-${type === 'password' ? 'eye' : 'eye-slash'} password-toggle`;
        });
    }
    
    // Language selector change event
    languageSelector.addEventListener('change', function() {
        updateLanguageContent(this.value);
    });
    
    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.querySelector('i').className;
            let message = '';
            
            if (platform.includes('google')) {
                message = 'Google login clicked';
            } else if (platform.includes('facebook')) {
                message = 'Facebook login clicked';
            } else if (platform.includes('phone')) {
                message = 'Phone login clicked';
            }
            
            console.log(message);
            // Implement actual social login here
            alert(`${message} - This would redirect to the authentication provider`);
        });
    });
    
    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        // Display forgot password modal or redirect to forgot password page
        alert('This would open a forgot password form');
    });
    
    // Initialize the page
    checkSavedCredentials();
    initializeLanguage();
    
    // Add a subtle animation to the login container
    const loginContainer = document.querySelector('.login-container');
    loginContainer.style.opacity = '0';
    loginContainer.style.transform = 'translateY(20px)';
    loginContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    setTimeout(() => {
        loginContainer.style.opacity = '1';
        loginContainer.style.transform = 'translateY(0)';
    }, 100);
});