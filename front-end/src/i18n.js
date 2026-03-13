import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    fr: {
        translation: {
            "common": {
                "dashboard": "Tableau de Bord",
                "projects": "Mes Projets",
                "messages": "Messagerie",
                "employees": "Mes Employés",
                "news": "Actualités",
                "weather": "Météo Locale",
                "settings": "Paramètres",
                "account": "Mon Compte",
                "logout": "Déconnexion",
                "search": "Rechercher...",
                "language": "Langue",
                "home": "Accueil",
                "about": "À propos",
                "contact": "Contact",
                "login": "Connexion",
                "register": "S'inscrire",
                "get_started": "Commencer",
                "learn_more": "En savoir plus",
                "support": "Support Technique",
                "save": "Enregistrer",
                "farmer": "Agriculteur",
                "admin": "Directeur Agence"
            },
            "login": {
                "title": "Connexion",
                "welcome": "Heureux de vous revoir parmi nous !",
                "username": "Nom d'utilisateur",
                "password": "Mot de passe",
                "forgot_password": "Oublié ?",
                "submit": "Se connecter",
                "or": "OU",
                "google": "Continuer avec Google",
                "new_user": "Nouveau sur Recolty ?",
                "create_account": "Créer un compte",
                "quick_access": "Accès Rapide (Test)"
            },
            "home": {
                "badge": "L'agriculture Marocaine en Mode IA",
                "hero_title": "L'intelligence digitale au service de votre terre.",
                "hero_desc": "La plateforme SaaS n°1 au Maroc pour la gestion intelligente et connectée des exploitations agricoles.",
                "trust_morocco": "MAROC",
                "trust_secure": "SÉCURISÉ",
                "trust_rating": "4.9/5"
            },
            "about": {
                "title": "À propos de Recolty",
                "desc": "Découvrez l'histoire, les valeurs et les visages derrière la première plateforme de gestion agricole intelligente.",
                "history_badge": "NOTRE HISTOIRE",
                "history_title": "Une idée née de la passion pour la terre",
                "history_text1": "Recolty n'est pas simplement une plateforme de gestion ; c'est le résultat d'une observation directe des défis auxquels font face nos agriculteurs.",
                "values_badge": "NOS PILIERS",
                "values_title": "Ce qui nous anime",
                "vision_badge": "Vision 2030",
                "vision_title": "Vers une agriculture 100% connectée"
            },
            "contact": {
                "title": "Contactez-nous",
                "desc": "Une question ? Notre équipe d'experts est à votre écoute.",
                "channels_badge": "NOS CANAUX",
                "channels_title": "Comment pouvons-nous vous aider ?",
                "form_badge": "ENVOYEZ UN MESSAGE",
                "form_title": "Parlons de votre exploitation",
                "name_label": "Nom Complet",
                "email_label": "Email",
                "message_label": "Votre Message",
                "submit_btn": "Envoyer le message",
                "sending": "Envoi en cours...",
                "sent": "Message envoyé !",
                "presence_title": "Une présence proche de vos champs."
            },
            "employees": {
                "title": "Gestion de la Main d'Œuvre",
                "subtitle": "Gérez vos employés, leurs documents (CIN) et leurs informations de contact.",
                "import_btn": "Importer (Excel/CSV)",
                "add_btn": "Nouvel Employé",
                "search_placeholder": "Rechercher par nom, CIN ou téléphone...",
                "filters_btn": "Filtres Avancés",
                "table": {
                    "employee": "Employé & Photo",
                    "cin": "CIN / Identité",
                    "status": "Statut",
                    "address": "Adresse & Localisation",
                    "actions": "Actions"
                },
                "not_found": "Aucun employé trouvé",
                "add_modal_title": "Nouvel Employé",
                "edit_modal_title": "Modifier l'Employé",
                "save_btn": "Enregistrer l'employé",
                "update_btn": "Mettre à jour"
            },
            "news": {
                "title": "Fil d'Actualités Agricoles",
                "subtitle": "Restez informé des dernières innovations et conseils pour votre exploitation.",
                "add_post": "Publier une actualité",
                "read_more": "Lire la suite",
                "hide": "Réduire",
                "no_posts": "Aucune actualité pour le moment.",
                "modal_title": "Créer un nouveau post",
                "label_title": "Titre de l'actualité",
                "label_content": "Contenu de l'article",
                "label_image": "URL de l'image (optionnel)",
                "label_category": "Catégorie",
                "submit_post": "Publier maintenant",
                "newsletter_title": "Restez connecté à l'innovation",
                "newsletter_desc": "Inscrivez-vous à notre newsletter pour recevoir les meilleures pratiques directement dans votre boîte mail.",
                "subscribe": "S'abonner",
                "subscribe_success": "Merci pour votre inscription !"
            },
            "projects": {
                "title": "Mes Projets Agricoles",
                "subtitle": "Suivez l'avancement de vos cultures et investissements.",
                "new_project": "Nouveau Projet"
            },
            "account": {
                "title": "Mon Compte",
                "subtitle": "Gérez vos informations personnelles et vos préférences de sécurité.",
                "personal_info": "Informations Personnelles",
                "security": "Sécurité & Mot de Passe",
                "name": "Nom Complet",
                "email": "Adresse Email",
                "phone": "Téléphone",
                "save_changes": "Enregistrer les modifications",
                "saved_success": "Enregistré"
            },
            "settings": {
                "title": "Paramètres de la Plateforme",
                "subtitle": "Personnalisez votre expérience et gérez les notifications.",
                "notifications": "Notifications",
                "display": "Affichage",
                "dark_mode": "Mode Sombre",
                "language": "Langue du Système",
                "applied": "Appliqué"
            },
            "dashboard": {
                "greeting": "Bonjour !",
                "subtitle": "Optimisez vos opérations avec des informations en temps réel.",
                "production": "Aperçu de la Production",
                "yield_analysis": "Analyse du Rendement Mensuel",
                "tasks": "Gestion des Tâches",
                "land_area": "Surface Totale",
                "revenue": "Revenu"
            },
            "weather_page": {
                "title": "Météo & Prévisions",
                "subtitle": "Prévisions précises pour optimiser vos travaux agricoles.",
                "humidity": "Humidité",
                "wind": "Vent",
                "pressure": "Pression"
            },
            "messaging": {
                "title": "Messagerie Directe",
                "subtitle": "Communiquez avec vos équipes et experts agronomes.",
                "type_message": "Tapez votre message..."
            }
        }
    },
    en: {
        translation: {
            "common": {
                "dashboard": "Dashboard",
                "projects": "My Projects",
                "messages": "Messaging",
                "employees": "My Employees",
                "news": "News Feed",
                "weather": "Local Weather",
                "settings": "Settings",
                "account": "My Account",
                "logout": "Logout",
                "search": "Search...",
                "language": "Language",
                "home": "Home",
                "about": "About",
                "contact": "Contact",
                "login": "Login",
                "register": "Register",
                "get_started": "Get Started",
                "learn_more": "Learn More",
                "support": "Technical Support",
                "save": "Save",
                "farmer": "Farmer",
                "admin": "Agency Director"
            },
            "login": {
                "title": "Login",
                "welcome": "Happy to see you again!",
                "username": "Username",
                "password": "Password",
                "forgot_password": "Forgot?",
                "submit": "Sign In",
                "or": "OR",
                "google": "Continue with Google",
                "new_user": "New to Recolty?",
                "create_account": "Create an account",
                "quick_access": "Quick Access (Test)"
            },
            "home": {
                "badge": "Moroccan Agriculture in AI Mode",
                "hero_title": "Digital intelligence at the service of your land.",
                "hero_desc": "The #1 SaaS platform in Morocco for smart and connected farm management.",
                "trust_morocco": "MOROCCO",
                "trust_secure": "SECURE",
                "trust_rating": "4.9/5"
            },
            "about": {
                "title": "About Recolty",
                "desc": "Discover the story, values, and faces behind the first smart agricultural management platform.",
                "history_badge": "OUR STORY",
                "history_title": "An idea born from passion for the land",
                "history_text1": "Recolty is not just a management platform; it is the result of direct observation of the challenges our farmers face.",
                "values_badge": "OUR PILLARS",
                "values_title": "What drives us",
                "vision_badge": "Vision 2030",
                "vision_title": "Towards 100% connected agriculture"
            },
            "contact": {
                "title": "Contact Us",
                "desc": "Have a question? Our team of experts is here to help.",
                "channels_badge": "OUR CHANNELS",
                "channels_title": "How can we help you?",
                "form_badge": "SEND A MESSAGE",
                "form_title": "Let's talk about your farm",
                "name_label": "Full Name",
                "email_label": "Email",
                "message_label": "Your Message",
                "submit_btn": "Send Message",
                "sending": "Sending...",
                "sent": "Message sent!",
                "presence_title": "A presence close to your fields."
            },
            "employees": {
                "title": "Workforce Management",
                "subtitle": "Manage your employees, their documents (ID), and contact info.",
                "import_btn": "Import (Excel/CSV)",
                "add_btn": "New Employee",
                "search_placeholder": "Search by name, ID, or phone...",
                "filters_btn": "Advanced Filters",
                "table": {
                    "employee": "Employee & Photo",
                    "cin": "ID / CIN",
                    "status": "Status",
                    "address": "Address & Location",
                    "actions": "Actions"
                },
                "not_found": "No employees found",
                "add_modal_title": "New Employee",
                "edit_modal_title": "Edit Employee",
                "save_btn": "Save Employee",
                "update_btn": "Update"
            },
            "news": {
                "title": "Agricultural News Feed",
                "subtitle": "Stay informed about the latest innovations and tips for your farm.",
                "add_post": "Publish an update",
                "read_more": "Read more",
                "hide": "Hide",
                "no_posts": "No updates at the moment.",
                "modal_title": "Create a new post",
                "label_title": "Update Title",
                "label_content": "Article Content",
                "label_image": "Image URL (optional)",
                "label_category": "Category",
                "submit_post": "Publish now",
                "newsletter_title": "Stay connected to innovation",
                "newsletter_desc": "Sign up for our newsletter to receive best practices directly in your inbox.",
                "subscribe": "Subscribe",
                "subscribe_success": "Thank you for subscribing!"
            },
            "projects": {
                "title": "My Agricultural Projects",
                "subtitle": "Track the progress of your crops and investments.",
                "new_project": "New Project"
            },
            "account": {
                "title": "My Account",
                "subtitle": "Manage your personal information and security preferences.",
                "personal_info": "Personal Information",
                "security": "Security & Password",
                "name": "Full Name",
                "email": "Email Address",
                "phone": "Phone",
                "save_changes": "Save Changes",
                "saved_success": "Saved"
            },
            "settings": {
                "title": "Platform Settings",
                "subtitle": "Customize your experience and manage notifications.",
                "notifications": "Notifications",
                "display": "Display",
                "dark_mode": "Dark Mode",
                "language": "System Language",
                "applied": "Applied"
            },
            "dashboard": {
                "greeting": "Good Morning!",
                "subtitle": "Optimize your farm operations with real-time insights.",
                "production": "Production Overview",
                "yield_analysis": "Monthly Yield Analysis",
                "tasks": "Task Management",
                "land_area": "Total Land Area",
                "revenue": "Revenue"
            },
            "weather_page": {
                "title": "Weather & Forecast",
                "subtitle": "Precise forecasts to optimize your agricultural work.",
                "humidity": "Humidity",
                "wind": "Wind",
                "pressure": "Pressure"
            },
            "messaging": {
                "title": "Direct Messaging",
                "subtitle": "Communicate with your teams and expert agronomists.",
                "type_message": "Type your message..."
            }
        }
    },
    ar: {
        translation: {
            "common": {
                "dashboard": "لوحة القيادة",
                "projects": "مشاريعي",
                "messages": "الرسائل",
                "employees": "الموظفين",
                "news": "الأخبار",
                "weather": "الطقس المحلي",
                "settings": "الإعدادات",
                "account": "حسابي",
                "logout": "تسجيل الخروج",
                "search": "بحث...",
                "language": "اللغة",
                "home": "الرئيسية",
                "about": "حول",
                "contact": "اتصل بنا",
                "login": "تسجيل الدخول",
                "register": "إنشاء حساب",
                "get_started": "ابدأ الآن",
                "learn_more": "اكتشف المزيد",
                "support": "الدعم الفني",
                "save": "حفظ",
                "farmer": "فلاح",
                "admin": "مدير الوكالة"
            },
            "login": {
                "title": "تسجيل الدخول",
                "welcome": "سعيد بلقائك مجدداً!",
                "username": "اسم المستخدم",
                "password": "كلمة المرور",
                "forgot_password": "نسيت؟",
                "submit": "تسجيل الدخول",
                "or": "أو",
                "google": "المتابعة باستخدام Google",
                "new_user": "جديد في Recolty؟",
                "create_account": "إنشاء حساب",
                "quick_access": "وصول سريع (تجريبي)"
            },
            "home": {
                "badge": "الفلاحة المغربية بتقنية الذكاء الاصطناعي",
                "hero_title": "الذكاء الرقمي في خدمة أرضك.",
                "hero_desc": "منصة SaaS الأولى في المغرب لتدبير الضيعات الفلاحية بشكل ذكي ومتصل.",
                "trust_morocco": "المغرب",
                "trust_secure": "آمن",
                "trust_rating": "4.9/5"
            },
            "about": {
                "title": "حول Recolty",
                "desc": "اكتشف القصة والقيم والوجوه الكامنة وراء أول منصة ذكية لتدبير الفلاحة.",
                "history_badge": "قصتنا",
                "history_title": "فكرة ولدت من الشغف بالأرض",
                "history_text1": "Recolty ليست مجرد منصة تدبير؛ إنها نتيجة الملاحظة المباشرة للتحديات التي يواجهها مزارعونا.",
                "values_badge": "ركائزنا",
                "values_title": "ما يحفزنا",
                "vision_badge": "رؤية 2030",
                "vision_title": "نحو فلاحة متصلة بنسبة 100%"
            },
            "contact": {
                "title": "اتصل بنا",
                "desc": "لديك سؤال؟ فريق الخبراء لدينا هنا لمساعدتك.",
                "channels_badge": "قنواتنا",
                "channels_title": "كيف يمكننا مساعدتك؟",
                "form_badge": "أرسل رسالة",
                "form_title": "لنتحدث عن مزرعتك",
                "name_label": "الاسم الكامل",
                "email_label": "البريد الإلكتروني",
                "message_label": "رسالتك",
                "submit_btn": "إرسال الرسالة",
                "sending": "جاري الإرسال...",
                "sent": "تم إرسال الرسالة!",
                "presence_title": "تواجد قريب من حقولك."
            },
            "employees": {
                "title": "تدبير اليد العاملة",
                "subtitle": "قم بتدبير موظفيك، وثائقهم (CIN) ومعلومات الاتصال الخاصة بهم.",
                "import_btn": "استيراد (Excel/CSV)",
                "add_btn": "موظف جديد",
                "search_placeholder": "ابحث بالاسم، رقم البطاقة أو الهاتف...",
                "filters_btn": "فلاتر متقدمة",
                "table": {
                    "employee": "الموظف والصورة",
                    "cin": "رقم البطاقة الوطنية",
                    "status": "الحالة",
                    "address": "العنوان والموقع",
                    "actions": "العمليات"
                },
                "not_found": "لم يتم العثور على أي موظف",
                "add_modal_title": "موظف جديد",
                "edit_modal_title": "تعديل الموظف",
                "save_btn": "حفظ الموظف",
                "update_btn": "تحديث المعلومات"
            },
            "news": {
                "title": "أخبار الفلاحة",
                "subtitle": "ابق على اطلاع بآخر الابتكارات والنصائح لمزرعتك.",
                "add_post": "نشر خبر جديد",
                "read_more": "اقرأ المزيد",
                "hide": "إخفاء",
                "no_posts": "لا توجد أخبار حالياً.",
                "modal_title": "إنشاء منشور جديد",
                "label_title": "عنوان الخبر",
                "label_content": "محتوى المقال",
                "label_image": "رابط الصورة (اختياري)",
                "label_category": "الفئة",
                "submit_post": "انشر الآن",
                "newsletter_title": "ابق على اتصال بالابتكار",
                "newsletter_desc": "اشترك في نشرتنا الإخبارية لتلقي أفضل الممارسات مباشرة في بريدك الإلكتروني.",
                "subscribe": "اشتراك",
                "subscribe_success": "شكراً لاهتمامكم!"
            },
            "projects": {
                "title": "مشاريعي الفلاحية",
                "subtitle": "تتبع تقدم محاصيلك واستثماراتك.",
                "new_project": "مشروع جديد"
            },
            "account": {
                "title": "حسابي",
                "subtitle": "تدبير معلوماتك الشخصية وإعدادات الأمان.",
                "personal_info": "المعلومات الشخصية",
                "security": "الأمان وكلمة المرور",
                "name": "الاسم الكامل",
                "email": "البريد الإلكتروني",
                "phone": "الهاتف",
                "save_changes": "حفظ التغييرات",
                "saved_success": "تم الحفظ"
            },
            "settings": {
                "title": "إعدادات المنصة",
                "subtitle": "خصص تجربتك وقم بتدبير التنبيهات.",
                "notifications": "التنبيهات",
                "display": "العرض",
                "dark_mode": "الوضع الليلي",
                "language": "لغة النظام",
                "applied": "تم التطبيق"
            },
            "dashboard": {
                "greeting": "صباح الخير!",
                "subtitle": "قم بتحسين عملياتك الزراعية من خلال رؤى فورية.",
                "production": "نظرة عامة على الإنتاج",
                "yield_analysis": "تحليل الإنتاج الشهري",
                "tasks": "إدارة المهام",
                "land_area": "إجمالي المساحة",
                "revenue": "الإيرادات"
            },
            "weather_page": {
                "title": "الطقس والتوقعات",
                "subtitle": "توقعات دقيقة لتحسين أعمالك الزراعية.",
                "humidity": "الرطوبة",
                "wind": "الرياح",
                "pressure": "الضغط"
            },
            "messaging": {
                "title": "الرسائل المباشرة",
                "subtitle": "تواصل مع فرقك وخبراء الزراعة.",
                "type_message": "اكتب رسالتك..."
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'fr',
        interpolation: {
            escapeValue: false,
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
        }
    });

i18n.on('languageChanged', (lng) => {
    document.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
});

document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = i18n.language;

export default i18n;
