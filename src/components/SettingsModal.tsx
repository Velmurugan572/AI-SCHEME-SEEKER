import React, { useState } from "react";
import { Language } from "../types";
import {
  X,
  Settings,
  BellRing,
  PhoneCall,
  Mail,
  RefreshCw,
  Sliders,
  Sparkles,
  Users,
  ShieldCheck,
  Languages,
  CheckCircle2,
  Trash2,
  Phone,
  Sun,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SettingsModalProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isOpen: boolean;
  onClose: () => void;
  onResetNotifications: () => void;
  onToggleSoundEffects: (enabled: boolean) => void;
  soundEffectsEnabled: boolean;
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  isOfflineSimulated: boolean;
  onToggleOfflineSimulated: (offline: boolean) => void;
}

export default function SettingsModal({
  language,
  setLanguage,
  isOpen,
  onClose,
  onResetNotifications,
  onToggleSoundEffects,
  soundEffectsEnabled,
  theme,
  setTheme,
  isOfflineSimulated,
  onToggleOfflineSimulated,
}: SettingsModalProps) {
  // Local active setting parameters
  const [textSize, setTextSize] = useState<"normal" | "medium" | "large">(() => {
    return (localStorage.getItem("gov_benefits_text_size") as any) || "normal";
  });
  const [autoMatchEnabled, setAutoMatchEnabled] = useState<boolean>(() => {
    return localStorage.getItem("gov_benefits_auto_match") !== "false";
  });
  const [biometricMock, setBiometricMock] = useState<boolean>(() => {
    return localStorage.getItem("gov_benefits_biometric_mock") === "true";
  });
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem("gov_benefits_text_size", textSize);
    localStorage.setItem("gov_benefits_auto_match", String(autoMatchEnabled));
    localStorage.setItem("gov_benefits_biometric_mock", String(biometricMock));
    localStorage.setItem("gov_benefits_theme", theme);
    
    // Dispatch a custom event to update global HTML class if needed
    if (textSize === "large") {
      document.documentElement.style.fontSize = "18px";
    } else if (textSize === "medium") {
      document.documentElement.style.fontSize = "16px";
    } else {
      document.documentElement.style.fontSize = "14px";
    }

    setSuccessMsg(
      language === Language.EN
        ? "Preferences updated successfully!"
        : "விருப்பத்தேர்வுகள் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டன!"
    );

    setTimeout(() => {
      setSuccessMsg("");
      onClose();
    }, 1800);
  };

  const handleClearAllStorage = () => {
    localStorage.clear();
    onResetNotifications();
    setSuccessMsg(
      language === Language.EN
        ? "All local cache cleared! Rebooting experience..."
        : "அனைத்து தற்காலிக தரவுகளும் அழிக்கப்பட்டன!"
    );
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center font-sans px-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      ></motion.div>

      {/* Settings Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="relative bg-slate-900 border border-white/10 backdrop-blur-2xl w-full max-w-lg rounded-2xl overflow-hidden block p-6 shadow-2xl text-left text-slate-100 z-10"
      >
        {/* Header Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Branding header title */}
        <div className="mb-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
            <Settings className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              {language === Language.EN ? "Portal System Settings" : "தளத்தின் கணினியமைப்பு அமைப்புகள்"}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {language === Language.EN ? "Manage your secure accessibility & support options" : "தனித்துவ விருப்பத்தேர்வுகள் & பாதுகாப்பு நிர்வகிக்கவும்"}
            </p>
          </div>
        </div>

        {/* Temporary toast confirmation */}
        {successMsg && (
          <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl p-3 text-xs mb-4 font-mono font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="space-y-5 max-h-[380px] overflow-y-auto pr-1">
          {/* Section 1: Accessibility & Translations */}
          <div className="space-y-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
              <Languages className="w-4 h-4 text-indigo-400" />
              <span>{language === Language.EN ? "Display & Localization" : "மொழி & காட்சி மாற்று"}</span>
            </h4>

            {/* Toggle language select */}
            <div className="flex items-center justify-between gap-4 py-2 border-b border-white/5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "System Primary Language" : "முதன்மை மொழித் தேர்வு"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Switch language across the entire layout" : "தளத்தின் ஒட்டுமொத்த மொழியாக்கத்தை மாற்றவும்"}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setLanguage(Language.EN)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    language === Language.EN
                      ? "bg-indigo-600 border border-indigo-500 text-white"
                      : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage(Language.TA)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    language === Language.TA
                      ? "bg-indigo-600 border border-indigo-500 text-white"
                      : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>

            {/* Toggle dark/light theme */}
            <div className="flex items-center justify-between gap-4 py-2 border-b border-white/5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Display Mode" : "காட்சி முறைமை"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Switch between Dark and Light mode palettes" : "இருண்ட மற்றும் வெளிச்சப் பின்னணித் தேர்வுக்கு மாறுக"}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    theme === "dark"
                      ? "bg-indigo-600 border border-indigo-500 text-white"
                      : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{language === Language.EN ? "Dark" : "இருள்"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    theme === "light"
                      ? "bg-indigo-600 border border-indigo-500 text-white"
                      : "bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{language === Language.EN ? "Light" : "ஒளி"}</span>
                </button>
              </div>
            </div>

            {/* Font scale adjustment */}
            <div className="flex items-center justify-between gap-4 py-1.5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Text Scale Sizing" : "எழுத்துரு அளவு மாற்றம்"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Enlarge font rendering for high legibility" : "பார்க்கும் தன்மையை அதிகரிக்க எழுத்து அளவை மாற்றவும்"}
                </p>
              </div>
              <div className="flex bg-slate-950/40 p-1 rounded-lg border border-white/5 gap-1 shrink-0">
                {(["normal", "medium", "large"] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setTextSize(size)}
                    className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold transition-all cursor-pointer ${
                      textSize === size
                        ? "bg-white/10 text-white"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {size === "normal" ? "1x" : size === "medium" ? "1.2x" : "1.5x"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Interactive Smart Engines */}
          <div className="space-y-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
              <Sliders className="w-4 h-4 text-teal-400" />
              <span>{language === Language.EN ? "Algorithmic Handshake Options" : "தானியங்கி தேடல் விருப்பங்கள்"}</span>
            </h4>

            {/* Auto matching schemes toggle */}
            <div className="flex items-center justify-between gap-4 py-2 border-b border-white/5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Live Profile Match Alerting" : "நிகழ்நேர தகுதி பொருத்தம்"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Enable pop notifications when profile qualifications update" : "உங்கள் சுயவிவரம் மாறும்போது புதிய பரிந்துரைகளை அறிவிக்கவும்"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAutoMatchEnabled(!autoMatchEnabled)}
                className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  autoMatchEnabled ? "bg-teal-500" : "bg-slate-800"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    autoMatchEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                ></div>
              </button>
            </div>

            {/* Sound notification effects toggle */}
            <div className="flex items-center justify-between gap-4 py-2 border-b border-white/5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Acoustic Portal Feedback" : "அறிவிப்புகளுக்கான ஒலித் தாளங்கள்"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Play clean audio cues on alerts or clicks" : "காரியங்களை நிறைவேற்றும்போது ஒலி சமிக்ஞைகளை வழங்குதல்"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleSoundEffects(!soundEffectsEnabled)}
                className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  soundEffectsEnabled ? "bg-teal-500" : "bg-slate-800"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    soundEffectsEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                ></div>
              </button>
            </div>

            {/* Simulative UIDAI verification model */}
            <div className="flex items-center justify-between gap-4 py-1 border-b border-white/5 pb-2">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Aadhaar e-KYC Test Mode" : "ஆதார் இ-கேஒய்சி சோதனை முறை"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Simulate facial bio-verification instead of OTP sequence" : "உள்நுழைய முயலும் போது OTP க்கு பதிலாக முக பயோமெட்ரிக் சோதிப்பது"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBiometricMock(!biometricMock)}
                className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  biometricMock ? "bg-teal-500" : "bg-slate-800"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    biometricMock ? "translate-x-4" : "translate-x-0"
                  }`}
                ></div>
              </button>
            </div>

            {/* Simulated Offline Mode Toggle */}
            <div className="flex items-center justify-between gap-4 py-1.5">
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {language === Language.EN ? "Offline Caching Mode" : "ஆஃப்லைன் கேச்சிங் சோதனை"}
                </p>
                <p className="text-[10px] text-slate-500 leading-tight">
                  {language === Language.EN ? "Turn off network to view previously loaded scheme details from local storage cache" : "இணைய இணைப்பை துண்டித்து முன்னதாக பார்க்கப்பட்ட திட்ட விவரங்களை காண்பது"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleOfflineSimulated(!isOfflineSimulated)}
                className={`w-10 h-6 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  isOfflineSimulated ? "bg-amber-500" : "bg-slate-800"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isOfflineSimulated ? "translate-x-4" : "translate-x-0"
                  }`}
                ></div>
              </button>
            </div>
          </div>

          {/* Section 3: National Helpline Support Desk - EXPLICIT TELEMETRY AT 8072446249 */}
          <div className="space-y-3 bg-[#6366f1]/5 border border-indigo-500/10 p-4 rounded-xl">
            <div className="flex items-center gap-2 justify-between">
              <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider font-display flex items-center gap-2">
                <PhoneCall className="w-4 h-4" />
                <span>{language === Language.EN ? "National Help Desk" : "தேசிய உதவி மையம்"}</span>
              </h4>
              <span className="bg-emerald-500/20 text-emerald-400 font-mono text-[8px] font-bold px-1.5 py-0.5 rounded border border-emerald-500/10 animate-pulse uppercase leading-none">
                {language === Language.EN ? "Live Nodal Desk" : "செயலில் உள்ளது"}
              </span>
            </div>

            <p className="text-[10.5px] text-slate-400 leading-relaxed">
              {language === Language.EN
                ? "For direct assistance with matching criteria, scheme dispatch status, or technical difficulties, immediately dial our priority helpline."
                : "சலுகைகள் பொருந்துதல், திட்டத் தவணைகள் அல்லது தொழில்நுட்பக் கோளாறுகளுக்கு எங்களின் நேரடி உடனடி உதவி எண்ணை அழைக்கவும்."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Phone contact card highlighting 8072446249 directly */}
              <a
                href="tel:8072446249"
                className="flex items-center gap-3 p-3 bg-slate-950/60 border border-white/5 rounded-xl hover:border-indigo-500/30 hover:bg-slate-950 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-600/15 text-indigo-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-left font-mono min-w-0">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-500 leading-none">Toll-Free Helpline</span>
                  <span className="text-xs font-extrabold text-white group-hover:text-indigo-300 transition-colors">80724 46249</span>
                </div>
              </a>

              {/* Email contact support card */}
              <a
                href="mailto:support@govbenefits.gov.in"
                className="flex items-center gap-3 p-3 bg-slate-950/60 border border-white/5 rounded-xl hover:border-indigo-500/30 hover:bg-slate-950 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-600/15 text-cyan-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-left font-mono min-w-0">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-500 leading-none">Email Nodal Desk</span>
                  <span className="text-[10.5px] font-bold text-white truncate max-w-full block group-hover:text-cyan-300 transition-colors">support@govbenefits.gov.in</span>
                </div>
              </a>
            </div>
          </div>

          {/* Section 4: Storage Wipe Reset option */}
          <div className="bg-rose-950/15 border border-rose-500/10 p-4 rounded-xl flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-rose-300">
                {language === Language.EN ? "Wipe Application Context" : "தளத்தின் தரவுகளை அழித்தல்"}
              </p>
              <p className="text-[10px] text-slate-500 leading-tight">
                {language === Language.EN ? "Clear notifications, session cookies, and local database cache" : "அனைத்து சாதன சேமிப்பையும் நீக்கி இயல்பு நிலைக்குக் கொண்டுசெல்ல"}
              </p>
            </div>
            <button
              onClick={handleClearAllStorage}
              className="py-1.5 px-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer group select-none shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>{language === Language.EN ? "Factory Reset" : "தரவை அழி"}</span>
            </button>
          </div>
        </div>

        {/* Action Button Footer */}
        <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 text-xs font-extrabold transition-colors cursor-pointer text-center"
          >
            {language === Language.EN ? "Discard Changes" : "இயல்புநிலை"}
          </button>
          <button
            onClick={handleSave}
            className="flex-[2] py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-extrabold transition-all cursor-pointer text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/15"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{language === Language.EN ? "Apply Settings" : "அமைப்புகளைச் சேமி"}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
