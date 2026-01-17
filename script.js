document.addEventListener('DOMContentLoaded', () => {
    
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;

    window.onpageshow = function(event) {
        if (event.persisted) {
            window.location.reload();
        }
    };

    function applyTheme() {
        if (localStorage.getItem('theme') === 'light') {
            body.classList.add('light-theme');
        } else {
            body.classList.remove('light-theme');
        }
    }

    applyTheme();
    
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
        });
    }

    const navbar = document.getElementById('stickyNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) navbar.classList.add('visible');
        else navbar.classList.remove('visible');
    });

    const translations = {
        en: {
            nav_about: "About",
            nav_calc: "Calculator",
            nav_hww: "How we work",
            nav_cases: "Cases",
            nav_formats: "Formats",
            nav_contacts: "Contacts",
            btn_work: "Let's work together!",
            hero_title: "We create AI influencers<br>for your brand",
            phone_title: "We create AI influencers<br>for your brand",
            phone_sub: "Viral content for your industry without filming,<br>production, or your involvement",
            btn_work_large: "Let's work together!",
            industry_title: "AI Influencers for Your Industry",
            text_block_1: "We create digital influencers who speak on behalf of your brand.",
            text_block_2: "We understand how algorithms work – and we use that to make your content go viral.",
            stats_title: "We scale brands through content and AI influencers",
            stat_desc_1: "new videos per month",
            stat_desc_2: "reels created",
            hww_title: "How We Work",
            week_1: "Week 1",
            week_2: "Week 2",
            week_3: "Week 3",
            card_research: "Research trends in<br>your niche",
            card_collect: "Collect viral content<br>formats",
            card_avatar: "Create the avatar",
            card_plan: "Build the content plan",
            card_publish: "Publish 2+ reels a day",
            card_analyze: "Analyze the results",
            plat_title: "Platforms we work with",
            cases_title: "Cases",
            case1_title: "Crypto AI Influencer",
            case1_stat1: "Views grew from 14.9k to 84.9k – 5.7x increase",
            case1_stat2: "16 viral videos (135K-1M views)",
            case1_stat3: "600K views in the first month",
            case1_stat4: "+25,000 followers",
            case2_title: "AI & Tech Blogger",
            case2_stat1: "Average reach per reel – 37k",
            case2_stat2: "Total monthly reel reach – 300k",
            case2_stat3: "9 viral reels reached from 154k to 1.2M views",
            case2_stat4: "+12,000 new followers",
            case3_title: "B2b Agency Founder",
            case3_stat1: "Average reach per reel – 63k",
            case3_stat2: "Total monthly reel reach – 2M",
            case3_stat3: "9 viral reels reached from 100k to 700k views",
            case3_stat4: "+9,000 new followers",
            btn_create_ai: "Create your AI influencer",
            formats_title: "Formats",
            fmt_half: "1/2 screen",
            fmt_full: "Full screen",
            fmt_ugc: "UGC",
            fmt_nobg: "No background",
            trend_title: "Create trending content<br>more efficiently",
            trend_sub: "Grow micro-influencers who speak for your brand, test ideas quickly, and<br>scale several times faster",
            calc_main_title: "Want to estimate your reach?<br>Calculate it yourself!",
            calc_projected: "Your projected reach:",
            calc_viral_videos: "Number of viral videos",
            calc_months: "Number of months",
            calc_industry_label: "Industry",
            btn_create_ai_calc: "Create your AI influencer"
        },
        ru: {
            nav_about: "О нас",
            nav_calc: "Калькулятор",
            nav_hww: "Как мы работаем",
            nav_cases: "Кейсы",
            nav_formats: "Форматы",
            nav_contacts: "Контакты",
            btn_work: "Работать вместе!",
            hero_title: "Создаем AI инфлюэнсеров<br>для вашего бренда",
            phone_title: "Создаем AI инфлюэнсеров<br>для вашего бренда",
            phone_sub: "Виральный контент для вашей ниши без съемок,<br>продакшена и вашего участия",
            btn_work_large: "Работать вместе!",
            industry_title: "AI Инфлюэнсеры для вашей ниши",
            text_block_1: "Мы создаем цифровых инфлюэнсеров, говорящих от лица вашего бренда.",
            text_block_2: "Мы знаем, как работают алгоритмы, и используем это для создания вирального контента.",
            stats_title: "Масштабируем бренды через контент и AI инфлюэнсеров",
            stat_desc_1: "новых видео в месяц",
            stat_desc_2: "reels создано",
            hww_title: "Как мы работаем",
            week_1: "Неделя 1",
            week_2: "Неделя 2",
            week_3: "Неделя 3",
            card_research: "Анализ трендов в<br>вашей нише",
            card_collect: "Сбор виральных<br>форматов",
            card_avatar: "Создание аватара",
            card_plan: "Создание контент-плана",
            card_publish: "Публикация 2+ рилс в день",
            card_analyze: "Анализ результатов",
            plat_title: "Платформы, с которыми работаем",
            cases_title: "Кейсы",
            case1_title: "Крипто AI Инфлюэнсер",
            case1_stat1: "Просмотры выросли с 14.9k до 84.9k – рост в 5.7x",
            case1_stat2: "16 виральных видео (135K-1M просмотров)",
            case1_stat3: "600K просмотров за первый месяц",
            case1_stat4: "+25,000 подписчиков",
            case2_title: "AI & Tech Блогер",
            case2_stat1: "Средний охват рилс – 37k",
            case2_stat2: "Общий охват рилс в месяц – 300k",
            case2_stat3: "9 виральных рилс от 154k до 1.2M просмотров",
            case2_stat4: "+12,000 новых подписчиков",
            case3_title: "Основатель B2B Агентства",
            case3_stat1: "Средний охват рилс – 63k",
            case3_stat2: "Общий охват рилс в месяц – 2M",
            case3_stat3: "9 виральных рилс от 100k до 700k просмотров",
            case3_stat4: "+9,000 новых подписчиков",
            btn_create_ai: "Создать своего AI инфлюэнсера",
            formats_title: "Форматы",
            fmt_half: "1/2 экрана",
            fmt_full: "Полный экран",
            fmt_ugc: "UGC контент",
            fmt_nobg: "Без фона",
            trend_title: "Создавайте трендовый контент<br>эффективнее",
            trend_sub: "Растите микро-инфлюэнсеров для бренда, тестируйте идеи быстро и<br>масштабируйтесь в несколько раз быстрее",
            calc_main_title: "Хотите оценить охват?<br>Рассчитайте сами!",
            calc_projected: "Ваш прогнозируемый охват:",
            calc_viral_videos: "Кол-во виральных видео",
            calc_months: "Кол-во месяцев",
            calc_industry_label: "Индустрия",
            btn_create_ai_calc: "Создать своего AI инфлюэнсера"
        }
    };

    const langBtns = document.querySelectorAll('.lang-btn');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    function setLanguage(lang) {
        localStorage.setItem('lang', lang);
        
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    const images = document.querySelectorAll('.remove-bg-target');
    images.forEach(img => {
        const removeBackground = () => {
            try {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
                ctx.drawImage(img, 0, 0);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    
                    if (r > 200 && g > 200 && b > 200) {
                        data[i + 3] = 0; 
                    }
                }
                ctx.putImageData(imageData, 0, 0);
                img.src = canvas.toDataURL();
            } catch (e) {
                console.log("CORS restrictions may apply locally.");
            }
        };
        
        if (img.complete) removeBackground();
        else img.onload = removeBackground;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.scroll-anim, .phone-gallery, .footer-cta, .footer-bottom, .smile-wrapper, .trending-section .section-title, .trending-section .section-subtitle, .new-calc-card, .calc-cta-wrapper, .calc-header').forEach(el => observer.observe(el));

    const arcItems = document.querySelectorAll('.arc-item');
    if(arcItems.length > 0) {
        let rotation = 0;
        const speed = 0.04; 
        
        const spacing = 360 / arcItems.length; 

        function animateWheel() {
            rotation += speed;
            
            arcItems.forEach((item, index) => {
                let currentAngle = rotation + (index * spacing);
                item.style.transform = `rotate(${currentAngle}deg)`;
            });

            requestAnimationFrame(animateWheel);
        }

        animateWheel();
    }

    const rangeVideos = document.getElementById('rangeVideos');
    const rangeMonths = document.getElementById('rangeMonths');
    const valVideos = document.getElementById('valVideos');
    const valMonths = document.getElementById('valMonths');
    const finalReach = document.getElementById('finalReach');
    const indPills = document.querySelectorAll('.ind-pill');

    let currentIndustry = 'other';

    const coeffs = {
        crypto: [48000, 48000, 91000, 217750, 492000, 807500],
        other: [30000, 35000, 60000, 150000, 300000, 500000]
    };

    function formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'k';
        }
        return num;
    }

    function calculate() {
        const videos = parseInt(rangeVideos.value);
        const months = parseInt(rangeMonths.value);

        valVideos.textContent = videos;
        valMonths.textContent = months;

        const multiplier = coeffs[currentIndustry][months - 1];
        const reach = videos * multiplier;

        finalReach.textContent = formatNumber(reach);
    }

    if(rangeVideos && rangeMonths) {
        rangeVideos.addEventListener('input', calculate);
        rangeMonths.addEventListener('input', calculate);

        indPills.forEach(pill => {
            pill.addEventListener('click', () => {
                indPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                currentIndustry = pill.getAttribute('data-type');
                calculate();
            });
        });

        calculate();
    }
});