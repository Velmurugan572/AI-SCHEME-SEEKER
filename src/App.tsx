import { useState, useEffect } from "react";
import { Language, UserProfile, TabType, Scheme, NotificationItem } from "./types";
import { SCHEMES } from "./data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import DashboardView from "./components/DashboardView";
import AssessmentView from "./components/AssessmentView";
import AssistantView from "./components/AssistantView";
import SchemeDrawer from "./components/SchemeDrawer";
import SignInModal from "./components/SignInModal";
import SettingsModal from "./components/SettingsModal";
import { Home, LayoutDashboard, Bot, Sparkles, User, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [tab, setTab] = useState<TabType>("home");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [soundEffectsEnabled, setSoundEffectsEnabled] = useState<boolean>(true);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("gov_benefits_theme") as "dark" | "light") || "dark";
  });

  const [isOfflineSimulated, setIsOfflineSimulated] = useState<boolean>(() => {
    return localStorage.getItem("gov_benefits_offline_sim") === "true";
  });
  const [isOnlineReal, setIsOnlineReal] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnlineReal(true);
    const handleOffline = () => setIsOnlineReal(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const isOffline = isOfflineSimulated || !isOnlineReal;

  const [cachedSchemeIds, setCachedSchemeIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("gov_benefits_cached_scheme_ids");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    // Pre-cache agricultural scheme so user has at least 1 scheme available by default
    return ["pm-kisan"];
  });

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  // Initialize profile completion state
  const [isProfileUpdated, setIsProfileUpdated] = useState<boolean>(() => {
    return localStorage.getItem("gov_benefits_profile_updated") === "true";
  });

  // Initialize interactive authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const isUp = localStorage.getItem("gov_benefits_profile_updated") === "true";
    return isUp ? localStorage.getItem("gov_benefits_logged_in") === "true" : false;
  });
  const [userName, setUserName] = useState<string>(() => {
    const isUp = localStorage.getItem("gov_benefits_profile_updated") === "true";
    return isUp ? (localStorage.getItem("gov_benefits_user_name") || "Murugan Selvam") : "";
  });

  // Initialize profile: empty values/normal status unless profile has been explicitly updated/filled
  const [profile, setProfile] = useState<UserProfile>(() => {
    const isUp = localStorage.getItem("gov_benefits_profile_updated") === "true";
    if (isUp) {
      return {
        name: localStorage.getItem("gov_benefits_user_name") || "Murugan Selvam",
        age: Number(localStorage.getItem("gov_benefits_user_age") || "34"),
        gender: (localStorage.getItem("gov_benefits_user_gender") as any) || "male",
        state: localStorage.getItem("gov_benefits_user_state") || "tamil-nadu",
        education: localStorage.getItem("gov_benefits_user_education") || "secondary",
        occupation: localStorage.getItem("gov_benefits_user_occupation") || "Farmer",
        income: Number(localStorage.getItem("gov_benefits_user_income") || "180000"),
        category: (localStorage.getItem("gov_benefits_user_category") as any) || "obc",
        disability: localStorage.getItem("gov_benefits_user_disability") === "true",
      };
    } else {
      return {
        name: "",
        age: "",
        gender: "",
        state: "",
        education: "",
        occupation: "",
        income: "",
        category: "",
        disability: false,
      };
    }
  });

  // Setup Live Alerts Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const cached = localStorage.getItem("gov_benefits_notifications");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        // ignore
      }
    }
    
    const isUp = localStorage.getItem("gov_benefits_profile_updated") === "true";
    if (isUp) {
      return [
        {
          id: "init-1",
          titleEn: "PM-Kisan Match Detected",
          titleTa: "பிரதமர் கிசான் பொருத்தம்",
          descriptionEn: "PM-Kisan Samman Nidhi matches 98% of your current profile. Tap to review eligibility details.",
          descriptionTa: "பிரதமர் கிசான் சம்மன் நிதி திட்டம் உங்கள் சுயவிவரத்துடன் 98% பொருந்துகிறது. விபரங்களைக் காணத் தட்டவும்.",
          type: "scheme_match",
          isRead: false,
          timeAgoEn: "2 mins ago",
          timeAgoTa: "2 நிமிடங்களுக்கு முன்பு",
          schemeId: "pm-kisan"
        },
        {
          id: "init-2",
          titleEn: "Aadhaar e-KYC Active",
          titleTa: "ஆதார் இ-கேஒய்சி அங்கீகரிக்கப்பட்டது",
          descriptionEn: "Your digital wallet has parsed Aadhaar securely. Direct Benefit Transfers are initialized.",
          descriptionTa: "உங்கள் ஆதார் விவரங்கள் வெற்றிகரமாக இணைக்கப்பட்டன. நேரடி மானியப் பரிமாற்றம் தயார் நிலையில் உள்ளது.",
          type: "status_update",
          isRead: false,
          timeAgoEn: "1 hour ago",
          timeAgoTa: "1 மணிநேரத்திற்கு முன்பு"
        },
        {
          id: "init-3",
          titleEn: "Atal Pension Cycle Status",
          titleTa: "அடல் பென்ஷன் தவணை விவரம்",
          descriptionEn: "Monthly contribution processed successfully under UID-linked pension account.",
          descriptionTa: "ஆதாருடன் இணைக்கப்பட்ட ஓய்வூதியக் கணக்கிற்கான மாதாந்திர பங்களிப்பு வெற்றிகரமாகச் செயல்படுத்தப்பட்டது.",
          type: "reminder",
          isRead: true,
          timeAgoEn: "1 day ago",
          timeAgoTa: "1 நாளுக்கு முன்பு",
          schemeId: "atal-pension"
        }
      ] as NotificationItem[];
    } else {
      return [
        {
          id: "init-welcome",
          titleEn: "GovBenefits Portal Active",
          titleTa: "கோவ்பெனிஃபிட்ஸ் தளம் தயார்",
          descriptionEn: "Unified central & state scheme database is ready. Fill your profile to check eligibility matches.",
          descriptionTa: "மத்திய மற்றும் மாநில திட்டங்களின் தரவுத்தளம் தயார் நிலையில் உள்ளது. தகுதியை சரிபார்க்க விவரங்களை நிரப்பவும்.",
          type: "status_update",
          isRead: false,
          timeAgoEn: "Just now",
          timeAgoTa: "இப்போது"
        }
      ] as NotificationItem[];
    }
  });

  useEffect(() => {
    localStorage.setItem("gov_benefits_notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Record viewed scheme for offline caching
  useEffect(() => {
    if (selectedScheme && !isOffline) {
      setCachedSchemeIds((prev) => {
        if (!prev.includes(selectedScheme.id)) {
          const updated = [...prev, selectedScheme.id];
          localStorage.setItem("gov_benefits_cached_scheme_ids", JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
    }
  }, [selectedScheme, isOffline]);

  const handleToggleOfflineSimulated = (val: boolean) => {
    setIsOfflineSimulated(val);
    localStorage.setItem("gov_benefits_offline_sim", String(val));

    // Sound alert or notification
    const newNotif: NotificationItem = {
      id: `offline-sim-${Date.now()}`,
      titleEn: val ? "Offline Cache Activated" : "Online Sync Restored",
      titleTa: val ? "ஆஃப்லைன் பயன்முறை துவங்கியது" : "இணைய தொடர்பு மீட்டமைக்கப்பட்டது",
      descriptionEn: val
        ? "Simulating offline browser environment. Previously loaded/cached scheme details are fully accessible."
        : "Real-time state and central servers sync are active.",
      descriptionTa: val
        ? "பயிற்சி ஆஃப்லைன் பயன்முறை. முன்பே தற்காலிகமாகச் சேமித்த திட்டங்கள் மட்டுமே செயல்படும்."
        : "நிகழ்நேர தகுதிப் பொருத்தங்கள் மற்றும் மத்திய நுழைவாயில்கள் செயல்படுகின்றன.",
      type: "status_update",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது"
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (notif: NotificationItem) => {
    if (notif.schemeId) {
      const found = SCHEMES.find((s) => s.id === notif.schemeId);
      if (found) {
        setSelectedScheme(found);
      }
    }
  };

  const handleSimulateScheme = () => {
    const options = [
      {
        id: "ayushman-bharat",
        titleEn: "New Scheme Match: Ayushman Bharat",
        titleTa: "புதிய திட்டம் பொருத்தம்: ஆயுஷ்மான் பாரத்",
        descriptionEn: "Ayushman Bharat PMJAY shows a 95% match scoring with your updated annual income bracket.",
        descriptionTa: "ஆயுஷ்மான் பாரத் திட்டம் உங்கள் ஆண்டு வருமான வரம்பிற்கு உட்பட்டு 95% பொருத்தத்தைக் காட்டுகிறது."
      },
      {
        id: "mudra-loan",
        titleEn: "Business Scheme Alert: PM Mudra Loan",
        titleTa: "தொழில் கடன் அறிவிப்பு: பிரதமர் முத்ரா திட்டம்",
        descriptionEn: "PM Mudra Scheme matching for eligible business profiles is released. Get up to ₹10 Lakh collateral-free loan support.",
        descriptionTa: "முத்ரா கடன் திட்டம் தகுதியான சுயதொழிலாளர்களுக்கு வெளியிடப்பட்டுள்ளது. ₹10 லட்சம் வரை பிணையில்லா கடன் பெறலாம்."
      },
      {
        id: "pm-awas-yojana",
        titleEn: "Housing Subsidy Match: PM Awas Yojana",
        titleTa: "வீட்டு மானியம் பொருத்தம்: பிரதமர் அவாஸ் யோஜனா",
        descriptionEn: "PMAY housing subsidy matches your Tamil Nadu location state code. Learn how to apply for toilet credits.",
        descriptionTa: "பிரதமர் அவாஸ் யோஜனா வீட்டு மானியம் உங்கள் இருப்பிட விபரங்களுடன் பொருந்துகிறது. கழிப்பறை உதவித்தொகை பெற விண்ணப்பிக்கவும்."
      }
    ];

    const pick = options[Math.floor(Math.random() * options.length)];
    const newNotif: NotificationItem = {
      id: `sim-scheme-${Date.now()}`,
      titleEn: pick.titleEn,
      titleTa: pick.titleTa,
      descriptionEn: pick.descriptionEn,
      descriptionTa: pick.descriptionTa,
      type: "scheme_match",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது",
      schemeId: pick.id
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleSimulateStatus = () => {
    const statusPool = [
      {
        titleEn: "Application Verification In Progress",
        titleTa: "விண்ணப்ப சரிபார்ப்பு நிலுவையில் உள்ளது",
        descriptionEn: "UIDAI biometric gateway has authorized your citizen records. Stage-2 documentation is approved.",
        descriptionTa: "UIDAI பயோமெட்ரிக் நுழைவாயில் உங்கள் ஆவணங்களை அங்கீகரித்துள்ளது. இரண்டாம் கட்ட ஆவண ஒப்புதல் வழங்கப்பட்டது."
      },
      {
        titleEn: "Direct Benefit Transfer Dispatched",
        titleTa: "நேரடி பலன் பரிமாற்றம் அனுப்பப்பட்டது",
        descriptionEn: "Central Ministry of Finance has successfully credited ₹2,000 subsidy funds to your linked Aadhaar Account.",
        descriptionTa: "மத்திய நிதி அமைச்சகம் உங்களது இணைக்கப்பட்ட ஆதார் கணக்கில் ₹2,000 மானிய தொகையை வெற்றிகரமாக செலுத்தியுள்ளது."
      },
      {
        titleEn: "Scheme Benefit Cycle Update",
        titleTa: "திட்ட வட்டி விகிதங்கள் மாற்றம்",
        descriptionEn: "Atal Pension Yojana contribution slabs updated. Review customized dashboard calculator for pension projections.",
        descriptionTa: "அடல் பென்ஷன் யோஜனா திட்டத்தின் மாதாந்திர தவணை விகிதங்கள் புதுப்பிக்கப்பட்டுள்ளன. ஓய்வூதிய கால்குலேட்டரை சரிபார்க்கவும்."
      }
    ];

    const pick = statusPool[Math.floor(Math.random() * statusPool.length)];
    const newNotif: NotificationItem = {
      id: `sim-status-${Date.now()}`,
      titleEn: pick.titleEn,
      titleTa: pick.titleTa,
      descriptionEn: pick.descriptionEn,
      descriptionTa: pick.descriptionTa,
      type: "status_update",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது"
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleApplyInitiated = (scheme: Scheme) => {
    const newNotif: NotificationItem = {
      id: `apply-${scheme.id}-${Date.now()}`,
      titleEn: `Application Initiated: ${scheme.titleEn}`,
      titleTa: `விண்ணப்பம் தொடங்கப்பட்டது: ${scheme.titleTa}`,
      descriptionEn: `Your application session has been initialized for ${scheme.titleEn}. The nodal state desk will authenticate it shortly.`,
      descriptionTa: `${scheme.titleTa} திட்டத்திற்கான உங்களின் விண்ணப்பம் சமர்ப்பிக்கப்பட்டது. விரைவில் மாநில அதிகாரிகள் சரிபார்ப்பார்கள்.`,
      type: "status_update",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது",
      schemeId: scheme.id
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleSignInSuccess = (name: string, identifier: string, isAadhaar: boolean) => {
    setIsLoggedIn(true);
    setUserName(name);
    setIsProfileUpdated(true);
    localStorage.setItem("gov_benefits_logged_in", "true");
    localStorage.setItem("gov_benefits_user_name", name);
    localStorage.setItem("gov_benefits_profile_updated", "true");
    localStorage.setItem("gov_benefits_user_age", "34");
    localStorage.setItem("gov_benefits_user_gender", "male");
    localStorage.setItem("gov_benefits_user_state", "tamil-nadu");
    localStorage.setItem("gov_benefits_user_education", "secondary");
    localStorage.setItem("gov_benefits_user_occupation", "Farmer");
    localStorage.setItem("gov_benefits_user_income", "180000");
    localStorage.setItem("gov_benefits_user_category", "obc");
    localStorage.setItem("gov_benefits_user_disability", "false");

    setProfile({
      name: name,
      age: 34,
      gender: "male",
      state: "tamil-nadu",
      education: "secondary",
      occupation: "Farmer",
      income: 180000,
      category: "obc",
      disability: false,
    });

    // Welcome notice alert with matching status activated
    const newNotif: NotificationItem = {
      id: `login-${Date.now()}`,
      titleEn: "Secure Sign-In Established",
      titleTa: "உள்நுழைவு வெற்றிகரமாக முடிந்தது",
      descriptionEn: `Welcome, ${name}! Secure encryption is synchronized. Your matching scores across all national databases are active.`,
      descriptionTa: `வருக, ${name}! உங்களது பாதுகாப்பான கணக்குடன் கூடிய தகுதிப் பொருத்தங்கள் வெற்றிகரமாக இணைக்கப்பட்டுள்ளன.`,
      type: "status_update",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது"
    };

    const matchNotif: NotificationItem = {
      id: `pm-kisan-match-${Date.now()}`,
      titleEn: "PM-Kisan Match Detected",
      titleTa: "பிரதமர் கிசான் பொருத்தம்",
      descriptionEn: "PM-Kisan Samman Nidhi matches 98% of your current profile. Tap to review eligibility details.",
      descriptionTa: "பிரதமர் கிசான் சம்மன் நிதி திட்டம் உங்கள் சுயவிவரத்துடன் 98% பொருந்துகிறது. விபரங்களைக் காணத் தட்டவும்.",
      type: "scheme_match",
      isRead: false,
      timeAgoEn: "1 min ago",
      timeAgoTa: "1 நிமிடத்திற்கு முன்பு",
      schemeId: "pm-kisan"
    };

    setNotifications((prev) => [matchNotif, newNotif, ...prev]);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setIsProfileUpdated(false);
    setUserName("");
    localStorage.removeItem("gov_benefits_logged_in");
    localStorage.removeItem("gov_benefits_user_name");
    localStorage.removeItem("gov_benefits_profile_updated");
    localStorage.removeItem("gov_benefits_user_age");
    localStorage.removeItem("gov_benefits_user_gender");
    localStorage.removeItem("gov_benefits_user_state");
    localStorage.removeItem("gov_benefits_user_education");
    localStorage.removeItem("gov_benefits_user_occupation");
    localStorage.removeItem("gov_benefits_user_income");
    localStorage.removeItem("gov_benefits_user_category");
    localStorage.removeItem("gov_benefits_user_disability");

    setProfile({
      name: "",
      age: "",
      gender: "",
      state: "",
      education: "",
      occupation: "",
      income: "",
      category: "",
      disability: false,
    });

    // Sign out notice alert
    const newNotif: NotificationItem = {
      id: `logout-${Date.now()}`,
      titleEn: "Secure Session Terminated",
      titleTa: "அமர்வு வெற்றிகரமாக ஒத்திவைக்கப்பட்டது",
      descriptionEn: "You have signed out. Credentials cleared from this browser session for your security.",
      descriptionTa: "உங்கள் பாதுகாப்பு கருதி உங்களது மின்னணு அமர்வு விவரங்கள் வெற்றிகரமாக நீக்கப்பட்டன.",
      type: "status_update",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது"
    };
    setNotifications([newNotif]);
  };

  const handleAssessmentComplete = () => {
    setIsProfileUpdated(true);
    setIsLoggedIn(true);
    setUserName(profile.name);
    
    localStorage.setItem("gov_benefits_profile_updated", "true");
    localStorage.setItem("gov_benefits_logged_in", "true");
    localStorage.setItem("gov_benefits_user_name", profile.name);
    localStorage.setItem("gov_benefits_user_age", String(profile.age));
    localStorage.setItem("gov_benefits_user_gender", profile.gender);
    localStorage.setItem("gov_benefits_user_state", profile.state);
    localStorage.setItem("gov_benefits_user_education", profile.education);
    localStorage.setItem("gov_benefits_user_occupation", profile.occupation);
    localStorage.setItem("gov_benefits_user_income", String(profile.income));
    localStorage.setItem("gov_benefits_user_category", profile.category);
    localStorage.setItem("gov_benefits_user_disability", String(profile.disability));

    setTab("dashboard");

    // Profile match alert notice
    const newNotif: NotificationItem = {
      id: `assess-${Date.now()}`,
      titleEn: "Profile Analytics Completed",
      titleTa: "சுயவிவர பகுப்பாய்வு முடிந்தது",
      descriptionEn: "Socio-economic criteria evaluation completed. High-match schemes in Agriculture & Healthcare are flagged.",
      descriptionTa: "சமூக-பொருளாதார தகுதிகள் பகுப்பாய்வு முடிந்தது. தகுதியான புதிய திட்டங்கள் உங்களது கட்டுப்பாட்டகத்தில் உள்ளன.",
      type: "scheme_match",
      isRead: false,
      timeAgoEn: "Just now",
      timeAgoTa: "இப்போது"
    };

    // Calculate actual score to see if it qualifies for PM kisan matching notification
    const isFarmer = profile.occupation.toLowerCase().includes("farm");
    if (isFarmer) {
      const matchNotif: NotificationItem = {
        id: `pm-kisan-match-${Date.now()}`,
        titleEn: "PM-Kisan Match Detected",
        titleTa: "பிரதமர் கிசான் பொருத்தம்",
        descriptionEn: "PM-Kisan Samman Nidhi matches 99% of your updated profile. Tap to review eligibility details.",
        descriptionTa: "பிரதமர் கிசான் சம்மன் நிதி திட்டம் உங்கள் சுயவிவரத்துடன் 99% பொருந்துகிறது. விபரங்களைக் காணத் தட்டவும்.",
        type: "scheme_match",
        isRead: false,
        timeAgoEn: "Just now",
        timeAgoTa: "இப்போது",
        schemeId: "pm-kisan"
      };
      setNotifications((prev) => [matchNotif, newNotif, ...prev]);
    } else {
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  return (
    <div className="bg-[#030712] min-h-screen text-slate-100 flex flex-col font-sans relative overflow-x-hidden neon-grid-mesh">
      {/* Ambient background glow elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full blur-[140px] opacity-20 pointer-events-none z-0"></div>
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-500 rounded-full blur-[120px] opacity-15 pointer-events-none z-0"></div>
      <div className="absolute -bottom-20 left-1/3 w-[350px] h-[350px] bg-fuchsia-600 rounded-full blur-[100px] opacity-15 pointer-events-none z-0"></div>

      {/* Top sticky app bar */}
      <Header
        language={language}
        setLanguage={setLanguage}
        onSignInClick={() => setIsSignInModalOpen(true)}
        onNavigateHome={() => setTab("home")}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onSignOut={handleSignOut}
        notifications={notifications}
        onMarkRead={handleMarkRead}
        onMarkAllAsRead={handleMarkAllAsRead}
        onClearNotifications={handleClearNotifications}
        onNotificationClick={handleNotificationClick}
        onSimulateScheme={handleSimulateScheme}
        onSimulateStatus={handleSimulateStatus}
      />

      <div className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full relative z-10">
        {/* Left Nav sticky sidebar on Desktop */}
        <aside className="hidden md:flex flex-col items-center py-8 gap-6 w-20 border-r border-white/10 bg-white/5 backdrop-blur-2xl sticky top-16 h-[calc(100vh-4rem)]">
          <button
            onClick={() => setTab("home")}
            className={`p-3 rounded-xl transition-all hover:bg-white/10 hover:text-slate-100 cursor-pointer ${
              tab === "home" ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 scale-105 shadow-md" : "text-slate-400"
            }`}
            title="Home"
          >
            <Home className="w-5 h-5" />
          </button>

          <button
            onClick={() => setTab("dashboard")}
            className={`p-3 rounded-xl transition-all hover:bg-white/10 hover:text-slate-100 cursor-pointer ${
              tab === "dashboard" ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 scale-105 shadow-md" : "text-slate-400"
            }`}
            title="Personalized Dashboard"
          >
            <LayoutDashboard className="w-5 h-5" />
          </button>

          <button
            onClick={() => setTab("ai_assistant")}
            className={`p-3 rounded-xl transition-all hover:bg-white/10 hover:text-slate-100 cursor-pointer ${
              tab === "ai_assistant" ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 scale-105 shadow-md" : "text-slate-400"
            }`}
            title="AI Support Assistant"
          >
            <Bot className="w-5 h-5" />
          </button>

          <div className="mt-auto flex flex-col gap-4">
            <button
              onClick={() => setTab("assessment")}
              className={`p-3 rounded-xl transition-all hover:bg-white/10 hover:text-slate-100 cursor-pointer ${
                tab === "assessment" ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 scale-105 shadow-md" : "text-slate-400"
              }`}
              title="Check Eligibility Forms"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-3 rounded-xl text-slate-400 hover:bg-white/10 hover:text-slate-100 cursor-pointer transition-all active:scale-95"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </aside>

        {/* Central main content canvas */}
        <main className="flex-grow w-full pb-20 md:pb-6 relative z-10">
          <AnimatePresence mode="wait">
            {tab === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <HomeView
                  language={language}
                  onCheckEligibility={() => setTab("assessment")}
                  onViewAllSchemes={() => setTab("dashboard")}
                  onSelectSchemeItem={(scheme) => setSelectedScheme(scheme)}
                />
              </motion.div>
            )}

            {tab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <DashboardView
                  language={language}
                  profile={profile}
                  onChangeTab={(t) => setTab(t)}
                  onSelectSchemeItem={(scheme) => setSelectedScheme(scheme)}
                  isOffline={isOffline}
                  cachedSchemeIds={cachedSchemeIds}
                  isProfileUpdated={isProfileUpdated}
                />
              </motion.div>
            )}

            {tab === "assessment" && (
              <motion.div
                key="assessment"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <AssessmentView
                  language={language}
                  profile={profile}
                  setProfile={setProfile}
                  onComplete={handleAssessmentComplete}
                />
              </motion.div>
            )}

            {tab === "ai_assistant" && (
              <motion.div
                key="ai_assistant"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <AssistantView
                  language={language}
                  profile={profile}
                  onSelectSchemeItem={(scheme) => setSelectedScheme(scheme)}
                  theme={theme}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Navigation tabs at the bottom (Sticky on Mobile screen only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center py-2 bg-[#090d1f]/80 backdrop-blur-xl border-t border-white/10 rounded-t-xl shadow-lg">
        <button
          onClick={() => setTab("home")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
            tab === "home" ? "text-indigo-400 font-bold" : "text-slate-400"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{language === Language.EN ? "Home" : "முகப்பு"}</span>
        </button>

        <button
          onClick={() => setTab("dashboard")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
            tab === "dashboard" ? "text-indigo-400 font-bold" : "text-slate-400"
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{language === Language.EN ? "Dashboard" : "கட்டுப்பாட்டகம்"}</span>
        </button>

        <button
          onClick={() => setTab("ai_assistant")}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
            tab === "ai_assistant" ? "text-indigo-400 font-bold" : "text-slate-400"
          }`}
        >
          <Bot className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{language === Language.EN ? "AI Assistant" : "உதவியாளர்"}</span>
        </button>

        <button
          onClick={() => setIsSettingsOpen(true)}
          className="flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer text-slate-400 hover:text-indigo-400 active:scale-95"
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{language === Language.EN ? "Settings" : "அமைப்புகள்"}</span>
        </button>
      </nav>

      {/* Persistent Footer Element (Hide on chatbot immersive view to optimize layout space) */}
      {tab !== "ai_assistant" && <Footer language={language} />}

      {/* Detailed Modal popup Drawer for click explore */}
      <SchemeDrawer
        language={language}
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
        onApplyInitiated={handleApplyInitiated}
        isOffline={isOffline}
        cachedSchemeIds={cachedSchemeIds}
      />

      <AnimatePresence>
        {isSignInModalOpen && (
          <SignInModal
            language={language}
            isOpen={isSignInModalOpen}
            onClose={() => setIsSignInModalOpen(false)}
            onSignInSuccess={handleSignInSuccess}
          />
        )}
        {isSettingsOpen && (
          <SettingsModal
            language={language}
            setLanguage={setLanguage}
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            onResetNotifications={() => setNotifications([])}
            onToggleSoundEffects={(enabled) => setSoundEffectsEnabled(enabled)}
            soundEffectsEnabled={soundEffectsEnabled}
            theme={theme}
            setTheme={setTheme}
            isOfflineSimulated={isOfflineSimulated}
            onToggleOfflineSimulated={handleToggleOfflineSimulated}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
