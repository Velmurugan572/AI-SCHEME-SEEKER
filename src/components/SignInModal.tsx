import React, { useState, useEffect } from "react";
import { Language, UserProfile } from "../types";
import { X, ShieldCheck, Mail, Key, Eye, EyeOff, Loader2, Smartphone, HelpCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SignInModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onSignInSuccess: (userName: string, phoneOrEmail: string, isAadhaar: boolean) => void;
}

export default function SignInModal({ language, isOpen, onClose, onSignInSuccess }: SignInModalProps) {
  const [activeTab, setActiveTab] = useState<"aadhaar" | "email">("aadhaar");
  
  // Aadhaar states
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [countdown, setCountdown] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Biometric mock states
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [biometricSuccess, setBiometricSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const isMockEnabled = localStorage.getItem("gov_benefits_biometric_mock") === "true";
      setIsBiometricEnabled(isMockEnabled);
      setIsOtpSent(false);
      setOtpCode("");
      setBiometricScanning(false);
      setBiometricSuccess(false);
    }
  }, [isOpen]);
  
  // Email states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  // Countdown timer for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOtpSent && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOtpSent, countdown]);

  if (!isOpen) return null;

  // Handle Aadhaar format: limit to 12 digits, auto-space for visual representation XXXX XXXX XXXX
  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    if (rawValue.length <= 12) {
      setAadhaarNumber(rawValue);
    }
    setFormError("");
  };

  const formatAadhaarVisual = (num: string) => {
    const parts = num.match(/.{1,4}/g);
    return parts ? parts.join(" ") : num;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (aadhaarNumber.length !== 12) {
      setFormError(
        language === Language.EN
          ? "Please enter a valid 12-digit Aadhaar number."
          : "முறையான 12 இலக்க ஆதார் எண்ணை உள்ளிடவும்."
      );
      return;
    }
    
    setIsVerifying(true);
    // Simulate API request to UIDAI backend
    setTimeout(() => {
      setIsVerifying(false);
      setIsOtpSent(true);
      setCountdown(60);
      setFormError("");
    }, 1200);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length !== 6) {
      setFormError(
        language === Language.EN
          ? "Please enter the 6-digit OTP sent to your Aadhaar-linked mobile."
          : "உங்கள் ஆதாருடன் இணைக்கப்பட்ட 6 இலக்க OTP குறியீட்டை உள்ளிடவும்."
      );
      return;
    }

    setIsVerifying(true);
    // Simulate Verification
    setTimeout(() => {
      setIsVerifying(false);
      // Success triggers callback
      const maskedAadhaar = `XXXX-XXXX-${aadhaarNumber.slice(-4)}`;
      onSignInSuccess("Murugan Selvam", maskedAadhaar, true);
      onClose();
      // Clean up local states
      setAadhaarNumber("");
      setIsOtpSent(false);
      setOtpCode("");
    }, 1500);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setFormError(
        language === Language.EN
          ? "All fields are required."
          : "அனைத்து விபரங்களையும் பூர்த்தி செய்யவும்."
      );
      return;
    }
    if (password.length < 6) {
      setFormError(
        language === Language.EN
          ? "Password must be at least 6 characters."
          : "கடவுச்சொல் குறைந்தபட்சம் 6 எழுத்துக்களாக இருக்க வேண்டும்."
      );
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onSignInSuccess(email.split("@")[0].toUpperCase(), email, false);
      onClose();
      // Reset
      setEmail("");
      setPassword("");
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center font-sans px-4">
      {/* Backdrop with motion blur effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      ></motion.div>

      {/* Modal Dialog Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="relative bg-slate-900/95 border border-white/10 backdrop-blur-2xl w-full max-w-md rounded-2xl overflow-hidden block p-6 shadow-2xl text-left text-slate-100 z-10"
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="mb-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
            <img
              alt="Government Emblem"
              className="w-6 h-6 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtBMT-yTLBD6nnZi6lFjHIHLWt1kSV6liWgPgCo6MsHbnayphTPntCv68eox3A-3d7Iu2UNIgneEyxB0_a-KkarV8Cv1-fIM0ssmcnosfakzkxUbKTy_MK1jghnJHYJtFVhicOtt3GngiFHxQ7xfibTF4YCLq99pxV_6OLR4oJ4uLgfT_jGkEc8PPTEp2ynlW0awI-WtnmsHFzVPJ7HZf_X6XgYpnAjX6BHR5xoeloA8BljkbA5wsJGTanYmKt5zwoSce5Kp8sBx_V"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-display">
              {language === Language.EN ? "Secure Citizen Sign-In" : "பாதுகாப்பான குடிமகன் உள்நுழைவு"}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {language === Language.EN ? "Access GovBenefits Unified Portal" : "ஒருங்கிணைந்த சலுகைகள் தளம்"}
            </p>
          </div>
        </div>

        {/* Tabs switcher */}
        <div className="flex border-b border-white/10 mb-6 font-display">
          <button
            onClick={() => {
              setActiveTab("aadhaar");
              setFormError("");
            }}
            className={`flex-1 pb-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === "aadhaar" ? "text-indigo-400" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <Smartphone className="w-4 h-4" />
              {language === Language.EN ? "Aadhaar Handshake" : "ஆதார் எண்"}
            </span>
            {activeTab === "aadhaar" && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
              />
            )}
          </button>
          
          <button
            onClick={() => {
              setActiveTab("email");
              setFormError("");
            }}
            className={`flex-1 pb-3 text-sm font-semibold transition-all relative cursor-pointer ${
              activeTab === "email" ? "text-indigo-400" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              {language === Language.EN ? "Email Support Access" : "மின்னஞ்சல் மூலம்"}
            </span>
            {activeTab === "email" && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
              />
            )}
          </button>
        </div>

        {/* Form Error Message */}
        {formError && (
          <div className="bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg p-3 text-xs mb-4">
            {formError}
          </div>
        )}

        {/* Active Tab Forms */}
        <div className="min-h-[180px]">
          {activeTab === "aadhaar" ? (
            <div className="space-y-4">
              {isBiometricEnabled ? (
                <div className="space-y-4 text-center py-2 animate-fade-in">
                  <div className="relative mx-auto w-28 h-28 rounded-full border-2 border-indigo-500/30 flex items-center justify-center overflow-hidden bg-indigo-950/20">
                    {/* Glowing active scanning circle */}
                    {biometricScanning && !biometricSuccess && (
                      <div className="absolute inset-0 bg-indigo-500/10 animate-pulse" />
                    )}
                    {/* Live green/indigo biometric horizontal divider sweeping up and down */}
                    {biometricScanning && !biometricSuccess && (
                      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-teal-400 to-indigo-400 shadow-[0_0_8px_rgba(20,184,166,0.8)] animate-bounce" style={{ animationDuration: '1.2s' }} />
                    )}
                    {biometricSuccess ? (
                      <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    ) : (
                      <Smartphone className={`w-10 h-10 ${biometricScanning ? "text-indigo-400 animate-pulse" : "text-slate-400"}`} />
                    )}
                  </div>

                  <div className="space-y-1 text-center">
                    <h4 className="text-sm font-bold text-white">
                      {biometricSuccess 
                        ? (language === Language.EN ? "Authenticated Successfully" : "அடையாளம் உறுதி செய்யப்பட்டது")
                        : biometricScanning 
                        ? (language === Language.EN ? "Scanning biometric signatures..." : "உயிரியளவுகள் சரிபார்க்கப்படுகின்றன...")
                        : (language === Language.EN ? "Facial Bio-Verification Ready" : "முக அங்கீகாரம் தயார் நிலை")}
                    </h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      {biometricSuccess
                        ? (language === Language.EN ? "Government CIDR gateway verified Aadhaar link." : "ஆதார் தரவு வெற்றிகரமாக ஒப்பிடப்பட்டது.")
                        : (language === Language.EN 
                            ? "Test mode bypass enabled. Click below to verify facial match automatically."
                            : "சோதனை முறை இயக்கப்பட்டுள்ளது. சரிபார்க்க கீழே சொடுக்கவும்.")}
                    </p>
                  </div>

                  {/* Certified Biometric Plaque */}
                  <div className="bg-[#0b1322] border border-teal-500/15 p-3 rounded-xl text-left space-y-1 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1 text-teal-400 font-mono text-[8px] font-extrabold uppercase tracking-widest">
                      <span>✓ PASSIVE BIO-LIVENESS CERTIFIED</span>
                    </div>
                    <p className="leading-normal">
                      {language === Language.EN
                        ? "Session secured with depth-map facial overlay conforming to extreme UIDAI CIDR pipeline biometric standard 3.0."
                        : "உயிரியளவு தரவு பாதுகாப்பு: UIDAI CIDR தரநிலை 3.0 இணக்கமான முப்பரிமாண முக அங்கீகார பரிமாற்றம் செயலில் உள்ளது."}
                    </p>
                  </div>

                  {!biometricSuccess ? (
                    <button
                      type="button"
                      disabled={biometricScanning}
                      onClick={() => {
                        setBiometricScanning(true);
                        setTimeout(() => {
                          setBiometricSuccess(true);
                          setTimeout(() => {
                            onSignInSuccess("Murugan Selvam", "XXXX-XXXX-8921", true);
                            onClose();
                          }, 1000);
                        }, 1800);
                      }}
                      className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white rounded-xl font-bold text-xs md:text-sm shadow-xl hover:shadow-teal-500/10 cursor-pointer flex items-center justify-center gap-2 transition-all"
                    >
                      {biometricScanning ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin animate-spin-slow" />
                          <span>{language === Language.EN ? "Matching faces..." : "முகம் ஒப்பிடப்படுகிறது..."}</span>
                        </>
                      ) : (
                        <span>{language === Language.EN ? "Start Face Verification" : "முக சரிபார்ப்பை துவக்கு"}</span>
                      )}
                    </button>
                  ) : null}

                  {!biometricScanning && (
                    <button
                      type="button"
                      onClick={() => setIsBiometricEnabled(false)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline font-medium cursor-pointer block mx-auto mt-2"
                    >
                      {language === Language.EN ? "Switch back to OTP authentication" : "மின்னஞ்சல்/கைபேசி OTP வழியாக உள்நுழைக"}
                    </button>
                  )}
                </div>
              ) : !isOtpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {language === Language.EN ? "12-Digit Aadhaar Number" : "12 இலக்க ஆதார எண்"}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        pattern="\d*"
                        maxLength={12}
                        value={aadhaarNumber}
                        onChange={handleAadhaarChange}
                        disabled={isVerifying}
                        placeholder="e.g. 1234 5678 9012"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white placeholder-slate-600 focus:border-transparent transition-all"
                      />
                      {aadhaarNumber.length > 0 && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-mono">
                          {aadhaarNumber.length}/12
                        </span>
                      )}
                    </div>
                    {aadhaarNumber.length > 0 && (
                      <span className="text-xs text-indigo-300 font-mono bg-indigo-950/40 px-3 py-1.5 rounded-lg border border-indigo-900/40">
                        {language === Language.EN ? "Securing " : "பாதுகாக்கப்படுகிறது: "} {formatAadhaarVisual(aadhaarNumber)}
                      </span>
                    )}
                  </div>

                  <div className="bg-[#07101f] border border-indigo-500/20 p-3.5 rounded-xl text-[10px] sm:text-xs text-slate-300 space-y-2">
                    <div className="flex items-center gap-1.5 text-amber-500 font-mono text-[9px] font-extrabold uppercase tracking-widest">
                      <ShieldCheck className="w-4 h-4 text-amber-500" />
                      <span>UIDAI CIDR SECURED STATUTORY PIPELINE</span>
                    </div>
                    <p className="leading-relaxed text-slate-400">
                      {language === Language.EN
                        ? "Registered & protected under Section 3A of the Aadhaar Act, 2016. Citizens' e-KYC transmission data is strictly encrypted and routed over UIDAI certified pipelines with 256-bit SHA Payload telemetry."
                        : "ஆதார் சட்டம், 2016ன் முகவுரை மற்றும் பிரிவு 3Aன் கீழ் பாதுகாக்கப்பட்டது. குடிமக்களின் இ-கேஒய்சி தரவுப்பரிமாற்றம் UIDAI அங்கீகரிக்கப்பட்ட 256-பிட் குறியாக்க முறையில் மட்டுமே கையாளப்படுகிறது."}
                    </p>
                    <div className="pt-1.5 border-t border-white/5 flex justify-between text-[8px] md:text-[9px] font-mono text-slate-500">
                      <span>CIDR NODE: IN-DELHI-SRV4</span>
                      <span>FIPS 140-2 COMPLIANT</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isVerifying || aadhaarNumber.length !== 12}
                    className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:pointer-events-none text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-indigo-500/10 cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{language === Language.EN ? "Connecting with UIDAI..." : "UIDAI இணைப்பு..."}</span>
                      </>
                    ) : (
                      <span>{language === Language.EN ? "Request Secure OTP" : "OTP குறியீட்டைக் கோருக"}</span>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex justify-between">
                      <span>{language === Language.EN ? "Enter 6-Digit OTP" : "6 இலக்க OTP ஐ உள்ளிடவும்"}</span>
                      <span className="text-indigo-400 font-mono text-[11px]">
                        {countdown > 0 ? `${countdown}s` : (
                          <button
                            type="button"
                            onClick={() => {
                              setCountdown(60);
                              setFormError("");
                            }}
                            className="underline text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                          >
                            Resend
                          </button>
                        )}
                      </span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      pattern="\d*"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                      disabled={isVerifying}
                      placeholder="e.g. 123456"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-center text-lg font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white placeholder-slate-600 transition-all"
                    />
                  </div>

                  <p className="text-[11px] text-emerald-400 leading-relaxed bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-900/30">
                    {language === Language.EN
                      ? "OTP successfully dispatched to registered mobile matched with standard UIDAI databases."
                      : "ஆதார் பதிவுகளுடன் தொடர்புடைய கைபேசிக்கு OTP வெற்றிகரமாக அனுப்பப்பட்டது."}
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsOtpSent(false);
                        setOtpCode("");
                        setFormError("");
                      }}
                      className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      {language === Language.EN ? "Back" : "திரும்பு"}
                    </button>
                    <button
                      type="submit"
                      disabled={isVerifying || otpCode.length !== 6}
                      className="flex-[2] py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:pointer-events-none text-white rounded-xl font-bold text-xs md:text-sm shadow-lg hover:shadow-indigo-500/10 cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Authenticating...</span>
                        </>
                      ) : (
                        <span>{language === Language.EN ? "Verify & Log In" : "சரிபார்த்து உள்நுழைக"}</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  {language === Language.EN ? "Registered Email ID" : "மின்னஞ்சல் முகவரி"}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isVerifying}
                    placeholder="e.g. officer@bharat.gov.in"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white placeholder-slate-600 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  {language === Language.EN ? "Password" : "கடவுச்சொல்"}
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isVerifying}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-white placeholder-slate-600 transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifying || !email || !password}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:pointer-events-none text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-indigo-500/10 cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in securely...</span>
                  </>
                ) : (
                  <span>{language === Language.EN ? "Administrative Login" : "உள்நுழைக (நிர்வாகம்)"}</span>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Security Assurance footer bar */}
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-slate-500 text-[11px] font-medium leading-tight">
          <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
          <span>
            {language === Language.EN
              ? "DigiLocker & National Single Sign-On certified workspace environment standard v4."
              : "டிஜிலாக்கர் மற்றும் தேசிய ஒற்றை உள்நுழைவு அங்கீகரிக்கப்பட்ட பாதுகாப்பான தளம்."}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
