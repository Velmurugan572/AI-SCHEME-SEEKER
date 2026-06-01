import { useState } from "react";
import { Language, NotificationItem } from "../types";
import {
  Globe,
  LogIn,
  User,
  LogOut,
  ChevronDown,
  CheckCircle2,
  Bell,
  Trash2,
  Sparkles,
  Calendar
} from "lucide-react";

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onSignInClick: () => void;
  onNavigateHome: () => void;
  isLoggedIn: boolean;
  userName?: string;
  onSignOut: () => void;
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotifications: () => void;
  onNotificationClick: (notif: NotificationItem) => void;
  onSimulateScheme: () => void;
  onSimulateStatus: () => void;
}

export default function Header({
  language,
  setLanguage,
  onSignInClick,
  onNavigateHome,
  isLoggedIn,
  userName,
  onSignOut,
  notifications,
  onMarkRead,
  onMarkAllAsRead,
  onClearNotifications,
  onNotificationClick,
  onSimulateScheme,
  onSimulateStatus,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === Language.EN ? Language.TA : Language.EN);
  };

  const changeFontSize = (size: "sm" | "md" | "lg") => {
    const html = document.documentElement;
    if (size === "sm") {
      html.style.fontSize = "14px";
    } else if (size === "md") {
      html.style.fontSize = "16px";
    } else if (size === "lg") {
      html.style.fontSize = "18px";
    }
  };

  const getInitials = (nameStr?: string) => {
    if (!nameStr) return "C";
    const parts = nameStr.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return nameStr.slice(0, 2).toUpperCase();
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "scheme_match":
        return <Sparkles className="w-3.5 h-3.5" />;
      case "status_update":
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      default:
        return <Calendar className="w-3.5 h-3.5" />;
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="w-full top-0 sticky z-50 flex flex-col transition-all duration-300">
      {/* 1. Indian Tricolor Ribbon */}
      <div className="bg-gradient-to-r from-[#FF9933] via-white to-[#128807] h-[4px] w-full shrink-0"></div>

      {/* 3. Primary Navigation Branding Header */}
      <header className="w-full bg-[#030712]/92 backdrop-blur-md border-b border-white/10 shadow-sm h-16 md:h-18 flex justify-between items-center px-4 md:px-16 transition-all duration-300 text-slate-100">
        {/* Brand logo section with National Emblem icon */}
        <div className="flex items-center gap-3 cursor-pointer select-none" onClick={onNavigateHome}>
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-slate-900/90 flex items-center justify-center overflow-hidden border border-white/15 p-1 shrink-0">
            <img
              alt="Indian Government Emblem"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtBMT-yTLBD6nnZi6lFjHIHLWt1kSV6liWgPgCo6MsHbnayphTPntCv68eox3A-3d7Iu2UNIgneEyxB0_a-KkarV8Cv1-fIM0ssmcnosfakzkxUbKTy_MK1jghnJHYJtFVhicOtt3GngiFHxQ7xfibTF4YCLq99pxV_6OLR4oJ4uLgfT_jGkEc8PPTEp2ynlW0awI-WtnmsHFzVPJ7HZf_X6XgYpnAjX6BHR5xoeloA8BljkbA5wsJGTanYmKt5zwoSce5Kp8sBx_V"
            />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-sm md:text-lg font-extrabold tracking-tight bg-gradient-to-r from-amber-300 via-indigo-100 to-white bg-clip-text text-transparent leading-none">
                GovBenefits India
              </span>
              <span className="hidden sm:inline text-[8px] bg-indigo-600/30 text-indigo-300 border border-indigo-500/20 px-1 py-0.2 rounded font-mono font-bold select-none">myGov</span>
            </div>
            <span className="text-[8px] md:text-[9px] mt-0.5 font-mono text-slate-400 uppercase tracking-widest font-semibold leading-none">
              {language === Language.EN ? "National Schemes Portal" : "தேசிய அரசு திட்டங்கள் தளம்"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] md:text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors shadow-sm cursor-pointer select-none touch-manipulation"
            title="Toggle Language / மொழி மாற்று"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="hidden sm:inline">{language === Language.EN ? "தமிழ்" : "English"}</span>
            <span className="sm:hidden">{language === Language.EN ? "த" : "EN"}</span>
          </button>

          {/* Interactive Notification Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen(!notifOpen);
                setDropdownOpen(false);
              }}
              className="relative p-2 rounded-full border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer select-none touch-manipulation flex items-center justify-center w-9 h-9"
              title={language === Language.EN ? "Notifications" : "அறிவிப்புகள்"}
            >
              <Bell className={`w-4 h-4 text-indigo-400 ${unreadCount > 0 ? "animate-pulse" : ""}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-mono text-[9px] font-semibold w-4 h-4 flex items-center justify-center rounded-full shadow-md">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Panel */}
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)}></div>
                <div className="absolute right-[-4.5rem] sm:right-0 mt-2.5 w-76 sm:w-84 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-4 text-left z-20 animate-fade-in flex flex-col space-y-3 font-sans max-h-[460px]">
                  {/* Heading details info */}
                  <div className="flex items-center justify-between pb-2 border-b border-white/5 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-white font-display uppercase tracking-wider">
                        {language === Language.EN ? "Live Portal Alerts" : "புதிய அறிவிப்புகள்"}
                      </span>
                      {unreadCount > 0 && (
                        <span className="bg-indigo-500/20 text-indigo-400 font-mono text-[9px] font-bold px-1 py-0.5 rounded">
                          {unreadCount} {language === Language.EN ? "new" : "புதியது"}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 text-[10px] font-bold">
                      {unreadCount > 0 && (
                        <button
                          onClick={onMarkAllAsRead}
                          className="text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors"
                        >
                          {language === Language.EN ? "Mark all read" : "அனைத்தும் வாசி"}
                        </button>
                      )}
                      {notifications.length > 0 && (
                        <button
                          onClick={onClearNotifications}
                          className="text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                          title={language === Language.EN ? "Clear all" : "அழிக்க"}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sub-scrolling notifications cards list */}
                  <div className="overflow-y-auto space-y-2 flex-grow pr-0.5 max-h-[250px] scrollbar-thin">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
                        <Bell className="w-8 h-8 text-slate-700 opacity-60" />
                        <p className="text-[11px] font-semibold">
                          {language === Language.EN ? "All clear! No notifications." : "மகிழ்ச்சி! அறிவிப்புகள் இல்லை."}
                        </p>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            onMarkRead(notif.id);
                            onNotificationClick(notif);
                          }}
                          className={`p-3 rounded-xl border transition-all cursor-pointer text-xs relative text-left ${
                            notif.isRead
                              ? "bg-white/[0.01] border-white/5 text-slate-400 hover:bg-white/5 hover:border-white/10"
                              : "bg-indigo-950/25 hover:bg-indigo-950/40 border-indigo-500/20 text-slate-200"
                          }`}
                        >
                          {!notif.isRead && (
                            <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                          )}
                          <div className="flex gap-2.5 items-start">
                            <div className={`p-1.5 rounded-lg shrink-0 ${
                              notif.type === "scheme_match"
                                ? "bg-amber-500/10 text-amber-400"
                                : notif.type === "status_update"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-cyan-500/10 text-cyan-400"
                            }`}>
                              {getNotifIcon(notif.type)}
                            </div>
                            <div className="space-y-0.5 text-left">
                              <p className="font-extrabold text-white text-[11px] leading-tight">
                                {language === Language.EN ? notif.titleEn : notif.titleTa}
                              </p>
                              <p className="text-[10px] leading-relaxed text-slate-400">
                                {language === Language.EN ? notif.descriptionEn : notif.descriptionTa}
                              </p>
                              <span className="text-[8px] font-mono text-slate-500 block pt-0.5">
                                {language === Language.EN ? notif.timeAgoEn : notif.timeAgoTa}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Tester Simulations */}
                  <div className="border-t border-white/5 pt-2 flex gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSimulateScheme();
                      }}
                      className="flex-1 py-1 px-1.5 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 hover:text-indigo-300 rounded-lg text-[9px] font-bold font-mono transition-colors active:scale-95 cursor-pointer text-center leading-tight"
                    >
                      + {language === Language.EN ? "Simulate New Scheme" : "புதிய திட்டம்"}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSimulateStatus();
                      }}
                      className="flex-1 py-1 px-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 hover:text-emerald-300 rounded-lg text-[9px] font-bold font-mono transition-colors active:scale-95 cursor-pointer text-center leading-tight"
                    >
                      + {language === Language.EN ? "Simulate Status" : "நிலை மாற்றம்"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Unified Responsive Login Section */}
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full cursor-pointer transition-all active:scale-95 text-xs font-bold font-mono"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#FF9933] to-[#128807] text-white font-extrabold flex items-center justify-center text-[10px] shadow-inner">
                  {getInitials(userName)}
                </div>
                <span className="hidden sm:inline max-w-[80px] truncate text-slate-200">
                  {userName?.split(" ")[0]}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu Overlay */}
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-white/10 rounded-xl shadow-2xl p-4 text-left z-20 animate-fade-in space-y-3">
                    <div className="space-y-1">
                      <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider font-mono">Verified Citizen</p>
                      <p className="text-sm font-bold text-white truncate font-display">{userName}</p>
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>AADHAAR KYC VERIFIED</span>
                      </div>
                    </div>
                    
                    <div className="border-t border-white/5 pt-2">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          onSignOut();
                        }}
                        className="w-full flex items-center gap-2 py-2 px-3 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{language === Language.EN ? "Sign Out" : "வெளியேறு"}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={onSignInClick}
              className="flex items-center gap-1 px-3 py-1.5 md:px-4 md:py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs md:text-sm font-bold transition-all shadow-md cursor-pointer hover:shadow-indigo-500/10 active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5 md:w-4 h-4 shrink-0" />
              <span>{language === Language.EN ? "Sign In" : "உள்நுழைக"}</span>
            </button>
          )}
        </div>
      </header>

      {/* 4. Real-time Announcements Scrolling Bullet Ticker (Trademark e-Governance portal element) */}
      <div className="w-full bg-[#1b2542] border-b border-indigo-550/20 py-1.5 px-4 md:px-16 text-xs text-slate-200 overflow-hidden flex items-center select-none shadow-sm font-sans shrink-0">
        <span className="bg-[#b45309] text-amber-100 font-sans text-[8px] md:text-[9px] font-extrabold uppercase px-2 py-0.5 rounded shrink-0 mr-3.5 flex items-center gap-1 animate-pulse tracking-wider">
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full inline-block animate-ping"></span>
          <span>{language === Language.EN ? "BULLETIN" : "அறிவிப்புகள்"}</span>
        </span>
        <div className="w-full overflow-hidden relative">
          <marquee
            scrollamount="4"
            className="w-full h-full whitespace-nowrap text-[11px] md:text-xs font-medium text-indigo-100"
            onMouseOver={(e: any) => e.target.stop()}
            onMouseOut={(e: any) => e.target.start()}
          >
            {language === Language.EN
              ? "🌾 CENTRAL DIRECT BENEFIT TRANSFER LINKED: Central Cabinet approved ₹14,580 Cr rural support. Direct benefit seed cycles successfully routed via PFMS portal. • 🆕 SCHEME ADVISORY: 27 integrated Central-State schemes added across agricultural and higher education ministries. Check eligibility using Aadhaar Handshake. • 🔒 SECURE COMMUNICATIONS: Handshake pathways are certified under Section 3A of UIDAI IT framework."
              : "🌾 மத்திய நேரடி மானியப் பரிமாற்றம் (DBT) முகப்பு: ₹14,580 கோடி ஊரக நல மானிய நிதி விடுவிக்கப்பட்டது. • 🆕 புதிய அறிவிப்பு: விவசாயம் மற்றும் உயர்கல்வித் துறைகளின் கீழ் 27 புதிய மத்திய-மாநில கூட்டுத் திட்டங்கள் இணைக்கப்பட்டுள்ளன. • 🔒 பாதுகாப்பு நெறிமுறை: ஆதாரின்கீழ் குடிமக்கள் இ-கேஒய்சி தகவல்கள் வெற்றிகரமாக பராமரிக்கப்படுகிறது."}
          </marquee>
        </div>
      </div>
    </div>
  );
}
