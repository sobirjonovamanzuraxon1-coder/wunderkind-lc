// lang.js - WUNDERKIND LC (FIXED LANGUAGE NOTIFICATION)
console.log("🌐 WUNDERKIND Language System Loading...");

document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ Language system ready!");
    setupLanguageSwitcher();
});

function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    const translations = {
        en: {
            // Navigation
            'nav-home': 'Home',
            'nav-about': 'About',
            'nav-courses': 'Courses',
            'nav-teachers': 'Teachers',
            'nav-results': 'Results',
            'nav-register': 'Apply Now',
            'nav-login': 'Login',
            
            // Hero Section
            'hero-title': 'WUNDERKIND LC – English Excellence. Exam Success.',
            'hero-subtitle': 'Master English for CEFR National Certificate, IELTS, and international success',
            'hero-cta': 'Start Your Journey',
            
            // Features Section
            'features-title': 'Why Choose WUNDERKIND?',
            'features-subtitle': 'Our structured approach delivers proven English exam results',
            'feature1-title': 'CEFR Certified',
            'feature1-text': 'Official preparation for CEFR National Certificate with 98% pass rate.',
            'feature2-title': 'IELTS Excellence',
            'feature2-text': 'Average IELTS score of 7.5 among our students, with 32% achieving 8.0+.',
            'feature3-title': 'Native & Certified Teachers',
            'feature3-text': 'CELTA/DELTA certified instructors with exam-specific expertise.',
            
            // Stats Section
            'stat-students': 'Successful Students',
            'stat-cefr-pass': 'CEFR Pass Rate',
            'stat-ielts-avg': 'Avg IELTS Score',
            'stat-years': 'Years Excellence',
            
            // Courses Section
            'courses-title': 'Exam Preparation Courses',
            'courses-subtitle': 'Structured programs designed for specific exam success',
            'badge-cefr': 'CEFR',
            'badge-ielts': 'IELTS',
            'badge-advanced': 'ADVANCED',
            'course1-title': 'CEFR A1-B2 Preparation',
            'course1-desc': 'Complete preparation for CEFR National Certificate exams from Beginner to Upper-Intermediate.',
            'course2-title': 'IELTS Intensive (6.5+ Guarantee)',
            'course2-desc': 'Comprehensive IELTS preparation with score guarantee. Focus on all four test components.',
            'course3-title': 'Business English & C1 Proficiency',
            'course3-desc': 'Advanced English for professional contexts and CEFR C1 Certificate preparation.',
            
            // Exam Focus Tags
            'exam-speaking': 'Speaking',
            'exam-writing': 'Writing',
            'exam-listening': 'Listening',
            'exam-reading': 'Reading',
            'exam-presentation': 'Presentation',
            'exam-negotiation': 'Negotiation',
            'exam-vocabulary': 'Vocabulary',
            
            // Course Details
            'size-small': 'Small Groups',
            'size-private': 'Private/Small',
            'size-corporate': 'Corporate',
            
            // Teachers Section
            'teachers-title': 'Our Certified Instructors',
            'teachers-subtitle': 'Expert teachers with proven exam preparation success',
            'teacher1-title': 'IELTS Specialist',
            'teacher2-title': 'CEFR Examiner',
            'teacher3-title': 'Speaking Coach',
            'stat-avg-score': 'Avg Student Score',
            'stat-pass-rate': 'Pass Rate',
            'stat-speaking-avg': 'Avg Speaking',
            
            // Account Section
            'account-title': 'Create Student Account',
            'account-subtitle': 'Register for WUNDERKIND Portal Access',
            'benefits-title': 'Portal Benefits:',
            'benefit1': 'Track your progress',
            'benefit2': 'Access study materials',
            'benefit3': 'View attendance records',
            'benefit4': 'Communicate with teachers',
            'benefit5': 'Schedule practice tests',
            
            // Account Form
            'form-fullname': 'Full Name *',
            'form-email': 'Email Address *',
            'terms-text': 'I agree to the',
            'terms-link': 'Terms & Conditions',
            'btn-create-account': 'Create Account',
            'login-prompt': 'Already have an account?',
            
            // Application Section
            'apply-title': 'Apply for Course Consultation',
            'apply-subtitle': 'Get personalized guidance for your English learning journey',
            'form-phone': 'Phone Number *',
            'form-course': 'Course Interest *',
            'form-message': 'Additional Information',
            'btn-apply': 'Submit Application',
            'form-note': 'Our advisor will contact you within 24 hours to schedule your placement test.',
            
            // Form Options
            'option-select': 'Select a course',
            'option-cefr': 'CEFR Preparation',
            'option-ielts': 'IELTS Intensive',
            'option-business': 'Business English',
            
            // Footer
            'footer-tagline': 'English Excellence Since 2009',
            'footer-contact': 'Contact Information',
            'footer-hours': 'Operating Hours',
            'hours-weekdays': 'Weekdays:',
            'hours-saturday': 'Saturday:',
            'hours-sunday': 'Sunday:',
            'footer-rights': 'All rights reserved.',
            
            // Login Modal
            'modal-login': 'Portal Login',
            'login-student': 'Student Portal',
            'login-teacher': 'Teacher Panel',
            'login-parent': 'Parent View',
            'form-username': 'Username/Email',
            'form-password': 'Password',
            'btn-login': 'Login to Portal',
            'login-note': 'Access restricted to registered students, teachers, and parents.'
        },
        uz: {
            // Navigation
            'nav-home': 'Bosh sahifa',
            'nav-about': 'Biz haqimizda',
            'nav-courses': 'Kurslar',
            'nav-teachers': "O'qituvchilar",
            'nav-results': 'Natijalar',
            'nav-register': "Kurs uchun ariza",
            'nav-login': 'Kirish',
            
            // Hero Section
            'hero-title': 'WUNDERKIND LC – Ingliz tili mukammalligi. Imtihon muvaffaqiyati.',
            'hero-subtitle': "CEFR Milliy sertifikati, IELTS va xalqaro muvaffaqiyat uchun ingliz tilini o'zlashtiring",
            'hero-cta': 'Safaringizni boshlang',
            
            // Features Section
            'features-title': 'Nima uchun WUNDERKIND?',
            'features-subtitle': "Bizning tizimli yondashuvimiz isbotlangan natijalarni ta'minlaydi",
            'feature1-title': 'CEFR Sertifikati',
            'feature1-text': "CEFR milliy sertifikatiga rasmiy tayyorgarlik, 98% muvaffaqiyat ko'rsatkichi.",
            'feature2-title': 'IELTS Mukammalligi',
            'feature2-text': "O'quvchilarimizning o'rtacha IELTS balli 7.5, 32% esa 8.0+ ball olgan.",
            'feature3-title': "Native va Malakali Ustozlar",
            'feature3-text': "Imtihonga ixtisoslashgan CELTA/DELTA sertifikatiga ega o'qituvchilar.",
            
            // Stats Section
            'stat-students': "Muvaffaqiyatli o'quvchilar",
            'stat-cefr-pass': 'CEFR muvaffaqiyat foizi',
            'stat-ielts-avg': "O'rtacha IELTS balli",
            'stat-years': "Yillik mukammallik",
            
            // Courses Section
            'courses-title': 'Imtihonga tayyorgarlik kurslari',
            'courses-subtitle': 'Maxsus imtihon muvaffaqiyati uchun mo\'ljallangan dasturlar',
            'badge-cefr': 'CEFR',
            'badge-ielts': 'IELTS',
            'badge-advanced': 'ILG\'OR',
            'course1-title': 'CEFR A1-B2 tayyorgarlik',
            'course1-desc': "Boshlang'ichdan yuqori-o'rta darajagacha bo'lgan CEFR milliy sertifikat imtihonlariga to'liq tayyorgarlik.",
            'course2-title': 'IELTS Intensiv (6.5+ Kafolat)',
            'course2-desc': "Ball kafolati bilan IELTS ga har tomonlama tayyorgarlik. Barcha to'rtta test komponentiga e'tibor.",
            'course3-title': 'Biznes Ingliz tili va C1 Malaka',
            'course3-desc': "Professional kontekstlar uchun ilg'or ingliz tili va CEFR C1 Sertifikati tayyorgarligi.",
            
            // Exam Focus Tags
            'exam-speaking': 'Gapirish',
            'exam-writing': 'Yozish',
            'exam-listening': 'Eshitish',
            'exam-reading': "O'qish",
            'exam-presentation': 'Prezentatsiya',
            'exam-negotiation': 'Muzokara',
            'exam-vocabulary': 'Lug\'at',
            
            // Course Details
            'size-small': 'Kichik guruhlar',
            'size-private': 'Shaxsiy/Kichik',
            'size-corporate': 'Korporativ',
            
            // Teachers Section
            'teachers-title': "Bizning sertifikatlangan o'qituvchilarimiz",
            'teachers-subtitle': "Imtihon tayyorgarligi bo'yicha tajribali o'qituvchilar",
            'teacher1-title': 'IELTS mutaxassisi',
            'teacher2-title': 'CEFR imtihon oluvchisi',
            'teacher3-title': 'Gapirish murabbiyi',
            'stat-avg-score': "O'rtacha talaba balli",
            'stat-pass-rate': "O'tish foizi",
            'stat-speaking-avg': "O'rtacha gapirish",
            
            // Account Section
            'account-title': "Talaba hisobini yarating",
            'account-subtitle': "WUNDERKIND Portaliga kirish uchun ro'yxatdan o'ting",
            'benefits-title': 'Portal imtiyozlari:',
            'benefit1': "Taraqqiyotingizni kuzating",
            'benefit2': "O'quv materiallariga kirish",
            'benefit3': 'Davomat yozuvlarini ko\'rish',
            'benefit4': "O'qituvchilar bilan muloqot",
            'benefit5': 'Amaliy testlarni rejalashtirish',
            
            // Account Form
            'form-fullname': 'To\'liq ism *',
            'form-email': 'Elektron pochta manzili *',
            'terms-text': 'Men roziman',
            'terms-link': 'Shartlar va qoidalar',
            'btn-create-account': 'Hisob yaratish',
            'login-prompt': 'Allaqachon hisobingiz bormi?',
            
            // Application Section
            'apply-title': 'Kurs maslahati uchun ariza',
            'apply-subtitle': 'Ingliz tili o\'rganish safaringiz uchun shaxsiy yo\'l-yo\'riq oling',
            'form-phone': 'Telefon raqami *',
            'form-course': 'Kurs qiziqishi *',
            'form-message': 'Qo\'shimcha ma\'lumot',
            'btn-apply': 'Arizani yuborish',
            'form-note': "Maslahatchimiz joylashtirish testingizni rejalashtirish uchun 24 soat ichida siz bilan bog'lanadi.",
            
            // Form Options
            'option-select': 'Kursni tanlang',
            'option-cefr': 'CEFR tayyorgarligi',
            'option-ielts': 'IELTS intensiv',
            'option-business': 'Biznes Ingliz tili',
            
            // Footer
            'footer-tagline': '2009 yildan beringi ingliz tili mukammalligi',
            'footer-contact': 'Aloqa ma\'lumotlari',
            'footer-hours': 'Ish soatlari',
            'hours-weekdays': 'Hafta ichi:',
            'hours-saturday': 'Shanba:',
            'hours-sunday': 'Yakshanba:',
            'footer-rights': 'Barcha huquqlar himoyalangan.',
            
            // Login Modal
            'modal-login': 'Portalga kirish',
            'login-student': 'Talaba portali',
            'login-teacher': "O'qituvchi paneli",
            'login-parent': 'Ota-ona ko\'rinishi',
            'form-username': 'Foydalanuvchi nomi/Elektron pochta',
            'form-password': 'Parol',
            'btn-login': 'Portalga kirish',
            'login-note': "Faqat ro'yxatdan o'tgan o'quvchilar, o'qituvchilar va ota-onalar uchun kirish cheklangan."
        }
    };

    function updateLanguage(lang) {
        // Update all elements with data-key
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.dataset.key;
            
            if (translations[lang] && translations[lang][key]) {
                const translation = translations[lang][key];
                
                // Handle different element types
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'SELECT') {
                    // Handle option elements inside select
                    const options = element.querySelectorAll('option[data-key]');
                    options.forEach(option => {
                        const optionKey = option.dataset.key;
                        if (translations[lang][optionKey]) {
                            option.textContent = translations[lang][optionKey];
                        }
                    });
                    // If the select itself has data-key (like for default option)
                    if (element.value === '' && translations[lang][key]) {
                        const firstOption = element.querySelector('option[value=""]');
                        if (firstOption) {
                            firstOption.textContent = translations[lang][key];
                        }
                    }
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Save to localStorage
        localStorage.setItem('wunderkind-lang', lang);
        
        // Update active button state
        langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        // Show notification with green theme
        const message = lang === 'en' 
            ? 'Language switched to English' 
            : "Til o'zgartirildi: O'zbekcha";
        showLanguageNotification(message, lang);
    }

    // Add click handlers to language buttons
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.dataset.lang;
            updateLanguage(lang);
        });
    });

    // Initialize with saved language or default
    const savedLang = localStorage.getItem('wunderkind-lang') || 'en';
    updateLanguage(savedLang);
}

function showLanguageNotification(message, lang) {
    // Remove any existing notifications
    document.querySelectorAll('.language-notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'language-notification';
    
    const isEnglish = lang === 'en';
    const icon = isEnglish ? '🇬🇧' : '🇺🇿';
    const title = isEnglish ? 'Language Changed' : "Til o'zgartirildi";
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="font-size: 1.8rem;">${icon}</div>
            <div>
                <div style="font-weight: 700; font-size: 1.1rem;">${title}</div>
                <div style="font-size: 0.9rem; opacity: 0.9;">${message}</div>
            </div>
            <div style="margin-left: auto; color: #fff; background: #28a745; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; font-weight: bold;">✓</div>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 16px 20px;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        border-radius: 10px;
        font-weight: 600;
        z-index: 9998;
        animation: slideInRight 0.5s ease;
        box-shadow: 0 5px 20px rgba(40, 167, 69, 0.4);
        border-left: 4px solid #1e7e34;
        min-width: 320px;
        max-width: 350px;
        backdrop-filter: blur(10px);
        font-family: 'Open Sans', sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Add animation styles
if (!document.getElementById('language-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'language-notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}
