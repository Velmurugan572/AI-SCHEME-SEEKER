import { useState } from "react";
import { Language, Scheme, UserProfile } from "../types";
import { SCHEMES } from "../data";
import { motion } from "motion/react";
import {
  Wheat,
  HeartIcon,
  Home,
  CheckCircle,
  Briefcase,
  TrendingUp,
  Search,
  PlusCircle,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Award,
  BookOpen,
  X,
  Compass,
  Mic,
  MicOff,
  FileText,
  Calendar,
  ArrowUpRight,
  Lock,
  AlertCircle,
  Loader2
} from "lucide-react";

interface DashboardViewProps {
  language: Language;
  profile: UserProfile;
  onChangeTab: (tab: "assessment" | "dashboard" | "ai_assistant" | "home") => void;
  onSelectSchemeItem: (scheme: Scheme) => void;
  isOffline: boolean;
  cachedSchemeIds: string[];
  isProfileUpdated: boolean;
}

export default function DashboardView({
  language,
  profile,
  onChangeTab,
  onSelectSchemeItem,
  isOffline,
  cachedSchemeIds,
  isProfileUpdated,
}: DashboardViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All Matches");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isListening, setIsListening] = useState(false);

  // States for AI Strategy Optimizer Plan (Gemini-Powered)
  const [aiReport, setAiReport] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiReportTab, setAiReportTab] = useState<"priorities" | "documents" | "steps">("priorities");

  const generateAiReport = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch("/api/optimize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ profile }),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate report.");
      }
      const data = await response.json();
      setAiReport(data);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Something went wrong.");
    } finally {
      setAiLoading(false);
    }
  };

  const startVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(language === Language.EN ? "Voice recognition is not supported in this browser." : "குரல் உள்ளீடு செய்ய உங்களது உலாவியில் வசதி இல்லை.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === Language.EN ? "en-IN" : "ta-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onerror = (e: any) => {
      console.error("Speech Recognition Error:", e);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      if (result) {
        setSearchQuery(result);
      }
    };

    recognition.start();
  };

  const categories = ["All Matches", "Agriculture", "Healthcare", "Education", "Pension", "Business", "Housing"];

  // Calculate dynamic match values or score based on user profile
  const getDynamicScore = (scheme: Scheme) => {
    if (!isProfileUpdated || !profile.name) return 0;
    let score = scheme.matchPercentage;

    // Dynamic adjustment weights
    if (scheme.id === "pm-kisan") {
      const isFarmer = profile.occupation.toLowerCase().includes("farm");
      score = isFarmer ? 99 : 45;
    } else if (scheme.id === "ayushman-bharat") {
      const isLowIncome = profile.income && Number(profile.income) < 300000;
      score = isLowIncome ? 98 : 70;
    } else if (scheme.id === "pm-awas-yojana") {
      const isLowerSocio = profile.category !== "general";
      score = isLowerSocio ? 94 : 60;
    } else if (scheme.id === "nsp-scholarship") {
      const isStudent = profile.occupation.toLowerCase().includes("stud") || profile.occupation.toLowerCase().includes("colleg");
      score = isStudent ? 97 : 55;
    } else if (scheme.id === "atal-pension") {
      const isUnderAge = profile.age && Number(profile.age) <= 40;
      score = isUnderAge ? 95 : 30;
    }
    return score;
  };

  // Dynamic match reason substitution
  const getDynamicReason = (scheme: Scheme, lang: Language) => {
    if (!isProfileUpdated || !profile.name) {
      return lang === Language.EN
        ? "Please check and update your Personal Profile to customize match analytics & check scheme eligibility."
        : "உங்களது சுயவிவரக் குறிப்பை அப்டேட் செய்வதன் மூலம் உங்களுக்குரிய தகுதிகள் மற்றும் பொருத்தங்களைக் கணக்கிடலாம்.";
    }

    if (scheme.id === "pm-kisan") {
      const isFarmer = profile.occupation.toLowerCase().includes("farm");
      if (isFarmer) {
        return lang === Language.EN
          ? `Matches perfectly as your occupation is Registered ${profile.occupation}.`
          : `உங்கள் பதிவுசெய்யப்பட்ட தொழிலான ${profile.occupation} என்ற விபரங்களுடன் முழுமையாக பொருந்துகிறது.`;
      } else {
        return lang === Language.EN
          ? "Low compatibility: requires direct landholding & agricultural occupation."
          : "குறைந்த பொருத்தம்: நேரடி நில உடைமை மற்றும் விவசாயத் தொழில் தேவை.";
      }
    }

    if (scheme.id === "ayushman-bharat") {
      const incomeLimit = Number(profile.income || 0);
      return lang === Language.EN
        ? `Calculated on family income ₹${incomeLimit.toLocaleString()} and category [${profile.category || "General"}].`
        : `குடும்ப ஆண்டு வருமானம் ₹${incomeLimit.toLocaleString()} மற்றும் உங்களது வகைப்பாடு [${profile.category || "பொது"}] பிரிவுகளின் அடிப்படையில்.`;
    }

    if (scheme.id === "pm-awas-yojana") {
      return lang === Language.EN
        ? `Fits profile with State (${profile.state || "Tamil Nadu"}) and rural status.`
        : `வசிக்கும் மாநிலம் (${profile.state || "தமிழ்நாடு"}) மற்றும் கிராமப்புற சூழலுக்குப் பொருந்துகிறது.`;
    }

    return lang === Language.EN ? scheme.matchReasonEn : scheme.matchReasonTa;
  };

  const filteredSchemes = SCHEMES.map((scheme) => ({
    ...scheme,
    matchPercentage: getDynamicScore(scheme)
  }))
    .filter((scheme) => {
      // Search check
      const text = `${scheme.titleEn} ${scheme.titleTa} ${scheme.descriptionEn} ${scheme.descriptionTa}`.toLowerCase();
      // Simple sanitize default query to empty
      const queryToUse = searchQuery;
      const matchesSearch = text.includes(queryToUse.toLowerCase());

      // Category check
      if (activeCategory === "All Matches") return matchesSearch;
      return scheme.category === activeCategory && matchesSearch;
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Wheat":
        return <Wheat className="w-5 h-5 text-indigo-400" />;
      case "HeartPulse":
        return <HeartIcon className="w-5 h-5 text-indigo-400" />;
      case "Home":
        return <Home className="w-5 h-5 text-indigo-400" />;
      case "Briefcase":
        return <Briefcase className="w-5 h-5 text-indigo-400" />;
      case "TrendingUp":
        return <TrendingUp className="w-5 h-5 text-indigo-400" />;
      default:
        return <Compass className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-transparent min-h-screen py-8 max-w-7xl mx-auto px-6">
      {/* Profile Un-updated / Normal Guest State Banner */}
      {!isProfileUpdated && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-6 bg-gradient-to-r from-indigo-950/40 via-red-950/10 to-indigo-950/40 border border-indigo-500/20 rounded-2xl relative overflow-hidden text-left shadow-lg"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[40px] rounded-full pointer-events-none"></div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
            <div className="space-y-1.5 max-w-3xl">
              <span className="px-3 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
                {language === Language.EN ? "GUEST MODE (UNPERSONALIZED)" : "விருந்தினர் தகுதி (இயல்பானது)"}
              </span>
              <h2 className="text-lg md:text-xl font-bold text-white font-display flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400 fill-indigo-400/20" />
                <span>{language === Language.EN ? "Personalize Matches & Auto-Eligibility" : "தனிப்பயனாக்கப்பட்ட சலுகைகளைக் கணக்கிடவும்"}</span>
              </h2>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                {language === Language.EN
                  ? "You are currently exploring global schemes in standard/guest mode. Please complete or update your Personal Profile to check dynamic state qualifications, match matching indexes, and run e-KYC simulations."
                  : "தற்போது நீங்கள் இயல்பான முறையில் திட்டங்களை பார்க்கிறீர்கள். உங்களது சுயவிவரக் குறிப்பைத் தருவதன் மூலம் உங்களுக்குரிய தகுதிகள், நேரடி மானியம் மற்றும் பலன்களை உடனுக்குடன் கண்டறியலாம்."}
              </p>
            </div>
            <button
              onClick={() => onChangeTab("assessment")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs md:text-sm px-5 py-3 rounded-xl transition-all cursor-pointer shadow-md active:scale-95 whitespace-nowrap shrink-0"
            >
              {language === Language.EN ? "Complete Personal Info Profile" : "சுயவிவரத்தை நிரப்பவும்"}
            </button>
          </div>
        </motion.div>
      )}

      {/* Offline Mode Active Banner */}
      {isOffline && (
        <div className="mb-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-200">
          <div className="flex items-center gap-2.5">
            <span className="p-1 px-2.5 bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase rounded-full tracking-wider animate-pulse shrink-0 font-mono">
              OFFLINE CACHE ACTIVE
            </span>
            <p className="text-xs md:text-sm text-left leading-snug">
              {language === Language.EN 
                ? "Showing static offline snapshot. Only previously loaded scheme details are fully readable from local storage cache."
                : "நீங்கள் இணைய இணைப்பு இல்லாமல் இருக்கிறீர்கள். முன்பே பார்க்கப்பட்ட திட்டங்களின் விவரங்கள் மட்டுமே தற்காலிகச் சேமிப்பின் மூலம் கிடைக்கும்."}
            </p>
          </div>
          <span className="text-[10px] md:text-xs font-semibold font-mono bg-amber-500/20 border border-amber-500/15 px-2.5 py-0.5 rounded-full uppercase leading-none shrink-0">
            {cachedSchemeIds.length} Schemes Synchronized
          </span>
        </div>
      )}

      {/* Dashboard Top Header */}
      <section className="mb-8 text-left">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white font-display mb-2">
          {language === Language.EN ? "Eligible Schemes for You" : "உங்களுக்குரிய தகுதியான திட்டங்கள்"}
        </h1>
        <p className="text-slate-400 text-sm md:text-base">
          {language === Language.EN
            ? "We've analyzed your profile to find benefits that match your current needs."
            : "உங்களது சுயவிவரக் குறிப்பைக் கொண்டு தகுதியான திட்டங்களை உகந்த முறையில் கண்டறிந்துள்ளோம்."}
        </p>

        {/* Search bar inside dashboard */}
        <div className="mt-5 max-w-md relative flex items-center">
          <Search className="absolute left-4 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder={
              isListening
                ? (language === Language.EN ? "Listening..." : "கேட்கிறோம்...")
                : (language === Language.EN ? "Search schemes or keywords..." : "திட்டங்களை தேடவும்...")
            }
            value={searchQuery === " text-slate-100" ? "" : searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full bg-white/5 backdrop-blur-md border rounded-full pl-11 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white placeholder-slate-400 transition-all ${
              isListening ? "border-rose-500/40 ring-2 ring-rose-500/10 placeholder-rose-400" : "border-white/10"
            }`}
          />
          <button
            type="button"
            onClick={startVoiceSearch}
            className={`absolute right-3 p-1.5 rounded-full cursor-pointer transition-colors ${
              isListening
                ? "bg-rose-500 text-white animate-pulse"
                : "text-slate-400 hover:text-indigo-400 hover:bg-white/10"
            }`}
            title={language === Language.EN ? "Voice Search" : "குரல் தேடல்"}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        </div>
      </section>

      {/* Gemini AI benefits strategy optimizer panel */}
      <section className="mb-10 text-left">
        <div className="bg-gradient-to-br from-indigo-950/70 via-slate-900/60 to-indigo-950/70 border border-indigo-500/15 backdrop-blur-xl rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 border-b border-white/5 pb-5 relative z-10">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 rounded-md text-[9px] font-bold uppercase tracking-widest font-mono flex items-center gap-1.5 w-fit">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>{language === Language.EN ? "GEMINI AI ADVISORY" : "ஜெமினி AI வழிகாட்டி"}</span>
              </span>
              <h2 className="text-lg md:text-xl font-extrabold text-white font-display">
                {language === Language.EN ? "AI Strategic Benefits Optimizer Plan" : "AI சலுகைகள் மேம்பாட்டுத் திட்டம்"}
              </h2>
              <p className="text-xs text-slate-400">
                {language === Language.EN
                  ? "Real-time eligibility diagnostic, document mapping, and application sequential timeline guide."
                  : "நிகழ்நேர தகுதி சோதனை, தேவையான ஆவணப் பட்டியல் மற்றும் நேரடி விண்ணப்ப வழிகாட்டி."}
              </p>
            </div>

            {isProfileUpdated && !aiReport && !aiLoading && (
              <button
                onClick={generateAiReport}
                className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                {language === Language.EN ? "Generate AI Strategy Roadmap" : "வழிகாட்டி வரைபடத்தை உருவாக்குங்கள்"}
              </button>
            )}
          </div>

          {/* Conditional renders based on profile status and report loading */}
          {!isProfileUpdated ? (
            <div className="flex flex-col items-center justify-center text-center py-6 px-4">
              <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700/50 flex items-center justify-center mb-3">
                <Lock className="w-4.5 h-4.5 text-slate-400" />
              </div>
              <h3 className="font-bold text-white text-sm mb-1">
                {language === Language.EN ? "AI Optimizer Plan is Locked" : "AI வழிகாட்டி பூட்டப்பட்டுள்ளது"}
              </h3>
              <p className="text-slate-400 text-xs max-w-md leading-relaxed mb-4">
                {language === Language.EN
                  ? "Complete your Personal Info Profile first to allow Gemini to cross-reference your specific state, age, occupation, and income to map out a clear approval strategy."
                  : "உங்களுக்குரிய தகுதிகள், தேவையான ஆவணங்களைக் கணக்கிட முதலில் உங்களது விவரக்குறிப்பை (Personal Profile) பூர்த்தி செய்யவும்."}
              </p>
              <button
                onClick={() => onChangeTab("assessment")}
                className="bg-indigo-600/25 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/40 font-bold text-xs px-4 py-2 rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                {language === Language.EN ? "Complete Personal Info Profile" : "சுயவிவரத்தை நிரப்பவும்"}
              </button>
            </div>
          ) : aiLoading ? (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mb-4" />
              <div className="space-y-1.5 animate-pulse">
                <h4 className="font-bold text-sm text-indigo-300 font-mono">
                  {language === Language.EN ? "ANALYZING ELIGIBILITY PARAMS..." : "தகுதிகளை ஆராய்கிறது..."}
                </h4>
                <p className="text-slate-400 text-[11px] max-w-sm leading-relaxed">
                  {language === Language.EN
                    ? "Asking Gemini to perform multi-criteria checks, state document correlations, and sequence application priorities bilingually..."
                    : "பொருத்தமான மத்திய-மாநில அரசு திட்டங்களைத் தேர்வுசெய்து சிறந்த விண்ணப்ப வரிசைமுறையை ஜெமினி வடிவமைக்கிறது..."}
                </p>
              </div>
            </div>
          ) : aiError ? (
            <div className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl flex items-center justify-between gap-3">
              <div className="flex gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span className="text-xs text-red-300">{aiError}</span>
              </div>
              <button
                onClick={generateAiReport}
                className="bg-red-550/10 hover:bg-red-500/20 border border-red-550/30 text-red-450 text-red-400 font-bold text-xs px-3 py-1.5 rounded-lg transition-all active:scale-95 cursor-pointer"
              >
                {language === Language.EN ? "Retry" : "மீண்டும் முயலுங்கள்"}
              </button>
            </div>
          ) : aiReport ? (
            <div className="space-y-6 relative z-10 animate-in fade-in duration-300">
              {/* Overall Match Scale Banner */}
              <div className="p-4 bg-indigo-950/20 rounded-2xl border border-indigo-500/10 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 flex-grow max-w-xl">
                  <div className="flex items-center justify-between text-xs font-mono font-bold">
                    <span className="text-slate-300 uppercase tracking-widest">{language === Language.EN ? "Citizenship Readiness Score" : "விண்ணப்பிப்பதற்கான தகுதி நிலை"}</span>
                    <span className="text-indigo-400 font-extrabold text-sm">{aiReport.overallScore}/100</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500" 
                      style={{ width: `${aiReport.overallScore}%` }}
                    />
                  </div>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl md:max-w-xs">
                  <h4 className="font-bold text-slate-200 text-xs mb-1 font-sans flex items-center gap-1">
                    <span>💡</span>
                    <span>{language === Language.EN ? "Gemini Verdict" : "AI கருத்துமுறை"}</span>
                  </h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {language === Language.EN ? aiReport.fitVerdictEn : aiReport.fitVerdictTa}
                  </p>
                </div>
              </div>

              {/* Subtabs for Optimizer */}
              <div className="border-b border-white/5 flex gap-1 overflow-x-auto pb-0.5 shrink-0">
                {[
                  { id: "priorities", icon: Award, labelEn: "Prioritized Schemes", labelTa: "உகந்த திட்டங்கள்" },
                  { id: "documents", icon: FileText, labelEn: "Required Verification Docs", labelTa: "தேவையான சான்றிதழ்கள்" },
                  { id: "steps", icon: Calendar, labelEn: "Application Sequence", labelTa: "விண்ணப்ப வழிமுறை" }
                ].map((t) => {
                  const Icon = t.icon;
                  const isActive = aiReportTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setAiReportTab(t.id as any)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl font-bold text-xs uppercase tracking-wider font-mono whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                        isActive
                          ? "border-indigo-500 text-indigo-400 bg-indigo-500/5 font-extrabold"
                          : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{language === Language.EN ? t.labelEn : t.labelTa}</span>
                    </button>
                  );
                })}
              </div>

              {/* Priority schemes tab content */}
              {aiReportTab === "priorities" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-200">
                  {aiReport.priorities && aiReport.priorities.map((item: any, idx: number) => {
                    const localMatch = SCHEMES.find(s => s.id === item.schemeId);
                    return (
                      <div 
                        key={idx}
                        className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-indigo-500/10 transition-all rounded-xl p-4 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-extrabold text-white text-sm font-sans block hover:text-indigo-400 transition-colors">
                              {language === Language.EN ? item.titleEn : item.titleTa}
                            </h4>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider font-mono uppercase ${
                              item.difficultyEn.toLowerCase() === "easy" 
                                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                                : item.difficultyEn.toLowerCase() === "medium"
                                ? "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                                : "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
                            }`}>
                              {language === Language.EN ? item.difficultyEn : item.difficultyTa}
                            </span>
                          </div>
                          
                          <div className="text-[11px] font-mono leading-relaxed bg-[#101925] border border-white/5 py-1 px-2.5 rounded-lg w-fit text-slate-300">
                            <strong>{language === Language.EN ? "Benefit Estimate:" : "சலுகை மதிப்பு:"}</strong> {language === Language.EN ? item.estimatedBenefitEn : item.estimatedBenefitTa}
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed bg-white/[0.01] p-2 rounded-lg border border-dashed border-white/5">
                            <span className="font-semibold text-indigo-300">💡 {language === Language.EN ? "AI Approval Tip:" : "AI உதவிக்குறிப்பு:"}</span> {language === Language.EN ? item.tipEn : item.tipTa}
                          </p>
                        </div>

                        {/* Interactive linkage to pull drawer details */}
                        {localMatch && (
                          <div className="mt-3.5 pt-3 border-t border-white/5 flex justify-end">
                            <button
                              onClick={() => {
                                onSelectSchemeItem(localMatch);
                              }}
                              className="text-[11px] font-mono font-bold text-indigo-450 text-indigo-400 hover:text-indigo-300 flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-indigo-500/5 transition-all cursor-pointer"
                            >
                              <span>{language === Language.EN ? "Read Scheme Details" : "திட்ட விவரங்கள் பார்க்க"}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Document verification checklist content */}
              {aiReportTab === "documents" && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {aiReport.documents && aiReport.documents.map((doc: any, index: number) => (
                      <div key={index} className="p-3.5 bg-slate-950/40 border border-white/5 hover:border-indigo-500/10 rounded-xl transition-all text-xs flex gap-3 items-start">
                        <div className="text-sm bg-indigo-500/10 border border-indigo-500/20 p-2 rounded-lg shrink-0 text-indigo-400">
                          📄
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-slate-100 font-sans">
                            {language === Language.EN ? doc.nameEn : doc.nameTa}
                          </h4>
                          <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
                            {language === Language.EN ? doc.purposeEn : doc.purposeTa}
                          </p>
                          <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-semibold pt-1">
                            🏛️ Issued by: <span className="text-slate-300">{language === Language.EN ? doc.issuerEn : doc.issuerTa}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Roadmap timeline sequentials */}
              {aiReportTab === "steps" && (
                <div className="space-y-3.5 animate-in fade-in duration-200">
                  <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-500/10">
                    {aiReport.strategicSteps && aiReport.strategicSteps.map((step: any, index: number) => (
                      <div key={index} className="relative space-y-1.5 text-xs">
                        <div className="absolute -left-[22px] top-0 w-4 h-4 bg-indigo-600 outline outline-4 outline-slate-900 border border-indigo-300 rounded-full flex items-center justify-center text-[9px] font-bold text-white font-mono">
                          {step.stepNumber}
                        </div>
                        <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-white/5 pb-1.5">
                            <strong className="font-extrabold text-slate-100 text-sm">
                              {language === Language.EN ? step.actionEn : step.actionTa}
                            </strong>
                            <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                              📅 {language === Language.EN ? "Timeline:" : "கால அளவு:"} {language === Language.EN ? step.timelineEn : step.timelineTa}
                            </span>
                          </div>

                          <div className="p-2.5 bg-amber-950/15 border border-amber-500/10 text-amber-300/90 rounded-lg text-[11px] leading-relaxed flex gap-2 items-start font-sans">
                            <span className="text-xs shrink-0 select-none">🚨</span>
                            <p>
                              <strong>{language === Language.EN ? "Warning / Precaution:" : "முன்னெச்சரிக்கை பிழை திருத்தம்:"}</strong> {language === Language.EN ? step.warningEn : step.warningTa}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reset analyzer button */}
              <div className="pt-3 border-t border-white/5 flex gap-2 justify-end">
                <button
                  onClick={generateAiReport}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold font-mono text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg border border-white/10 transition-all active:scale-95 cursor-pointer"
                >
                  🔄 {language === Language.EN ? "Re-diagnose Strategy" : "மறு பரிசோதனை"}
                </button>
              </div>
            </div>
          ) : (
            /* Idle initial CTA before generation */
            <div className="flex flex-col items-center justify-center text-center py-8 px-4 relative z-10 animate-in fade-in duration-300">
              <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mb-3 text-indigo-400">
                🚀
              </div>
              <h3 className="font-extrabold text-white text-sm mb-1">
                {language === Language.EN ? "Personalized Strategy Report Available" : "தனிப்பயனாக்கப்பட்ட திட்ட அறிக்கை தயார்"}
              </h3>
              <p className="text-slate-400 text-xs max-w-md leading-relaxed mb-4">
                {language === Language.EN
                  ? "We can now correlate your completed Personal Profile facts with dynamic central databases to synthesize a premium, step-by-step benefit optimizer roadmap via Gemini."
                  : "உங்களது சுயவிவரக்குறிப்பு விவரங்களை அடிப்படையாகக் கொண்டு, ஜெமினி AI அல்காரிதம் மூலம் தகுதிகள் மற்றும் விண்ணப்பிக்கும் வரைபடங்களை உடனே கணக்கிடுங்கள்."}
              </p>
              <button
                onClick={generateAiReport}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl transition-all shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-95 cursor-pointer"
              >
                {language === Language.EN ? "Generate AI Strategy Roadmap with Gemini" : "ஜெமினி AI வழிகாட்டி வரைபடத்தை உருவாக்குங்கள்"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Quick Category Filters */}
      <section className="flex gap-2.5 overflow-x-auto pb-4 mb-6 scrollbar-hide shrink-0 text-left">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold text-xs md:text-sm whitespace-nowrap transition-all border cursor-pointer ${
              activeCategory === cat
                ? "bg-indigo-600 text-white border-indigo-500/30 shadow-sm font-bold scale-[1.02]"
                : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {language === Language.EN
              ? cat
              : cat === "All Matches"
              ? "சிறப்பானவை"
              : cat === "Agriculture"
              ? "விவசாயம்"
              : cat === "Healthcare"
              ? "மருத்துவம்"
              : cat === "Education"
              ? "கல்வி"
              : cat === "Pension"
              ? "ஓய்வூதியம்"
              : cat === "Business"
              ? "தொழில் கடன்"
              : "மாநில வீடுகள்"}
          </button>
        ))}
      </section>

      {/* Bento Grid layout matches */}
      {filteredSchemes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {filteredSchemes.map((scheme, index) => {
            const isFeatured = scheme.id === "pm-kisan" || scheme.id === "pm-awas-yojana";
            return (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-10px" }}
                whileHover={{ y: -6, scale: isFeatured ? 1.012 : 1.02, borderColor: "rgba(99, 102, 241, 0.45)", boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.25)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: Math.min(index * 0.04, 0.2) }}
                className={`bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg shadow-indigo-950/25 rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer futuristic-glow-card ${
                  isFeatured ? "md:col-span-2 flex-col md:flex-row" : ""
                }`}
              >
                {/* Visual / Image block for Featured Wide Cards */}
                {isFeatured && scheme.imgUrl && (
                  <div className="md:w-1/3 bg-slate-900 border-r border-white/10 relative min-h-[160px] md:min-h-full">
                    <img
                      alt={scheme.titleEn}
                      className="w-full h-full object-cover opacity-80"
                      src={scheme.imgUrl}
                    />
                    {isProfileUpdated ? (
                      <div className="absolute top-4 left-4 bg-indigo-600 text-white border border-indigo-500/30 text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider shadow-md">
                        {scheme.matchPercentage}% Match
                      </div>
                    ) : (
                      <div className="absolute top-4 left-4 bg-slate-800/90 text-slate-300 border border-slate-700/50 text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider shadow-md font-mono">
                        {language === Language.EN ? "STANDARD" : "பொது"}
                      </div>
                    )}
                  </div>
                )}

                {/* Body Block */}
                <div className={`p-6 flex flex-col justify-between flex-1 ${isFeatured ? "md:w-2/3" : ""}`}>
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        {!isFeatured && (
                          <div className="p-2 bg-white/5 border border-white/10 rounded-xl">
                            {getIconComponent(scheme.iconName)}
                          </div>
                        )}
                        <h3 className="font-bold text-white font-display text-base md:text-lg leading-snug">
                          {language === Language.EN ? scheme.titleEn : scheme.titleTa}
                        </h3>
                      </div>

                      {!isFeatured && (
                        <div className="text-right shrink-0">
                          {isProfileUpdated ? (
                            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold px-2 py-1 rounded uppercase font-mono">
                              {scheme.matchPercentage}% Fits
                            </span>
                          ) : (
                            <span className="bg-slate-800/40 text-slate-400 border border-slate-700 text-[10px] font-bold px-2 py-1 rounded uppercase font-mono">
                              {language === Language.EN ? "STANDARD" : "பொது"}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-cyan-400 font-semibold text-xs font-mono mb-4">
                      <span>
                        {language === Language.EN ? scheme.benefitEn : scheme.benefitTa}
                      </span>
                    </div>

                    {/* Localised dynamic match reason container */}
                    <div className="bg-indigo-950/20 rounded-xl p-3.5 mb-4 border-l-4 border-indigo-500/30 text-xs">
                      <p className="font-bold text-indigo-400 uppercase tracking-widest text-[9px] mb-0.5">Match Reason</p>
                      <p className="text-slate-300 leading-relaxed">
                        {getDynamicReason(scheme, language)}
                      </p>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {language === Language.EN ? scheme.descriptionEn : scheme.descriptionTa}
                    </p>
                  </div>

                  {/* Tags for scheme metadata */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(language === Language.EN ? scheme.tagsEn : scheme.tagsTa).map((t, idx) => (
                      <span key={idx} className="bg-white/5 border border-white/10 text-slate-300 text-[10px] font-mono px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
                    <div className="flex flex-col gap-1 text-left">
                      {scheme.nextInstallmentEn ? (
                        <span className="text-[10px] text-slate-400 font-mono font-medium italic">
                          {language === Language.EN ? scheme.nextInstallmentEn : scheme.nextInstallmentTa}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-mono font-medium">
                          {language === Language.EN ? `Direct Portal Apply` : "நேரடி விண்ணப்பம்"}
                        </span>
                      )}

                      {cachedSchemeIds.includes(scheme.id) ? (
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold font-mono">
                          <CheckCircle className="w-3 h-3 text-emerald-400" />
                          <span>CACHED OFFLINE</span>
                        </span>
                      ) : isOffline ? (
                        <span className="flex items-center gap-1 text-[10px] text-rose-450 font-bold font-mono">
                          <X className="w-3 h-3 text-rose-500" />
                          <span>ONLINE ONLY</span>
                        </span>
                      ) : null}
                    </div>

                    <button
                      onClick={() => onSelectSchemeItem(scheme)}
                      className={`text-xs md:text-sm font-bold px-5 py-2 rounded-full cursor-pointer transition-all active:scale-95 shadow-md shrink-0 ${
                        isOffline && !cachedSchemeIds.includes(scheme.id)
                          ? "bg-white/5 text-slate-500 border border-white/10 pointer-events-none"
                          : "bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-indigo-500/20"
                      }`}
                      disabled={isOffline && !cachedSchemeIds.includes(scheme.id)}
                    >
                      {isOffline && !cachedSchemeIds.includes(scheme.id)
                        ? (language === Language.EN ? "Online Required" : "இணையம் தேவை")
                        : (language === Language.EN ? "View Details" : "விவரங்களைப் பார்க்க")}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-2xl text-center text-slate-400 max-w-md mx-auto space-y-4">
          <Search className="w-12 h-12 mx-auto text-indigo-400 animate-pulse" />
          <p className="font-bold text-white font-display">
            {language === Language.EN ? "No matches found" : "பொருத்தமான திட்டங்கள் எதுவும் இல்லை"}
          </p>
          <p className="text-xs">
            {language === Language.EN
              ? "We couldn't find any government schemes in this category mismatching your keyword inputs. Try another filter!"
              : "மாற்று தேடல் சொற்கள் அல்லது வேறு பிரிவுகளைத் தேர்ந்தெடுத்து பரிசோதிக்கவும்!"}
          </p>
        </div>
      )}

      {/* Direct Benefit Transfer (DBT) Ledger / PFMS Transaction logs (e-Governance pinnacle element) */}
      <section className="mt-12 bg-slate-900/40 border border-white/5 backdrop-blur-xl rounded-2xl p-6 md:p-8 space-y-6 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold uppercase tracking-widest mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              <span>NPCI Aadhaar Mapping Active</span>
            </div>
            <h3 className="text-xl font-extrabold text-white font-display">
              {language === Language.EN ? "Direct Benefit Transfer (DBT) Ledger" : "நேரடிப் பணப்பரிமாற்றம் (DBT) மற்றும் PFMS பதிவேடு"}
            </h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              {language === Language.EN ? "Official PFMS Centralized Transaction Ledger" : "அரசு நிதி பரிமாற்ற பதிவுகள்"}
            </p>
          </div>
          
          <div className="text-[10px] md:text-sm font-mono font-bold bg-[#14261d]/80 border border-emerald-500/20 text-emerald-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 uppercase select-none">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>
              {isProfileUpdated 
                ? `KYC SEEDED : ${profile.name}` 
                : (language === Language.EN ? "KYC LOCKED : GUEST" : "பதிவு: விருந்தினர்")}
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Glass locked overlay */}
          {!isProfileUpdated && (
            <div className="absolute inset-x-0 inset-y-0 bg-slate-950/85 backdrop-blur-md z-30 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-white/10 min-h-[260px]">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-3 text-lg shadow-inner">
                🔒
              </div>
              <h4 className="font-bold text-white text-sm md:text-base mb-1 font-display">
                {language === Language.EN ? "DBT Ledger & Aadhaar Mapping Locked" : "ஆதார் நேரடிப் பணபரிமாற்றப் பதிவேடு பூட்டப்பட்டுள்ளது"}
              </h4>
              <p className="text-slate-400 text-xs max-w-sm leading-relaxed mb-4">
                {language === Language.EN 
                  ? "Direct central routing gateways, subsidy logs, and transactional records are locked in standard mode. Please update your Personal Info to check state matched indexes!"
                  : "உங்களுக்குரிய நேரடிப் பணப்பரிமாற்றம் மற்றும் கருவூல விவரங்களைக் காண உங்களது சுயவிவரக் குறிப்பைப் பூர்த்தி செய்து கொள்ளவும்."}
              </p>
              <button
                onClick={() => onChangeTab("assessment")}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer active:scale-95 shadow-md shadow-indigo-500/10"
              >
                {language === Language.EN ? "Complete Personal Info Profile" : "சுயவிவரத்தை பூர்த்தி செய்க"}
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className={`w-full text-left text-xs uppercase font-mono tracking-wider text-slate-350 transition-all duration-300 ${!isProfileUpdated ? "blur-[3px] pointer-events-none select-none" : ""}`}>
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-slate-400 font-bold">
                  <th className="py-2.5">{language === Language.EN ? "Installment Scheme / ID" : "திட்டம்"}</th>
                  <th className="py-2.5">{language === Language.EN ? "Routing Gateway" : "வகை"}</th>
                  <th className="py-2.5 text-right">{language === Language.EN ? "Amount Seeded" : "மதிப்பு"}</th>
                  <th className="py-2.5 text-right">{language === Language.EN ? "PFMS Status" : "நிலைமை"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-[11px] md:text-xs text-slate-300 font-medium">
                {[
                  {
                    id: "PM-Kisan-11th",
                    schemeEn: "PM Kisan Samman Nidhi (Installment XI)",
                    schemeTa: "பிரதமர் கிசான் தவணை #11",
                    gateEn: "NPCI / Nodal APBS",
                    gateTa: "ஆதார் நேரடிப் பரிமாற்றம்",
                    amt: "₹2,000",
                    statusEn: "CREDITED",
                    statusTa: "செலுத்தப்பட்டது",
                    ref: "TXN-98218178-UTR",
                    cls: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                  },
                  {
                    id: "NSP-PostMat-26",
                    schemeEn: "NSP Post-Matric Scholarship Core",
                    schemeTa: "உயர்கல்வி உதவித் தொகை",
                    gateEn: "State DBT Port",
                    gateTa: "மாநில நிதிப்பிரிவு",
                    amt: "₹12,400",
                    statusEn: "PROCESSING",
                    statusTa: "பரிசீலனையில்",
                    ref: "PFMS-NODE-W34",
                    cls: "text-amber-400 bg-amber-500/10 border-amber-500/20"
                  },
                  {
                    id: "PMAY-Rural-S2",
                    schemeEn: "PM Awas Housing (Subvented S2)",
                    schemeTa: "பிரதம மந்திரி ஆவாஸ் யோஜனா",
                    gateEn: "SNA Treasury PFMS",
                    gateTa: "மத்திய கருவூலம்",
                    amt: "₹1,20,000",
                    statusEn: "SANCTIONED",
                    statusTa: "அனுமதிக்கப்பட்டது",
                    ref: "PMAY-RELEAS-W8",
                    cls: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
                  }
                ].map((ledger, index) => (
                  <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3">
                      <span className="font-sans font-bold text-white block">
                        {language === Language.EN ? ledger.schemeEn : ledger.schemeTa}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono font-medium lowercase">
                        REF: {ledger.ref}
                      </span>
                    </td>
                    <td className="py-3 text-slate-400">
                      {language === Language.EN ? ledger.gateEn : ledger.gateTa}
                    </td>
                    <td className="py-3 text-right font-bold text-white font-sans text-sm">
                      {ledger.amt}
                    </td>
                    <td className="py-3 text-right">
                      <span className={`px-2.5 py-1 text-[10px] font-bold border rounded-md inline-block ${ledger.cls}`}>
                        {language === Language.EN ? ledger.statusEn : ledger.statusTa}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI Insights Banner Card (Image 2) */}
      <div className="mt-12 bg-gradient-to-br from-slate-950 via-indigo-950/40 to-slate-950 border border-white/10 backdrop-blur-md text-white rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-xl text-left flex flex-col md:flex-row items-center gap-6 z-20">
        <div className="relative z-10 bg-indigo-600 border border-indigo-400/20 p-4 rounded-full text-indigo-200">
          <Sparkles className="w-8 h-8 fill-current" />
        </div>
        <div className="relative z-10 flex-grow space-y-2">
          <h2 className="text-lg md:text-xl font-bold text-white font-display">
            {language === Language.EN ? "Missing some information?" : "முழுமையான விபரங்கள் இல்லையா?"}
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            {language === Language.EN
              ? "Completing your profile could unlock 12 more state schemes for you and your family. Let our AI assistant help you fill the gaps."
              : "உங்களது சுயவிவரக் குறிப்பை முழுமையாகத் தருவதன் மூலம் உங்களது குடும்பத்திற்குரிய 12 புதிய சலுகைகளைத் திறக்கலாம். AI உதவியாளர் உதவட்டும்."}
          </p>
        </div>
        <div className="relative z-10 shrink-0 w-full md:w-auto text-center">
          <button
            onClick={() => onChangeTab("assessment")}
            className="bg-indigo-600 text-white hover:bg-indigo-500 border border-white/10 font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all active:scale-95 cursor-pointer w-full md:w-auto"
          >
            {language === Language.EN ? "Start Profile Sync" : "சுயவிவரப் பொருத்தம்"}
          </button>
        </div>

        {/* Backdrop decorative visual circles */}
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white opacity-5 rounded-full"></div>
        <div className="absolute right-24 -top-8 w-24 h-24 bg-indigo-500/15 opacity-20 rounded-full"></div>
      </div>
    </div>
  );
}
