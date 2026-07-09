document.addEventListener('DOMContentLoaded', () => {
    // i18n Translation Dictionary
    const translations = {
        ar: {
            "site.title": "ملف مهني | خبير إدارة البيانات والإكسيل",
            "nav.home": "الرئيسية",
            "nav.about": "نبذة",
            "nav.experience": "الخبرة",
            "nav.projects": "المشاريع",
            "nav.skills": "المهارات",
            "nav.contact": "التواصل",
            "nav.cv": "CV",
            "hero.name": "Fath AL Rahman Aljaili<br>معلومات شخصية",
            "hero.headline": "أخصائي إدارة بيانات | خبير إكسيل | محترف أساسيات إدارة المشاريع",
            "hero.description": "أساعد المؤسسات في تنظيم، تحليل، وإدارة البيانات بكفاءة عالية، مع تقديم دعم استراتيجي للمشاريع من خلال التخطيط الدقيق والتقارير التحليلية.",
            "hero.btnWork": "مشاهدة أعمالي <i class=\"fas fa-arrow-left\"></i>",
            "hero.btnContact": "تواصل معي",
            
            "about.title": "نبذة شخصية",
            "about.subtitle": "خريج تقنية معلومات ومحلل بيانات شغوف",
            "about.p1": "متخصص في إدارة البيانات بخبرة واسعة في استخدام Microsoft Excel المتقدم لتحويل البيانات المعقدة إلى رؤى واضحة وقابلة للتنفيذ. أمتلك مهارات قوية في تنسيق المشاريع، التخطيط الاستراتيجي، وحل المشكلات بفعالية. أركز دائماً على الدقة، التنظيم، والعمل الجماعي لتحقيق أفضل النتائج.",
            "about.p2": "خريج تقنية معلومات من جامعة كرري مع أساس متين في تطوير الويب، الدعم الفني، تحليل البيانات، والأمن السيبراني. شغوف بالذكاء الاصطناعي، التسويق الرقمي، وبناء الحلول التقنية القابلة للتوسع. حاصل على العديد من الشهادات المعترف بها دولياً في مختلف المجالات، ومبادر لتنفيذ المشاريع الأكاديمية والمستقلة بدقة واحترافية.",
            
            "leadership.title": "القيادة والإنجازات",
            "leadership.text": "تحليل بيانات التسويق وتطوير الرؤى الاستراتيجية - الدعم الفني لتقنية المعلومات وتحسين تجربة المستخدم - النمو المهني في مجالات الذكاء الاصطناعي والتسويق الرقمي",
            
            "experience.title": "الخبرة المهنية",
            "experience.subtitle": "المسيرة الوظيفية والإنجازات",
            "exp.item1.company": "جامعة كرري – السودان",
            "exp.item1.date": "2020 - 2025",
            "exp.item1.desc": "مشروع التخرج - تطوير الويب: تصميم وتطوير موقع ويب متكامل (Full‑Stack) باستخدام HTML, CSS, JavaScript, وPHP. ربط الواجهة الأمامية بقاعدة بيانات محلية باستخدام XAMPP وMySQL. نشر واختبار نماذج المستخدم وصفحات المحتوى الديناميكية. استخدام Git وGitHub للتحكم في النسخ والتعاون البرمجي.",
            "exp.item2.company": "المشاريع المستقلة",
            "exp.item2.date": "مشاريع شخصية",
            "exp.item2.desc": "بناء العديد من صفحات الهبوط والمواقع النموذجية للتعلم والتجربة. ممارسة التصميم المتجاوب ومبادئ تجربة المستخدم (UI/UX) الأساسية لضمان تصفح مريح عبر جميع الأجهزة.",
            "exp.item3.company": "منسق تقارير ومشاريع",
            "exp.item3.date": "مؤسسة التطوير الإداري | 2020 - 2022",
            "exp.item3.desc": "تخطيط الجداول الزمنية للمشاريع، وإعداد تقارير سير العمل الدورية، وتنسيق المهام بين الفرق المختلفة لضمان تسليم المشاريع بكفاءة وفي الوقت المحدد.",
            
            "education.title": "التعليم الأكاديمي",
            "education.subtitle": "المؤهلات العلمية",
            "edu.item1.title": "جامعة كرري – السودان",
            "edu.item1.degree": "بكالوريوس تقنية المعلومات (2020 – 2025)",
            "edu.item1.desc": "التركيز الأكاديمي على تطوير تطبيقات الويب، تحليل وهيكلة البيانات، ومبادئ الأمن السيبراني وشبكات الحاسوب.",
            
            "certificates.title": "الشهادات المهنية",
            "certificates.subtitle": "الاعتمادات الدولية والتدريب",
            "cert.item1.title": "Google IT Support – Coursera",
            "cert.item1.desc": "أساسيات الدعم الفني وتقنية المعلومات الشاملة.",
            "cert.item2.title": "Customer Service – King Faisal University via Coursera",
            "cert.item2.desc": "مهارات خدمة العملاء المتميزة والاتصال الفعال.",
            "cert.item3.title": "Introduction to Social Media Marketing – Coursera",
            "cert.item3.desc": "أساسيات التسويق الرقمي وبناء الحملات عبر شبكات التواصل الاجتماعي.",
            "cert.item4.title": "Work Smarter, Not Harder – University of California via Coursera",
            "cert.item4.desc": "تقنيات الإنتاجية الشخصية وإدارة الوقت بكفاءة.",
            "cert.item5.title": "Excel Basics for Data Analysis – IBM via Coursera",
            "cert.item5.desc": "أساسيات استخدام Excel في معالجة وتحليل البيانات الكبيرة.",
            "cert.item6.title": "HTML, CSS, and JavaScript – Johns Hopkins University via Coursera",
            "cert.item6.desc": "أساسيات ومبادئ تطوير صفحات ومواقع الويب التفاعلية.",
            "cert.item7.title": "AI for Everyone – Coursera",
            "cert.item7.desc": "مفاهيم الذكاء الاصطناعي الأساسية وتأثيرها على الأعمال والمستقبل.",
            "cert.item8.title": "Introduction to Cybersecurity – Cisco Networking Academy",
            "cert.item8.desc": "مبادئ الأمن السيبراني وحماية المعلومات والبيانات من المخاطر الرقمية.",
            "cert.item9.title": "IBM Data Analysis",
            "cert.item9.desc": "مهارات تحليل البيانات وهيكلتها المتقدمة باستخدام Excel.",
            "cert.item10.title": "Project Management",
            "cert.item10.desc": "أساسيات ومفاهيم إدارة المشاريع الاحترافية وتنسيق المهام.",
            
            "projects.title": "المشاريع التقنية",
            "projects.subtitle": "أبرز الأعمال التي قمت بتنفيذها",
            "proj.item1.title": "نظام مراقبة الأداء (KPIs)",
            "proj.item1.desc": "تطوير لوحة تحكم تفاعلية باستخدام Excel تتيح للإدارة تتبع الأداء اللحظي لجميع الأقسام.",
            "proj.item1.btn": "معاينة",
            "proj.item2.title": "أتمتة تقارير التكاليف",
            "proj.item2.desc": "بناء نموذج مالي مؤتمت بالكامل لتقليل الوقت المستغرق في إعداد التقارير الشهرية بنسبة 70%.",
            
            "services.title": "الخدمات المهنية",
            "services.subtitle": "ما يمكنني تقديمه لمشروعك القادم",
            "serv.item1.title": "تطوير لوحات الإكسيل",
            "serv.item1.desc": "بناء لوحات معلومات (Dashboards) احترافية تتيح تتبع مؤشرات الأداء بدقة وسهولة.",
            "serv.item2.title": "إدارة وهيكلة البيانات",
            "serv.item2.desc": "تنظيم البيانات الكبيرة، تنظيفها، وتحويلها إلى هياكل منظمة تدعم اتخاذ القرار.",
            "serv.item3.title": "دعم إدارة المشاريع",
            "serv.item3.desc": "تخطيط الجداول الزمنية، متابعة المهام، وإعداد التقارير الدورية لضمان نجاح المشاريع.",
            
            "testimonials.title": "قالوا عني",
            "testimonials.subtitle": "آراء العملاء والزملاء في العمل",
            "test.item1.quote": "\"احترافية عالية ودقة متناهية في التعامل مع البيانات المعقدة. استطاع تحويل تقاريرنا اليدوية إلى نظام مؤتمت بالكامل.\"",
            "test.item1.author": "محمد أحمد",
            "test.item1.role": "مدير مشاريع",
            "test.item2.quote": "\"خبير حقيقي في الإكسيل، لوحات التحكم التي صممها لنا غيرت طريقة فهمنا لأداء العمل اليومي.\"",
            "test.item2.author": "سارة علي",
            "test.item2.role": "محللة أعمال",
            
            "blog.title": "المدونة والمعرفة",
            "blog.subtitle": "مقالات وأفكار في إدارة البيانات والإكسيل",
            "blog.item1.title": "أهمية تنظيف البيانات في المشاريع",
            "blog.item1.desc": "لماذا يعتبر تنظيف البيانات الخطوة الأهم قبل البدء في أي تحليل إحصائي أو عرض بياني...",
            "blog.item2.title": "نصائح احترافية في الإكسيل المتقدم",
            "blog.item2.desc": "تعرف على 5 دوال ستوفر عليك ساعات من العمل اليدوي المرهق في تجميع البيانات...",
            "blog.readMore": "اقرأ المزيد",
            
            "skills.title": "المهارات",
            "skills.subtitle": "القدرات التقنية والسلوكية",
            "skills.tech.title": "المهارات التقنية",
            "skills.tech.item1": "Advanced Excel (VBA, Power Query)",
            "skills.tech.item2": "Data Cleaning & Management",
            "skills.tech.item3": "Dashboards & Reporting",
            "skills.tech.item4": "Project Scheduling (Gantt Charts)",
            "skills.tech.item5": "Data Analysis Tools",
            "skills.tech.item6": "SQL Basics",
            "skills.soft.title": "المهارات السلوكية",
            "skills.soft.item1": "حل المشكلات",
            "skills.soft.item2": "Operating Systems: Windows, Linux",
            "skills.soft.item3": "Programming: HTML, CSS, JavaScript, PHP",
            "skills.soft.item4": "Tools: Git, GitHub, XAMPP, Microsoft Office (Word, Excel, PowerPoint)",
            "skills.soft.item5": "Data Handling: Excel for reporting and analysis",
            "skills.soft.item6": "Cybersecurity: Basic awareness and principles (Cisco)",
            "skills.soft.item7": "Soft Skills: Problem-solving, Customer support & communication, Time management & attention to detail, Teamwork and continuous learning",
            "skills.soft.item8": "العمل الجماعي",
            "skills.soft.item9": "التفكير التحليلي",
            
            "stats.item1": "سنوات خبرة",
            "stats.item2": "مشروع مكتمل",
            "stats.item3": "تقرير مبني",
            "stats.item4": "شهادات دولية",
            
            "contact.title": "تواصل معي",
            "contact.subtitle": "دعنا نناقش الفرص المتاحة وكيف يمكنني مساعدتك في مشروعك القادم",
            "contact.info.email.title": "البريد الإلكتروني",
            "contact.info.whatsapp.title": "واتساب / هاتف",
            "contact.info.location.title": "الموقع",
            "contact.info.location.desc": "السودان - الخرطوم",
            "contact.info.linkedin.title": "لينكد إن",
            "contact.form.name": "الاسم الكريم",
            "contact.form.email": "البريد الإلكتروني",
            "contact.form.msg": "رسالتك أو استفسارك...",
            "contact.form.submit": "إرسال الرسالة <i class=\"fas fa-paper-plane\"></i>",
            
            "footer.text": "© 2026 [فتح الرحمن]. جميع الحقوق محفوظة.",
            
            "chat.header.title": "مساعد فتح الرحمن الذكي",
            "chat.header.status": "متصل الآن",
            "chat.welcome.greeting": "مرحباً بك! 👋 أنا المساعد الذكي لـ <strong>فتح الرحمن الجيلي</strong>.",
            "chat.welcome.prompt": "كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن مهاراتي، مشاريعي، خبراتي، أو طلب تحميل سيرتي الذاتية وطرق التواصل معي.",
            "chat.time.now": "الآن",
            "chat.quick.skills": "🛠️ ما هي مهاراتك؟",
            "chat.quick.projects": "📁 أبرز المشاريع",
            "chat.quick.certs": "🎓 الشهادات المهنية",
            "chat.quick.contact": "📞 كيف أتواصل معك؟",
            "chat.quick.cv": "📄 تحميل الـ CV",
            "chat.footer.input": "اكتب سؤالك هنا..."
        },
        en: {
            "site.title": "Professional Portfolio | Data Management & Excel Expert",
            "nav.home": "Home",
            "nav.about": "About",
            "nav.experience": "Experience",
            "nav.projects": "Projects",
            "nav.skills": "Skills",
            "nav.contact": "Contact",
            "nav.cv": "CV",
            "hero.name": "Fath AL Rahman Aljaili<br>Personal Portfolio",
            "hero.headline": "Data Management Specialist | Excel Expert | Project Management Professional",
            "hero.description": "I help organizations organize, analyze, and manage data with high efficiency, while providing strategic support for projects through precise planning and analytical reporting.",
            "hero.btnWork": "View My Work <i class=\"fas fa-arrow-right\"></i>",
            "hero.btnContact": "Contact Me",
            
            "about.title": "About Me",
            "about.subtitle": "IT Graduate & Passionate Data Analyst",
            "about.p1": "Data management specialist with extensive experience in advanced Microsoft Excel to transform complex data into clear, actionable insights. I possess strong skills in project coordination, strategic planning, and effective problem-solving. I always focus on accuracy, organization, and teamwork to achieve the best results.",
            "about.p2": "Information Technology graduate from Karary University with a strong foundation in web development, IT support, data analysis, and cybersecurity. Passionate about artificial intelligence, digital marketing, and building scalable technical solutions. Certified in various internationally recognized programs and involved in multiple independent and academic tech projects. Highly motivated, customer-focused, and detail-oriented.",
            
            "leadership.title": "Leadership & Achievements",
            "leadership.text": "Marketing data analysis and strategic insight development - IT support and enhancing user experience - Career growth in AI and digital marketing fields",
            
            "experience.title": "Professional Experience",
            "experience.subtitle": "Career Path & Achievements",
            "exp.item1.company": "Karary University – Sudan",
            "exp.item1.date": "2020 - 2025",
            "exp.item1.desc": "GRADUATION PROJECT – WEB DEVELOPMENT: Designed and developed a full‑stack website using HTML, CSS, JavaScript, and PHP. Connected frontend with a local database using XAMPP and MySQL. Deployed and tested dynamic user forms and content pages. Used Git & GitHub for version control and collaboration.",
            "exp.item2.company": "Personal Projects",
            "exp.item2.date": "Independent Projects",
            "exp.item2.desc": "Built several landing pages and prototype websites for learning and experimentation. Practiced responsive design and basic UI/UX principles to ensure seamless experience across all devices.",
            "exp.item3.company": "Reports & Projects Coordinator",
            "exp.item3.date": "Management Development Institution | 2020 - 2022",
            "exp.item3.desc": "Planning project timelines, preparing periodic workflow reports, and coordinating tasks between different teams to ensure efficient and timely project delivery.",
            
            "education.title": "Academic Education",
            "education.subtitle": "Academic Qualifications",
            "edu.item1.title": "Karary University – Sudan",
            "edu.item1.degree": "Bachelor of Information Technology (2020 – 2025)",
            "edu.item1.desc": "Academic focus on web application development, data structuring and analysis, and cybersecurity principles and computer networks.",
            
            "certificates.title": "Professional Certifications",
            "certificates.subtitle": "International Accreditations & Training",
            "cert.item1.title": "Google IT Support – Coursera",
            "cert.item1.desc": "Comprehensive IT and technical support fundamentals.",
            "cert.item2.title": "Customer Service – King Faisal University via Coursera",
            "cert.item2.desc": "Exceptional customer service skills and effective communication.",
            "cert.item3.title": "Introduction to Social Media Marketing – Coursera",
            "cert.item3.desc": "Digital marketing basics and social media campaign building.",
            "cert.item4.title": "Work Smarter, Not Harder – University of California via Coursera",
            "cert.item4.desc": "Personal productivity and time management techniques.",
            "cert.item5.title": "Excel Basics for Data Analysis – IBM via Coursera",
            "cert.item5.desc": "Excel fundamentals in processing and analyzing large datasets.",
            "cert.item6.title": "HTML, CSS, and JavaScript – Johns Hopkins University via Coursera",
            "cert.item6.desc": "Fundamentals and principles of interactive web development.",
            "cert.item7.title": "AI for Everyone – Coursera",
            "cert.item7.desc": "Core artificial intelligence concepts and business impacts.",
            "cert.item8.title": "Introduction to Cybersecurity – Cisco Networking Academy",
            "cert.item8.desc": "Cybersecurity principles, information protection and risk management.",
            "cert.item9.title": "IBM Data Analysis",
            "cert.item9.desc": "Advanced data analysis and structuring using Excel.",
            "cert.item10.title": "Project Management",
            "cert.item10.desc": "Professional project management foundations and task coordination.",
            
            "projects.title": "Technical Projects",
            "projects.subtitle": "Key Projects Completed",
            "proj.item1.title": "KPI Monitoring System",
            "proj.item1.desc": "Developing an interactive dashboard using Excel that allows management to track real-time performance across all departments.",
            "proj.item1.btn": "Preview",
            "proj.item2.title": "Cost Report Automation",
            "proj.item2.desc": "Building a fully automated financial model to reduce the time spent preparing monthly reports by 70%.",
            
            "services.title": "Professional Services",
            "services.subtitle": "What I Can Offer for Your Next Project",
            "serv.item1.title": "Excel Dashboards Development",
            "serv.item1.desc": "Building professional dashboards that allow tracking key performance indicators accurately and easily.",
            "serv.item2.title": "Data Management & Structuring",
            "serv.item2.desc": "Organizing, cleaning, and transforming big data into organized structures that support decision-making.",
            "serv.item3.title": "Project Management Support",
            "serv.item3.desc": "Planning timelines, tracking tasks, and preparing periodic reports to ensure project success.",
            
            "testimonials.title": "Testimonials",
            "testimonials.subtitle": "Client and Colleague Reviews",
            "test.item1.quote": "\"High professionalism and extreme accuracy in handling complex data. He was able to transform our manual reports into a fully automated system.\"",
            "test.item1.author": "Mohamed Ahmed",
            "test.item1.role": "Project Manager",
            "test.item2.quote": "\"A true Excel expert. The dashboards he designed for us changed how we understand daily business performance.\"",
            "test.item2.author": "Sarah Ali",
            "test.item2.role": "Business Analyst",
            
            "blog.title": "Blog & Knowledge",
            "blog.subtitle": "Articles & Ideas in Data Management & Excel",
            "blog.item1.title": "The Importance of Data Cleaning in Projects",
            "blog.item1.desc": "Why data cleaning is the most important step before starting any statistical analysis or graphical display...",
            "blog.item2.title": "Professional Tips in Advanced Excel",
            "blog.item2.desc": "Learn about 5 functions that will save you hours of exhausting manual work in collecting data...",
            "blog.readMore": "Read More",
            
            "skills.title": "Skills",
            "skills.subtitle": "Technical & Behavioral Skills",
            "skills.tech.title": "Technical Skills",
            "skills.tech.item1": "Advanced Excel (VBA, Power Query)",
            "skills.tech.item2": "Data Cleaning & Management",
            "skills.tech.item3": "Dashboards & Reporting",
            "skills.tech.item4": "Project Scheduling (Gantt Charts)",
            "skills.tech.item5": "Data Analysis Tools",
            "skills.tech.item6": "SQL Basics",
            "skills.soft.title": "Behavioral Skills",
            "skills.soft.item1": "Problem Solving",
            "skills.soft.item2": "Operating Systems: Windows, Linux",
            "skills.soft.item3": "Programming: HTML, CSS, JavaScript, PHP",
            "skills.soft.item4": "Tools: Git, GitHub, XAMPP, Microsoft Office (Word, Excel, PowerPoint)",
            "skills.soft.item5": "Data Handling: Excel for reporting and analysis",
            "skills.soft.item6": "Cybersecurity: Basic awareness and principles (Cisco)",
            "skills.soft.item7": "Soft Skills: Problem-solving, Customer support & communication, Time management & attention to detail, Teamwork and continuous learning",
            "skills.soft.item8": "Teamwork",
            "skills.soft.item9": "Analytical Thinking",
            
            "stats.item1": "Years of Experience",
            "stats.item2": "Completed Projects",
            "stats.item3": "Reports Built",
            "stats.item4": "International Certificates",
            
            "contact.title": "Contact Me",
            "contact.subtitle": "Let's discuss available opportunities and how I can help in your next project",
            "contact.info.email.title": "Email",
            "contact.info.whatsapp.title": "WhatsApp / Phone",
            "contact.info.location.title": "Location",
            "contact.info.location.desc": "Khartoum, Sudan",
            "contact.info.linkedin.title": "LinkedIn",
            "contact.form.name": "Your Name",
            "contact.form.email": "Email Address",
            "contact.form.msg": "Your Message or Inquiry...",
            "contact.form.submit": "Send Message <i class=\"fas fa-paper-plane\"></i>",
            
            "footer.text": "© 2026 [Fath Al Rahman]. All rights reserved.",
            
            "chat.header.title": "Fath Al Rahman's AI Assistant",
            "chat.header.status": "Active Now",
            "chat.welcome.greeting": "Welcome! 👋 I am the AI Assistant of <strong>Fath Al Rahman Aljaili</strong>.",
            "chat.welcome.prompt": "How can I help you today? You can ask me about my skills, projects, experience, or request to download my CV and ways to contact me.",
            "chat.time.now": "Now",
            "chat.quick.skills": "🛠️ What are your skills?",
            "chat.quick.projects": "📁 Key Projects",
            "chat.quick.certs": "🎓 Professional Certificates",
            "chat.quick.contact": "📞 How to contact you?",
            "chat.quick.cv": "📄 Download CV",
            "chat.footer.input": "Type your question here..."
        }
    };

    // Update Page Content Based on Selected Language
    const updateLanguage = (lang) => {
        document.documentElement.setAttribute('lang', lang);
        const body = document.body;
        body.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');

        // Translate text contents
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        // Update language toggle button visual text
        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) {
            langToggle.innerText = lang === 'en' ? 'AR' : 'EN';
        }
    };

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
    });

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Language Toggle Listener
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('lang') === 'en' ? 'ar' : 'en';
            updateLanguage(currentLang);
            localStorage.setItem('language', currentLang);
        });
    }

    // Check saved language
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        updateLanguage(savedLanguage);
    } else {
        updateLanguage('ar'); // Default language is Arabic
    }

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.8rem 0';
            navbar.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar.style.padding = '1.2rem 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                observer.unobserve(statsSection);
            }
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentLang = document.documentElement.getAttribute('lang') || 'ar';
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = currentLang === 'en' ? 'Sending... <i class="fas fa-spinner fa-spin"></i>' : 'جاري الإرسال... <i class="fas fa-spinner fa-spin"></i>';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = currentLang === 'en' ? 'Sent successfully! <i class="fas fa-check"></i>' : 'تم الإرسال بنجاح! <i class="fas fa-check"></i>';
                btn.style.background = '#10b981';
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // AI Chatbot Logic
    const chatbot = document.getElementById('ai-chatbot');
    const chatbotTrigger = document.getElementById('chatbot-trigger');
    const closeChatbot = document.getElementById('close-chatbot');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInputForm = document.getElementById('chatbot-input-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const triggerBadge = chatbotTrigger.querySelector('.trigger-badge');

    // Toggle Chatbot Window
    chatbotTrigger.addEventListener('click', () => {
        chatbot.classList.toggle('active');
        if (chatbot.classList.contains('active')) {
            if (triggerBadge) {
                triggerBadge.style.display = 'none';
            }
            chatbotInput.focus();
        }
    });

    closeChatbot.addEventListener('click', () => {
        chatbot.classList.remove('active');
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatbot.classList.contains('active')) {
            chatbot.classList.remove('active');
        }
    });

    // Chatbot Knowledge Base & Bilingual NLP Engine
    const getBotResponse = (message) => {
        const msg = message.toLowerCase().trim();
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';

        if (currentLang === 'en') {
            // ==================== ENGLISH CHATBOT ENGINE ====================
            // 1. GREETINGS
            if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('welcome') || msg.includes('morning') || msg.includes('evening') || msg.includes('greetings')) {
                return `Hello! 👋 It is a pleasure to meet you. I am Fath Al Rahman's AI Assistant. I'm here to help you explore his career details, skills, and projects. How can I assist you today?`;
            }

            // 2. SKILLS
            if (msg.includes('skill') || msg.includes('excel') || msg.includes('data') || msg.includes('vba') || msg.includes('power query') || msg.includes('sql') || msg.includes('program') || msg.includes('web') || msg.includes('developer')) {
                return `Fath Al Rahman has solid technical and soft skills, including:<br><br>
                📊 **Advanced Excel:** Interactive KPI Dashboards, VBA scripting & macros, and Power Query for automated data pipelines.<br><br>
                📈 **Data Analytics & Reporting:** Organizing complex datasets and extracting clear, actionable business insights.<br><br>
                💻 **Web Development:** Full-stack fundamentals with HTML, CSS, JavaScript, and PHP/MySQL databases.<br><br>
                🛡️ **Cybersecurity:** Certified in basic security frameworks and network safety by Cisco.<br><br>
                🤝 **Soft Skills:** Detail-oriented problem solver, outstanding customer service, robust teamwork, and time management.`;
            }

            // 3. PROJECTS
            if (msg.includes('project') || msg.includes('work') || msg.includes('portfolio') || msg.includes('dashboard') || msg.includes('autom') || msg.includes('kpi') || msg.includes('invoice') || msg.includes('cost')) {
                return `Here are some of Fath Al Rahman's prominent projects:<br><br>
                📊 **KPI Monitoring Dashboard:** An advanced Excel interactive dashboard allowing real-time cross-departmental performance monitoring.<br><br>
                💰 **Financial Cost Report Automation:** A fully automated financial reporting model reducing report compilation time by 70%.<br><br>
                🌐 **Full-Stack Academic Project:** A complete web application built with HTML, CSS, JS, and PHP, connected to a MySQL database with user forms and authentication.<br><br>
                🎨 **Landing Pages & UI Prototypes:** Multiple responsive layouts crafted with extreme attention to visual details and UX standards.`;
            }

            // 4. CERTIFICATIONS & EDUCATION
            if (msg.includes('cert') || msg.includes('degree') || msg.includes('education') || msg.includes('study') || msg.includes('university') || msg.includes('course') || msg.includes('karary') || msg.includes('ibm') || msg.includes('google') || msg.includes('school')) {
                return `Fath Al Rahman holds several highly regarded certifications and academic qualifications:<br><br>
                🎓 **B.Sc. in Information Technology:** Karary University, Sudan (2020 - 2025).<br><br>
                🛠️ **Google IT Support Certificate:** Professional IT and network support on Coursera.<br><br>
                📊 **IBM Excel for Data Analysis:** Foundations of data handling and advanced spreadsheets.<br><br>
                🤝 **Customer Service:** Certified by King Faisal University via Coursera.<br><br>
                🚀 **AI for Everyone:** Certified AI concepts and applications by Coursera.`;
            }

            // 5. CONTACT
            if (msg.includes('contact') || msg.includes('call') || msg.includes('phone') || msg.includes('whatsapp') || msg.includes('email') || msg.includes('link') || msg.includes('address') || msg.includes('location') || msg.includes('number')) {
                return `I would be delighted to help you connect with Fath Al Rahman! You can reach out directly via:<br><br>
                🟢 **WhatsApp:** <a href="https://wa.me/249111171941" target="_blank" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">Chat directly on WhatsApp</a> or call \`+249111171941\`<br><br>
                📧 **Email:** <a href="mailto:Fatohi6671@gmail.com" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">Fatohi6671@gmail.com</a><br><br>
                🔗 **LinkedIn:** <a href="https://linkedin.com/in/fathalrahman" target="_blank" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">linkedin.com/in/fathalrahman</a><br><br>
                📍 **Location:** Khartoum, Sudan`;
            }

            // 6. CV
            if (msg.includes('cv') || msg.includes('resume') || msg.includes('pdf') || msg.includes('download')) {
                return `Certainly! You can download my complete professional CV in PDF format directly from the following link:<br><br>
                📄 <a href="file:///C:/Users/hp/Desktop/All%20CV/cv%20fath%20alrhman%20aljaili.pdf" class="btn btn-secondary" style="display: inline-flex; padding: 0.5rem 1rem; font-size: 0.85rem; border-radius: 8px; margin-top: 5px; color: var(--text-main); text-decoration: none;" download>Download CV (PDF) <i class="fas fa-download" style="margin-right: 5px;"></i></a>`;
            }

            // DEFAULT FALLBACK
            return `Thank you for your message! 😃 I didn't quite catch that. Please use the quick replies below to get instant information, or ask me directly about my skills, education, projects, or contact channels!`;
        } else {
            // ==================== ARABIC CHATBOT ENGINE ====================
            // 1. GREETINGS
            if (msg.includes('مرحبا') || msg.includes('مرحباً') || msg.includes('أهلا') || msg.includes('اهلا') || msg.includes('سلام') || msg.includes('هلو') || msg.includes('صباح') || msg.includes('مساء') || msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
                return `أهلاً بك! 👋 سعيد جداً بتواجدك في موقعي. أنا هنا لمساعدتك في معرفة كل ما تحتاجه عن مسيرتي المهنية وخبراتي كخبير إدارة بيانات وإكسيل. كيف يمكنني مساعدتك اليوم؟`;
            }

            // 2. SKILLS
            if (msg.includes('مهار') || msg.includes('excel') || msg.includes('اكسيل') || msg.includes('إكسيل') || msg.includes('تحليل') || msg.includes('برمج') || msg.includes('frontend') || msg.includes('backend') || msg.includes('sql') || msg.includes('skills') || msg.includes('قدرات')) {
                return `أمتلك مهارات تقنية قوية وخبرة واسعة تشمل:<br><br>
                📊 **إكسيل المتقدم (Advanced Excel):** بناء لوحات التحكم التفاعلية (Dashboards)، كتابة وحدات الماكرو وبرمجة VBA، واستخدام Power Query لتنظيف البيانات وهيكلتها.<br><br>
                📈 **تحليل البيانات (Data Analysis):** تحويل البيانات الكبيرة والمعقدة إلى تقارير ورؤى واضحة تخدم اتخاذ القرار الإداري.<br><br>
                💻 **برمجة وتطوير الويب:** خبرة في تقنيات Frontend (HTML, CSS, JavaScript) والـ Backend (PHP, MySQL).<br><br>
                🛡️ **أمن المعلومات (Cybersecurity):** أساسيات ومبادئ الأمن السيبراني المعتمدة من Cisco.<br><br>
                🤝 **المهارات السلوكية والناعمة:** حل المشكلات، خدمة العملاء والدعم الفني المتميز، العمل الجماعي، وإدارة الوقت ودقة الملاحظة.`;
            }

            // 3. PROJECTS
            if (msg.includes('مشروع') || msg.includes('مشاريع') || msg.includes('أعمال') || msg.includes('اعمال') || msg.includes('إنجاز') || msg.includes('dashboard') || msg.includes('لوح') || msg.includes('projects') || msg.includes('أتمت') || msg.includes('اتمت') || msg.includes('فاتورة') || msg.includes('تكاليف')) {
                return `من أبرز المشاريع التي قمت بإنجازها وتطويرها:<br><br>
                📊 **نظام مراقبة الأداء (KPI Dashboard):** لوحة تحكم تفاعلية متطورة للغاية باستخدام Excel تمكن الإدارات من متابعة مؤشرات الأداء الحيوية بشكل لحظي.<br><br>
                💰 **أتمتة تقارير التكاليف المالية:** نموذج مالي مؤتمت بالكامل قلل الوقت المستغرق في إعداد وتدقيق التقارير المالية الدورية بنسبة 70%.<br><br>
                🌐 **مشروع تخرج جامعي متكامل:** موقع ويب متكامل (Full-Stack) باستخدام HTML, CSS, JavaScript, PHP, وقاعدة بيانات MySQL لإدارة المستخدمين والمعلومات بكفاءة.<br><br>
                🎨 **تطوير العديد من المواقع والصفحات التعريفية:** نماذج وتصاميم لصفحات هبوط متعددة مع التركيز على تجربة المستخدم (UI/UX).`;
            }

            // 4. CERTIFICATIONS & EDUCATION
            if (msg.includes('شهادة') || msg.includes('شهادات') || msg.includes('كورسات') || msg.includes('كورس') || msg.includes('تعليم') || msg.includes('دراسة') || msg.includes('جامعة') || msg.includes('كرري') || msg.includes('تخرج') || msg.includes('certificate') || msg.includes('degree') || msg.includes('coursera')) {
                return `أحرص دائمًا على التطوير المستمر وحاصل على العديد من الشهادات والاعتمادات الدولية المرموقة:<br><br>
                🎓 **بكالوريوس تقنية المعلومات:** من جامعة كرري العريقة بالسودان (2020 - 2025).<br><br>
                🛠️ **Google IT Support:** شهادة احترافية متكاملة في الدعم الفني للمعلومات والشبكات من Coursera.<br><br>
                📊 **Excel Basics for Data Analysis:** شهادة معتمدة في تحليل البيانات بالإكسيل من شركة IBM العريقة.<br><br>
                🤝 **Customer Service:** شهادة في مهارات دعم العملاء والاتصال من جامعة الملك فيصل عبر Coursera.<br><br>
                📱 **Social Media Marketing:** أساسيات التسويق الرقمي عبر شبكات التواصل الاجتماعي من Coursera.<br><br>
                🚀 **AI for Everyone:** مقدمة في مفاهيم الذكاء الاصطناعي وتطبيقاته العملية من Coursera.`;
            }

            // 5. CONTACT
            if (msg.includes('تواصل') || msg.includes('اتصال') || msg.includes('هاتف') || msg.includes('واتس') || msg.includes('تلفون') || msg.includes('ايميل') || msg.includes('بريد') || msg.includes('موقع') || msg.includes('عنوان') || msg.includes('رقم') || msg.includes('contact') || msg.includes('phone') || msg.includes('email')) {
                return `يسعدني جدًا تواصلك معي للعمل معًا أو لمناقشة أي فرصة متاحة! يمكنك استخدام قنوات الاتصال النشطة التالية:<br><br>
                🟢 **واتساب مباشرة:** <a href="https://wa.me/249111171941" target="_blank" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">انقر هنا لمراسلتي على الواتساب</a> أو هاتفياً على الرقم: \`+249111171941\`<br><br>
                📧 **البريد الإلكتروني:** <a href="mailto:Fatohi6671@gmail.com" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">Fatohi6671@gmail.com</a><br><br>
                📍 **الموقع:** السودان - الخرطوم<br><br>
                🔗 **لينكد إن:** <a href="https://linkedin.com/in/fathalrahman" target="_blank" style="color: var(--secondary); font-weight: bold; text-decoration: underline;">linkedin.com/in/fathalrahman</a>`;
            }

            // 6. CV
            if (msg.includes('سيرة') || msg.includes('cv') || msg.includes('pdf') || msg.includes('ملف') || msg.includes('تحميل') || msg.includes('تنزيل') || msg.includes('resume')) {
                return `بكل سرور! يمكنك تحميل سيرتي الذاتية الكاملة بصيغة PDF مباشرة من خلال الرابط التالي:<br><br>
                📄 <a href="file:///C:/Users/hp/Desktop/All%20CV/cv%20fath%20alrhman%20aljaili.pdf" class="btn btn-secondary" style="display: inline-flex; padding: 0.5rem 1rem; font-size: 0.85rem; border-radius: 8px; margin-top: 5px; color: var(--text-main); text-decoration: none;" download>تنزيل السيرة الذاتية (CV) <i class="fas fa-download" style="margin-right: 5px;"></i></a>`;
            }

            // DEFAULT FALLBACK
            return `شكرًا لرسالتك! 😃 لم أستطع استيعاب سؤالك بدقة. ولكن يمكنك الاختيار من الأسئلة السريعة المتاحة بالأسفل لمعرفة ما تريد، أو يمكنك كتابة سؤال حول مهاراتي، مشاريعي، خبراتي، أو طرق التواصل معي مباشرة!`;
        }
    };

    // Append Message to Chat Body
    const appendMessage = (sender, content) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        const time = new Date().toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'ar-EG', { hour: '2-digit', minute: '2-digit' });
        const senderLabel = sender === 'bot' 
            ? (currentLang === 'en' ? 'Assistant' : 'مساعدك') 
            : (currentLang === 'en' ? 'You' : 'أنت');

        messageDiv.innerHTML = `
            <div class="message-content">
                ${content}
            </div>
            <span class="message-time">${senderLabel} • ${time}</span>
        `;

        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    // Show Typing Indicator
    const showTypingIndicator = () => {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.className = 'message bot-message temp-indicator';
        indicatorDiv.innerHTML = `
            <div class="message-content" style="padding: 0.5rem 1rem;">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        chatbotMessages.appendChild(indicatorDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        return indicatorDiv;
    };

    // Handle Bot Response Flow
    const handleBotResponse = (userQuery) => {
        const indicator = showTypingIndicator();

        setTimeout(() => {
            indicator.remove();
            const responseText = getBotResponse(userQuery);
            appendMessage('bot', responseText);
        }, 1200);
    };

    // Form Submission
    chatbotInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = chatbotInput.value.trim();
        if (!query) return;

        appendMessage('user', query);
        chatbotInput.value = '';

        handleBotResponse(query);
    });

    // Quick Replies Click Handler
    document.querySelectorAll('.quick-reply-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const replyType = btn.getAttribute('data-reply');
            const currentLang = document.documentElement.getAttribute('lang') || 'ar';
            let queryText = '';

            if (currentLang === 'en') {
                switch (replyType) {
                    case 'skills':
                        queryText = 'What are your technical and soft skills?';
                        break;
                    case 'projects':
                        queryText = 'Tell me about your key technical projects';
                        break;
                    case 'certs':
                        queryText = 'What professional certifications do you have?';
                        break;
                    case 'contact':
                        queryText = 'How can I contact you directly?';
                        break;
                    case 'cv':
                        queryText = 'I want to download your complete CV resume';
                        break;
                }
            } else {
                switch (replyType) {
                    case 'skills':
                        queryText = 'ما هي مهاراتك الفنية والشخصية؟';
                        break;
                    case 'projects':
                        queryText = 'حدثني عن أهم مشاريعك التقنية';
                        break;
                    case 'certs':
                        queryText = 'ما هي الشهادات المهنية التي حصلت عليها؟';
                        break;
                    case 'contact':
                        queryText = 'كيف يمكنني التواصل معك مباشرة؟';
                        break;
                    case 'cv':
                        queryText = 'أريد تحميل سيرتك الذاتية الكاملة CV';
                        break;
                }
            }

            if (queryText) {
                appendMessage('user', queryText);
                handleBotResponse(queryText);
            }
        });
    });
});
