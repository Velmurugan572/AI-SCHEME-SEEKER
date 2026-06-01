import { Language, Scheme } from "../types";
import { ArrowRight, CheckCircle, Smartphone, Calculator, Building, ShieldCheck, Cpu, Zap, Sparkles } from "lucide-react";
import { SCHEMES } from "../data";
import { motion } from "motion/react";

interface HomeViewProps {
  language: Language;
  onCheckEligibility: () => void;
  onViewAllSchemes: () => void;
  onSelectSchemeItem: (scheme: Scheme) => void;
}

export default function HomeView({
  language,
  onCheckEligibility,
  onViewAllSchemes,
  onSelectSchemeItem,
}: HomeViewProps) {
  // Extract custom subsets for trending schemes
  const pmjay = SCHEMES.find((s) => s.id === "ayushman-bharat");
  const pmkisan = SCHEMES.find((s) => s.id === "pm-kisan");
  const nsp = SCHEMES.find((s) => s.id === "nsp-scholarship");
  const mudra = SCHEMES.find((s) => s.id === "mudra-loan");

  return (
    <div className="font-sans text-slate-100 bg-transparent min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center py-12 md:py-20 overflow-hidden bg-transparent">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 opacity-40 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-[-10%] left-[-15%] w-[400px] h-[400px] bg-cyan-600/10 opacity-30 blur-[120px] rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 md:px-16 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 md:space-y-8 text-left">


              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight font-display">
                {language === Language.EN ? (
                  <>
                    Access Your Entitled <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Government Benefits</span> <br />
                    With Ease.
                  </>
                ) : (
                  <>
                    உங்களுக்கு உரித்தான <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">அரசு சலுகைகளை</span> <br />
                    எளிதாகப் பெறுங்கள்.
                  </>
                )}
              </h1>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
                {language === Language.EN
                  ? "GovBenefits India simplifies the complex landscape of public schemes. Discover, check eligibility, and apply for state and central government services in one unified platform."
                  : "கோவ்பெனிஃபிட்ஸ் இந்தியா அரசு திட்டங்களின் சிக்கலான நிலப்பரப்பை எளிதாக்குகிறது. ஒரே தளத்தில் மாநில மற்றும் மத்திய அரசு சேவைகளைக் கண்டறிந்து, தகுதி சரிபார்த்து, விண்ணப்பிக்கவும்."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onCheckEligibility}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold text-base shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>{language === Language.EN ? "Check Eligibility" : "தகுதியைச் சரிபார்க்க"}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onViewAllSchemes}
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-full font-bold text-base hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center"
                >
                  {language === Language.EN ? "View All Schemes" : "அனைத்து திட்டங்கள்"}
                </button>
              </div>

              {/* Citizen Profiles Overlapping Avatars */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                <div className="flex -space-x-3.5">
                  <img
                    className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover"
                    alt="Citizen 1"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz_sttuZMZr9ljZtLHZNg_MiC4QCcKXo8VueOXdFPqXIDkiBF-0YDoMgL955FN2kjR9DNX3Iye6lTTPKyNxgB4-LsBaKJNrpc0cDYpmSqHlN7AU4Ml2RynvwKmVn0dUozAU9592T4H7YZ7gfUDBm9zYYZM5kZrWRVYK6vU1xaFSfAQrviVu4Zi0rKA_pD_-se32G-7UqLAQbLqNn77I8phUls7wsVFJH9KzKIcG6T4pWWhBcr4ju94aldQu_Ox1kRjIqBsKg7iyaym"
                  />
                  <img
                    className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover"
                    alt="Citizen 2"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAncM4Xepz97EufEGlrJLeZZFFTILo2d7j-rCN4uUbfP7m7ngtRgQTicxkS4MTjUn_dQce82-dOoBzOUlTYPjywa0GNLaB2O14AZWQCL1-gclZFKi66UpMunWWXjlFK7ylMFgVAJ-R4BI7WC1dzdrpRTJ0FbWMJEl_Yo0-ttxHyZbmclyoFj0giiyJq4yuwbtB9IMKFNJVVjzrLvnglG6yqX7Cp-9resdOGWJfr0JxiFpNLlLjkKbwsG59NXBR4SQHhGmdxN3kRP-XH"
                  />
                  <img
                    className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover"
                    alt="Citizen 3"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn7bQNT2ATfsXn7q_OlfIVJ1qI-Nv4-OHfZc-o-KGnJP7r4qid-r2DXxqfNEUpW_fIOTf5NACw7akdZZGucCIt39HcDJsHEFUabCbXH2wOcHMy0EpnF5dIJvp6IEVlYYBIneu2oCmaV2qwRjsCeDIeNR9x5gPcxXsQWnAuHWtYX-wk5W3iiyDhp9sLgnQ1-uMDdb6YkMDjFppOTnAFya_YrU86Jz9cKX46jn6EQNtXj15_6GyNf6BzRP_WmDTQNzuOdCQbe7xlIskP"
                  />
                </div>
                <p className="text-sm font-medium text-slate-400">
                  {language === Language.EN ? (
                    <>
                      Joined by <span className="font-bold text-indigo-400">2.4M+</span> citizens this month
                    </>
                  ) : (
                    <>
                      இந்த மாதத்தில் <span className="font-bold text-indigo-400">24 லட்சத்திற்கும்</span> அதிகமான குடிமக்கள் இணைந்துள்ளனர்.
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Hero Image Block */}
            <div className="relative hidden lg:block justify-self-center w-full max-w-md">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10 rotate-2 hover:rotate-0 transition-all duration-500">
                <img
                  className="w-full h-auto object-cover aspect-[4/3] opacity-90"
                  alt="Indian happy family using tablet"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAImvMQi57_BVXpI4NnAUxoWYFcXb0zcaBrVSfATNxsFEaQ9nKpGwoEZDQ5MKq8QTDBAKAr6cA5Ceqc9Jj0i97YIhjPeF1lJn6eqRfwpooI2XUgK2EZ2vJLsOCtEHj-A2ClOIo-kO3hqmEL8-eQ_0BLABXYfoGKlfWx5FGtOTAqj7YbnBZxWIWmFKz97Jt198JIzmwNntSEcqxSUKlILzVht9irRyfitNZh6A52uMkGD7Z6Qa4iyKmHo3meO0X_YabsqImYB6PHNrpg"
                />
              </div>

              {/* Floating direct benefit stats banner */}
              <div className="absolute -bottom-6 -left-8 bg-[#090d1f]/80 backdrop-blur-xl border border-white/15 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400 border border-indigo-500/30">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Direct Benefits Distributed</p>
                  <p className="text-xl font-bold text-white font-display">₹14,500 Cr+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-[#030712]/40 backdrop-blur-md border-t border-b border-white/10">
        <div className="container mx-auto px-6 md:px-16 max-w-7xl text-center">
          <div className="max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display">
              {language === Language.EN ? "Simple Steps to Your Benefits" : "பயன்களைப் பெற எளிய வழிமுறைகள்"}
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              {language === Language.EN
                ? "We've streamlined the bureaucracy. No more long queues or confusing paperwork. Just three simple steps to secure your future."
                : "அரசு நடைமுறைகளை எளிதாக்கியுள்ளோம். இனி நீண்ட வரிசைகளோ அல்லது குழப்பமான ஆவணங்களோ இல்லை. உங்கள் தேவையைக் கண்டறிய மூன்று படிகள்."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="group p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all duration-300 text-left flex flex-col justify-between shadow-sm hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 bg-indigo-600/20 text-indigo-300 border border-indigo-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-display mb-2">1. Profile</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {language === Language.EN
                    ? "Complete your digital citizen profile once. We use secure encryption to protect your sensitive data while making future applications seamless."
                    : "உங்கள் டிஜிட்டல் சுயவிவரத்தை ஒருமுறை நிரப்பவும். உங்கள் தரவைப் பாதுகாக்க பாதுகாப்பான குறியாக்கத்தைப் பயன்படுத்துகிறோம்."}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-indigo-400 font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{language === Language.EN ? "Secure & Encrypted" : "பாதுகாப்பானது"}</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all duration-300 text-left flex flex-col justify-between shadow-sm hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 bg-purple-600/20 text-purple-300 border border-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-display mb-2">2. Match</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {language === Language.EN
                    ? "Our AI assistant scans thousands of Central and State schemes to find the exact matches based on your unique profile and eligibility criteria."
                    : "ஆயிரக்கணக்கான அரசு திட்டங்களிலிருந்து உங்கள் தகுதிக்கு ஏற்ற சரியான திட்டங்களை எங்களது செயற்கை நுண்ணறிவு உதவியாளர் கண்டறிகிறார்."}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-purple-400 font-mono">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>{language === Language.EN ? "AI-Powered Matching" : "நவீன AI பொருத்தம்"}</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all duration-300 text-left flex flex-col justify-between shadow-sm hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 bg-cyan-600/20 text-cyan-300 border border-cyan-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white font-display mb-2">3. Apply</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {language === Language.EN
                    ? "Submit applications directly through our unified portal. Track your application status in real-time and receive notifications via SMS/Email."
                    : "எங்கள் ஒருங்கிணைந்த தளம் மூலம் நேரடியாக விண்ணப்பிக்கவும். உங்கள் விண்ணப்பத்தின் நிலையை உடனுக்குடன் கண்காணிக்கலாம்."}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-cyan-400 font-mono">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>{language === Language.EN ? "Instant Submission" : "உடனடி சமர்ப்பிப்பு"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-14 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-t border-b border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 font-display">500+</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                {language === Language.EN ? "Schemes Available" : "திட்டங்கள் உள்ளன"}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 font-display">28</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                {language === Language.EN ? "States Covered" : "மாநிலங்கள் அடங்கும்"}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 font-display">24/7</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                {language === Language.EN ? "AI Support" : "செயற்கை நுண்ணறிவு உதவி"}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-fuchsia-300 font-display">100%</div>
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 font-mono">
                {language === Language.EN ? "Free Service" : "இலவச சேவை"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Trending Schemes */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="text-left space-y-1">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display">
              {language === Language.EN ? "Trending Schemes" : "பிரபலமான திட்டங்கள்"}
            </h2>
            <p className="text-slate-400 text-sm">
              {language === Language.EN
                ? "Top-rated services currently helping citizens across India."
                : "இந்திய முழுவதும் உள்ள குடிமக்களுக்கு தற்சமயம் பெருமளவில் உதவும் திட்டங்கள்."}
            </p>
          </div>
          <button
            onClick={onViewAllSchemes}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors group cursor-pointer font-mono uppercase tracking-widest"
          >
            <span>{language === Language.EN ? "Explore All Categories" : "அனைத்து பிரிவுகளையும் ஆராய்க"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6 text-left">
          {/* Bento Card 1: PMJAY (Wide, col-span-12 or 8) */}
          {pmjay && (
            <motion.div
              onClick={() => onSelectSchemeItem(pmjay)}
              whileHover={{ y: -6, scale: 1.015, borderColor: "rgba(99, 102, 241, 0.45)", boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="col-span-12 md:col-span-8 bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/10 cursor-pointer flex flex-col md:flex-row gap-6 items-center text-left futuristic-glow-card"
            >
              <div className="flex-1 space-y-3.5">
                <span className="px-3 py-1 bg-red-500/10 text-red-300 border border-red-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
                  Healthcare
                </span>
                <h4 className="text-xl font-bold text-white font-display">{language === Language.EN ? pmjay.titleEn : pmjay.titleTa}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {language === Language.EN ? pmjay.descriptionEn : pmjay.descriptionTa}
                </p>
                <div className="text-xs font-bold text-indigo-400 font-mono">
                  <span>{language === Language.EN ? "Under family cover of ₹5 Lakh" : "₹5 லட்சம் வரை காப்பீடு"}</span>
                </div>
              </div>
              <div className="w-full md:w-1/3 aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/10">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  alt="Ayushman Bharat hospital environment"
                  src={pmjay.imgUrl}
                />
              </div>
            </motion.div>
          )}

          {/* Bento Card 2: PM-Kisan (col-span-12 or 4) */}
          {pmkisan && (
            <motion.div
              onClick={() => onSelectSchemeItem(pmkisan)}
              whileHover={{ y: -6, scale: 1.015, borderColor: "rgba(99, 102, 241, 0.45)", boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="col-span-12 md:col-span-4 bg-gradient-to-br from-indigo-950/40 via-slate-905 to-slate-950 p-6 md:p-8 rounded-3xl text-slate-100 cursor-pointer text-left flex flex-col justify-between border border-white/10 futuristic-glow-card"
            >
              <div>
                <div className="w-10 h-10 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30 flex items-center justify-center mb-6">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-display mb-1.5">{language === Language.EN ? pmkisan.titleEn : pmkisan.titleTa}</h4>
                <p className="text-xs text-slate-330 leading-relaxed mb-6 line-clamp-3">
                  {language === Language.EN ? pmkisan.descriptionEn : pmkisan.descriptionTa}
                </p>
              </div>
              <span className="text-indigo-400 font-bold text-xs flex items-center gap-1 font-mono uppercase tracking-wider">
                <span>{language === Language.EN ? "Apply Now" : "விண்ணப்பிக்கவும்"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </motion.div>
          )}

          {/* Bento Card 3: NSP Scholarship (col-span-12 or 4) */}
          {nsp && (
            <motion.div
              onClick={() => onSelectSchemeItem(nsp)}
              whileHover={{ y: -6, scale: 1.015, borderColor: "rgba(99, 102, 241, 0.45)", boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="col-span-12 md:col-span-4 bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-3xl text-slate-100 cursor-pointer text-left flex flex-col justify-between border border-white/10 futuristic-glow-card"
            >
              <div>
                <div className="w-10 h-10 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full flex items-center justify-center mb-6">
                  <Building className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-display mb-1.5">{language === Language.EN ? nsp.titleEn : nsp.titleTa}</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-6 line-clamp-3">
                  {language === Language.EN ? nsp.descriptionEn : nsp.descriptionTa}
                </p>
              </div>
              <span className="text-indigo-400 font-bold text-xs flex items-center gap-1 font-mono uppercase tracking-wider">
                <span>{language === Language.EN ? "Browse Awards" : "மாணவர் உதவிகள்"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </motion.div>
          )}

          {/* Bento Card 4: PM Mudra Yojana (Wide, col-span-12 or 8) */}
          {mudra && (
            <motion.div
              onClick={() => onSelectSchemeItem(mudra)}
              whileHover={{ y: -6, scale: 1.015, borderColor: "rgba(99, 102, 241, 0.45)", boxShadow: "0 20px 40px -15px rgba(99, 102, 241, 0.3)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="col-span-12 md:col-span-8 bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/10 cursor-pointer flex flex-col md:flex-row gap-6 items-center text-left futuristic-glow-card"
            >
              <div className="flex-1 space-y-3.5">
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
                  Self Employment
                </span>
                <h4 className="text-xl font-bold text-white font-display">{language === Language.EN ? mudra.titleEn : mudra.titleTa}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {language === Language.EN ? mudra.descriptionEn : mudra.descriptionTa}
                </p>
                <div className="text-xs font-bold text-indigo-400 flex items-center gap-2 font-mono">
                  <Calculator className="w-4 h-4 text-cyan-400" />
                  <span>{language === Language.EN ? "Loan Calculator Enabled" : "கடன் கால்குலேட்டர் வசதி"}</span>
                </div>
              </div>
              <div className="w-full md:w-1/3 aspect-video rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0">
                <span className="text-7xl font-sans font-light text-indigo-505/15">₹</span>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Participating Ministries & State Departments Directories */}
      <section className="py-16 md:py-20 bg-[#060a17]/90 border-t border-b border-white/5 relative z-10 w-full">
        <div className="container mx-auto px-6 max-w-7xl text-left">
          <div className="mb-10 space-y-2">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
              {language === Language.EN ? "Federal Directory" : "அரசுத் துறைகள்"}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">
              {language === Language.EN ? "Participating Ministries & Institutions" : "இணைந்துள்ள அரசு அமைச்சகங்கள் & துறைகள்"}
            </h3>
            <p className="text-slate-400 text-sm max-w-2xl">
              {language === Language.EN 
                ? "Directly integrated central ministries and regional welfare boards verifying candidate state matches dynamically."
                : "தகுதிகளை உடனுக்குடன் சரிபார்க்க தளம் நேரடியாக மத்திய அமைச்சகங்கள் மற்றும் மாநில நல வாரியங்களுடன் இணைக்கப்பட்டுள்ளது."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                titleEn: "Ministry of Agriculture",
                titleTa: "விவசாய அமைச்சகம்",
                descEn: "Welfare & Agri Grants",
                descTa: "விவசாயிகள் உதவித் தொகை",
                icon: "🌾",
                btnEn: "12 Schemes",
                btnTa: "12 திட்டங்கள்"
              },
              {
                titleEn: "Ministry of Health & Family Welfare",
                titleTa: "சுகாதாரத் துறை அமைச்சகம்",
                descEn: "Ayushman & Medical Aid",
                descTa: "மருத்துவக் காப்பீடு",
                icon: "🏥",
                btnEn: "8 Schemes",
                btnTa: "8 திட்டங்கள்"
              },
              {
                titleEn: "Department of Higher Education",
                titleTa: "உயர்கல்வித் துறை",
                descEn: "Scholarships & Awards",
                descTa: "கல்வி உதவித் தொகை",
                icon: "🎓",
                btnEn: "14 Schemes",
                btnTa: "14 திட்டங்கள்"
              },
              {
                titleEn: "Ministry of Housing & Urban Affairs",
                titleTa: "வீட்டுவசதி அமைச்சகம்",
                descEn: "PM Awas Home Subsidies",
                descTa: "வீட்டு மானிய உதவி",
                icon: "🏡",
                btnEn: "6 Schemes",
                btnTa: "6 திட்டங்கள்"
              },
              {
                titleEn: "Ministry of Social Welfare & Justice",
                titleTa: "சமூக நீதி நல அமைச்சகம்",
                descEn: "Elderly Pensions & Support",
                descTa: "மாதாந்திர ஓய்வூதியம்",
                icon: "🤝",
                btnEn: "9 Schemes",
                btnTa: "9 திட்டங்கள்"
              }
            ].map((min, index) => (
              <motion.div 
                key={index} 
                onClick={onViewAllSchemes}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.02, borderColor: "rgba(99, 102, 241, 0.45)", backgroundColor: "rgba(15, 23, 42, 0.9)" }}
                className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <span className="text-3xl block mb-4 group-hover:scale-110 transition-transform duration-300">{min.icon}</span>
                  <h4 className="text-sm font-bold text-white leading-snug group-hover:text-indigo-300 font-display transition-colors">
                    {language === Language.EN ? min.titleEn : min.titleTa}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    {language === Language.EN ? min.descEn : min.descTa}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">{language === Language.EN ? min.btnEn : min.btnTa}</span>
                  <ArrowRight className="w-3 h-3 text-slate-500 group-hover:translate-x-1 group-hover:text-indigo-400 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Citizen notice Board & official Gazette Downloads */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 relative z-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="px-3 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono">
              {language === Language.EN ? "Official Records" : "அரசாணைகள்"}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display leading-tight">
              {language === Language.EN ? "Citizen Notice Board & Gazette Archives" : "அறிவிப்புப் பலகை & கொள்கை ஆவணங்கள்"}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {language === Language.EN
                ? "Download authorized system circulars, direct policy manifestos, and state financial parameters."
                : "அங்கீகரிக்கப்பட்ட கொள்கை அரசாணைகள், மாநில வழிகாட்டுதல்கள் மற்றும் நிதி ஒதுக்கீடு விவரங்களை பதிவிறக்கம் செய்து கொள்ளலாம்."}
            </p>
            <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 text-xs text-slate-300 flex items-start gap-2 max-w-sm">
              <span className="text-lg">📢</span>
              <p>
                {language === Language.EN
                  ? "All publications are digitally signed under IT Act 2000 by Director of e-Governance."
                  : "அனைத்து ஆவணங்களும் தகவல் தொழில்நுட்ப சட்டம் 2000-ன் கீழ் டிஜிட்டல் கையொப்பமிடப்பட்டவை ஆகும்."}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5 p-6 md:p-8 space-y-4">
            {[
              {
                id: "G.O.Ms.No-112",
                titleEn: "Welfare Grants Revision under DBT Sandbox Protocols",
                titleTa: "நேரடி மானியக் கொள்கை திருத்தம் மற்றும் பாதுகாப்பு விதிகள்",
                date: "28 May 2026",
                size: "1.4 MB",
                deptEn: "Ministry of Finance",
                deptTa: "நிதி அமைச்சகம்"
              },
              {
                id: "Circular-2026/04A",
                titleEn: "Enhanced Agricultural Credit Limits and PM-Kisan Integration Rules",
                titleTa: "பிரதமர் கிசான் தவணை அதிகரிப்பு மற்றும் வங்கிக் கணக்கு விபரங்கள்",
                date: "24 May 2026",
                size: "940 KB",
                deptEn: "Agriculture & Farmers Welfare",
                deptTa: "விவசாயிகள் நலத் துறை"
              },
              {
                id: "Policy-Doc-W80",
                titleEn: "Standard operating guidelines for biometric facial match in TNeGA",
                titleTa: "முக அங்கீகாரம் மற்றும் ஆவணச் சரிபார்ப்புக்கான வழிகாட்டுதல்கள்",
                date: "14 May 2026",
                size: "2.1 MB",
                deptEn: "Department of IT & Digital Services",
                deptTa: "தகவல் தொழில்நுட்பத் துறை"
              }
            ].map((doc, idx) => (
              <div 
                key={idx}
                onClick={() => {
                  const el = document.getElementById(`dl-toast-${idx}`);
                  if (el) {
                    el.classList.remove("opacity-0", "translate-y-2");
                    setTimeout(() => {
                      el.classList.add("opacity-0", "translate-y-2");
                    }, 2500);
                  }
                }}
                className="p-4 bg-white/[0.02] border border-white/5 hover:border-indigo-500/20 hover:bg-white/[0.05] rounded-xl transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[9px] bg-indigo-500/10 text-indigo-300 px-1.5 py-0.5 rounded font-extrabold uppercase">
                      {doc.id}
                    </span>
                    <span className="text-[10px] text-slate-500">{doc.date}</span>
                  </div>
                  <h4 className="text-white font-bold text-xs md:text-sm mt-1">
                    {language === Language.EN ? doc.titleEn : doc.titleTa}
                  </h4>
                  <span className="block text-[10px] text-slate-400">
                    {language === Language.EN ? doc.deptEn : doc.deptTa}
                  </span>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 shrink-0">
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-indigo-400 group-hover:text-indigo-300">
                    📥 {doc.size}
                  </span>
                  <span className="text-[9px] text-teal-400 mt-0.5 font-bold hidden sm:inline select-none">
                    [PDF SECURED]
                  </span>
                  {/* Digital download success notifier */}
                  <div id={`dl-toast-${idx}`} className="fixed md:absolute bottom-4 right-4 bg-teal-900 border border-teal-500 text-teal-100 font-bold px-3 py-1.5 rounded-lg text-[10px] font-mono transition-all duration-300 opacity-0 translate-y-2 pointer-events-none shadow-xl z-50">
                    {language === Language.EN ? "✓ Circular downloaded successfully" : "✓ அரசாணை பதிவிறக்கம் செய்யப்பட்டது"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Government Partner Agency Seals Ribbon */}
      <section className="py-8 bg-slate-950/80 border-t border-b border-white/5 flex items-center justify-center relative z-10 w-full overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 hover:opacity-90 transition-opacity duration-300 select-none">
          <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-extrabold uppercase tracking-widest border-r border-white/10 pr-6">
            <span>Official Gateways</span>
          </div>
          {[
            { name: "Digital India", sub: "Power to Empower" },
            { name: "MyGov", sub: "Meri Sarkar" },
            { name: "DBT Bharat", sub: "Direct Benefits" },
            { name: "TNeGA", sub: "Tamil Nadu e-Gov" },
            { name: "NIC", sub: "National Informatics" }
          ].map((part, idx) => (
            <div key={idx} className="flex flex-col items-start leading-none pointer-events-none">
              <span className="text-white font-display text-sm font-semibold tracking-wider">{part.name}</span>
              <span className="text-[8px] text-slate-500 md:text-[9px] font-mono mt-0.5 uppercase font-bold tracking-widest">{part.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section and Invite to Get Started */}
      <section className="py-12 md:py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-gradient-to-br from-slate-950 via-indigo-950/40 to-slate-950 rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden border border-white/15">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#fe9832]/25 opacity-15 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <div className="relative z-10 space-y-6 md:space-y-8 max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-105 to-indigo-300 leading-tight font-display">
                {language === Language.EN ? "Ready to claim your benefits?" : "அரசு சலுகைகளை பெற நீங்கள் தயாரா?"}
              </h2>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
                {language === Language.EN
                  ? "Join millions of Indians in the digital revolution. Start your application today and get what you're entitled to."
                  : "டிஜிட்டல் புரட்சியில் இணையும் லட்சக்கணக்கான இந்தியர்களுடன் நீங்களும் இணையுங்கள். இன்று தகுதியைச் சோதித்து பலன்களைப் பெறுங்கள்."}
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={onCheckEligibility}
                  className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-105 rounded-full font-bold text-lg shadow-xl cursor-pointer transition-all"
                >
                  {language === Language.EN ? "Get Started Now" : "இப்போதே தொடங்குங்கள்"}
                </button>
                <button
                  onClick={onViewAllSchemes}
                  className="px-10 py-5 bg-transparent text-slate-200 border border-white/10 hover:bg-white/8 rounded-full font-semibold text-lg transition-all cursor-pointer"
                >
                  {language === Language.EN ? "How it Works" : "இது எப்படி செயல்படுகிறது"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
