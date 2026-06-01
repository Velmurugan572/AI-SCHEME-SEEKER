import React, { useState } from "react";
import { Language, UserProfile } from "../types";
import { ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, Info, Loader2 } from "lucide-react";
import { STATES } from "../data";

interface AssessmentViewProps {
  language: Language;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onComplete: () => void;
}

export default function AssessmentView({
  language,
  profile,
  setProfile,
  onComplete
}: AssessmentViewProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Steps definitions
  const titlesEn = ["Personal Information", "Socio-Economic Profile", "Final Specific Details"];
  const titlesTa = ["தனிப்பட்ட விவரங்கள்", "சமூக-பொருளாதார சுயவிவரம்", "குறிப்பிட்ட இறுதி விவரங்கள்"];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setProfile((prev) => ({ ...prev, [name]: checked }));
    } else {
      setProfile((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      // Final submission trigger
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        onComplete();
      }, 1500); // 1.5s simulated eligibility calculus
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  const progressPercentage = Math.round((step / 3) * 100);

  return (
    <div className="font-sans text-slate-100 bg-transparent min-h-screen py-8 max-w-3xl mx-auto px-6">
      {isSubmitting ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-xl space-y-6 text-center">
          <Loader2 className="w-12 h-12 text-indigo-400 animate-spin" />
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white font-display">
              {language === Language.EN ? "Analyzing Eligible Schemes" : "தகுதியான திட்டங்களை ஆராய்கிறது"}
            </h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              {language === Language.EN
                ? "Connecting with Bharat Digital engine to calculate direct subsidies, pensions, and free healthcare insurances based on your inputs..."
                : "முறையான மானியங்கள், ஓய்வூதியங்கள் மற்றும் இலவச காப்பீட்டு சலுகைகளைத் துல்லியமாக கணக்கிடுகிறது..."}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-white/10 shadow-2xl text-left">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-3">
              <div>
                <span className="text-slate-400 font-semibold font-mono tracking-wider text-xs uppercase">
                  {language === Language.EN ? `Question ${step} of 3` : `கேள்வி ${step} இல் 3`}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-white font-display mt-1">
                  {language === Language.EN ? titlesEn[step - 1] : titlesTa[step - 1]}
                </h2>
              </div>
              <span className="font-bold text-indigo-400 font-mono text-sm md:text-base">
                {progressPercentage}%
              </span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          <form onSubmit={handleNext} className="space-y-6 min-h-[300px]">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                {/* Full name input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs md:text-sm font-semibold text-slate-300">
                    {language === Language.EN ? "Full Name" : "முழு பெயர்"} (பெயர்)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={profile.name}
                    onChange={handleInputChange}
                    placeholder={language === Language.EN ? "As per Aadhaar" : "ஆதாரில் உள்ளபடி"}
                    required
                    className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                  />
                </div>

                {/* Age & Gender Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="age" className="text-xs md:text-sm font-semibold text-slate-300">
                      {language === Language.EN ? "Age" : "வயது"} (வயது)
                    </label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      value={profile.age}
                      onChange={handleInputChange}
                      placeholder="e.g. 25"
                      min="1"
                      max="120"
                      required
                      className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="gender" className="text-xs md:text-sm font-semibold text-slate-300">
                      {language === Language.EN ? "Gender" : "பாலினம்"} (பாலினம்)
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={profile.gender}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                    >
                      <option value="" disabled className="bg-slate-900">Select</option>
                      <option value="male" className="bg-slate-900">{language === Language.EN ? "Male" : "ஆண்"}</option>
                      <option value="female" className="bg-slate-900">{language === Language.EN ? "Female" : "பெண்"}</option>
                      <option value="other" className="bg-slate-900">{language === Language.EN ? "Other" : "மற்றவை"}</option>
                    </select>
                  </div>
                </div>

                {/* State of Residence */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="state" className="text-xs md:text-sm font-semibold text-slate-300">
                    {language === Language.EN ? "State of Residence" : "வசிக்கும் மாநிலம்"} (மாநிலம்)
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={profile.state}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                  >
                    <option value="" disabled className="bg-slate-900">Choose your state</option>
                    {STATES.map((s) => (
                      <option key={s.value} value={s.value} className="bg-slate-900">
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                {/* Education Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="education" className="text-xs md:text-sm font-semibold text-slate-300">
                    {language === Language.EN ? "Highest Education" : "உயர்கல்வித் தகுதி"} (கல்வி)
                  </label>
                  <select
                    id="education"
                    name="education"
                    value={profile.education}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                  >
                    <option value="" disabled className="bg-slate-900">Select Qualification</option>
                    <option value="primary" className="bg-slate-900">{language === Language.EN ? "Primary School" : "தொடக்கக் கல்வி"}</option>
                    <option value="secondary" className="bg-slate-900">{language === Language.EN ? "Secondary (10th)" : "பத்தாம் வகுப்பு"}</option>
                    <option value="higher-secondary" className="bg-slate-900">{language === Language.EN ? "Higher Secondary (12th)" : "பன்னிரண்டாம் வகுப்பு"}</option>
                    <option value="graduate" className="bg-slate-900">{language === Language.EN ? "Graduate / Degree" : "பட்டப்படிப்பு"}</option>
                    <option value="post-graduate" className="bg-slate-900">{language === Language.EN ? "Post Graduate" : "முதுகலை படிப்பு"}</option>
                  </select>
                </div>

                {/* Occupation Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="occupation" className="text-xs md:text-sm font-semibold text-slate-300">
                    {language === Language.EN ? "Current Occupation (Type 'Farmer' for core scheme test)" : "தற்போதைய தொழில் (பரிசோதனைக்கு 'Farmer' என எழுதவும்)"} (தொழில்)
                  </label>
                  <input
                    type="text"
                    id="occupation"
                    name="occupation"
                    value={profile.occupation}
                    onChange={handleInputChange}
                    placeholder="e.g. Farmer, Student, Teacher"
                    required
                    className="w-full px-4 py-3 border border-white/10 rounded-lg text-sm bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                  />
                </div>

                {/* Income with Rupee symbol and hint */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="income" className="text-xs md:text-sm font-semibold text-slate-300">
                    {language === Language.EN ? "Annual Family Income" : "குடும்ப ஆண்டு வருமானம்"} (ஆண்டு வருமானம்)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                    <input
                      type="number"
                      id="income"
                      name="income"
                      value={profile.income}
                      onChange={handleInputChange}
                      placeholder="e.g. 150000"
                      required
                      className="w-full pl-8 pr-4 py-3 border border-white/10 rounded-lg text-sm bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                    />
                  </div>
                  <p className="text-xs text-slate-400 text-left">
                    {language === Language.EN
                      ? "Used to evaluate BPL (Below Poverty Line) or EWS (Economically Weaker Section) eligibility automatically."
                      : "மத்திய மற்றும் மாநில வறுமை கோட்டிற்குட்பட்ட அல்லது நலிவடைந்த மக்களுக்குரிய சலுகைகளைத் தீர்மானிக்க உதவுகிறது."}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                {/* Category Radio buttons */}
                <div>
                  <label className="text-xs md:text-sm font-semibold text-slate-300 block mb-3 text-left">
                    {language === Language.EN ? "Category" : "வகைப்பாடு"} (வகைப்பாடு)
                  </label>
                  <div className="grid grid-cols-2 gap-3 text-left">
                    {["general", "obc", "sc", "st"].map((cat) => (
                      <label
                        key={cat}
                        className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-white/10 transition-colors ${
                          profile.category === cat
                            ? "border-indigo-500 bg-indigo-600/20 text-white font-semibold"
                            : "border-white/10 bg-white/5 text-slate-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={cat}
                          checked={profile.category === cat}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-indigo-600 border-white/10 focus:ring-indigo-500"
                        />
                        <span className="capitalize">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Disability toggle slider */}
                <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-base font-display">
                        {language === Language.EN ? "Disability Status" : "மாற்றுத்திறனாளி தகுதி"}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {language === Language.EN ? "Do you have a PwD certificate?" : "தாங்கள் மாற்றுத்திறனாளி சான்றிதழ் பெற்றுள்ளீர்களா?"}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="disability"
                        checked={profile.disability}
                        onChange={handleInputChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-slate-800 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-800 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                </div>

                {/* Encryption disclaimer */}
                <div className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 flex gap-3 text-left">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {language === Language.EN
                      ? "Your citizen data is fully secured with 256-bit encryption and only processed for matching eligible public benefits as per Bharat Data Protection Policy."
                      : "பாரத தரவு தனியுரிமை சட்டத்தின் அடிப்படையில் 256-பிட் பாதுகாப்பின் கீழ் உங்களது தரவுகள் பாதுகாக்கப்படும்."}
                  </p>
                </div>
              </div>
            )}

            {/* Stepper Control Area */}
            <div className="pt-6 border-t border-white/5 flex gap-4">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={`flex-1 py-3 px-6 rounded-xl border border-white/15 h-12 font-bold text-slate-300 text-sm md:text-base active:scale-95 transition-all text-center cursor-pointer hover:bg-white/5 ${
                  step === 1 ? "opacity-30 pointer-events-none" : ""
                }`}
              >
                {language === Language.EN ? "Back" : "பின்செல்"}
              </button>

              <button
                type="submit"
                className="flex-[2] py-3 px-6 rounded-xl bg-indigo-600 text-white font-bold h-12 text-sm md:text-base hover:bg-indigo-500 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-indigo-500/20"
              >
                <span>
                  {step === 3
                    ? language === Language.EN
                      ? "Check Eligibility"
                      : "தகுதியைச் சரிபார்"
                    : language === Language.EN
                    ? "Continue"
                    : "தொடரவும்"}
                </span>
                <ArrowRight className="w-4 h-4 md:w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
