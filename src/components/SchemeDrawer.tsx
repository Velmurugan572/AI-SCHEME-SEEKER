import React, { useState } from "react";
import { Language, Scheme } from "../types";
import { X, ExternalLink, Calculator, Landmark, ShieldAlert, BadgeCheck, DollarSign, Calendar } from "lucide-react";

interface SchemeDrawerProps {
  language: Language;
  scheme: Scheme | null;
  onClose: () => void;
  onApplyInitiated?: (scheme: Scheme) => void;
  isOffline?: boolean;
  cachedSchemeIds?: string[];
}

export default function SchemeDrawer({
  language,
  scheme,
  onClose,
  onApplyInitiated,
  isOffline = false,
  cachedSchemeIds = [],
}: SchemeDrawerProps) {
  if (!scheme) return null;

  // Mudra Loan EMI state calculator variables
  const [loanAmount, setLoanAmount] = useState(200000); // 2 Lakh default
  const [tenureYears, setTenureYears] = useState(3); // 3 Years default
  const interestRate = 8.5; // 8.5% p.a. standard Mudra rate

  const calculateEMI = () => {
    const P = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;
    const EMI = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(EMI);
  };

  const emiVal = calculateEMI();

  return (
    <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center font-sans">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose}></div>

      {/* Sheet Container */}
      <div className="relative bg-slate-900/95 border border-white/10 backdrop-blur-2xl w-full sm:max-w-2xl max-h-[85vh] sm:max-h-[90vh] rounded-t-[2rem] sm:rounded-2xl overflow-y-auto block p-6 shadow-2xl shadow-slate-950/50 animate-slide-up text-left text-slate-100">
        {/* Header bar style */}
        <div className="flex justify-between items-start pb-4 border-b border-white/10 mb-6 font-display">
          <div className="space-y-1 text-left">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[9px] font-extrabold uppercase tracking-widest rounded-full font-mono">
                {scheme.category}
              </span>
              {cachedSchemeIds.includes(scheme.id) && (
                <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-extrabold uppercase tracking-widest rounded-full font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Offline Cached</span>
                </span>
              )}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mt-1.5 leading-snug">
              {language === Language.EN ? scheme.titleEn : scheme.titleTa}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details Copy */}
        <div className="space-y-6">
          {/* Main Hero particulars */}
          <div className="bg-indigo-500/10 rounded-2xl p-5 border border-indigo-500/20 text-left">
            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider font-mono mb-1">
              {language === Language.EN ? "Direct Subsidies or Benefits" : "நேரடி திட்ட பலன்"}
            </p>
            <p className="text-xl md:text-2xl font-extrabold text-indigo-400">
              {language === Language.EN ? scheme.benefitEn : scheme.benefitTa}
            </p>
          </div>

          <div className="text-left">
            <h4 className="font-bold text-white mb-2 text-sm md:text-base font-display">
              {language === Language.EN ? "Scheme Overview" : "திட்டத்தின் சுருக்கம்"}
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {language === Language.EN ? scheme.descriptionEn : scheme.descriptionTa}
            </p>
          </div>

          {/* Interactive Calculator widget for Mudra Loan */}
          {scheme.id === "mudra-loan" && (
            <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-4 text-left">
              <div className="flex items-center gap-2 text-white">
                <Calculator className="w-5 h-5 text-indigo-400" />
                <h5 className="font-extrabold text-sm uppercase tracking-wider font-mono">
                  {language === Language.EN ? "PM Mudra Loan Calculator" : "முத்ரா கடன் கால்குலேட்டர்"}
                </h5>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                {/* Loan Amount Range */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>{language === Language.EN ? "Loan Amount" : "கடன் தொகை"}</span>
                    <span className="font-extrabold text-indigo-400">₹{loanAmount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="50000"
                    max="1000000"
                    step="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-ew-resize"
                  />
                </div>

                {/* Tenure Years Range */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>{language === Language.EN ? "Tenure (Years)" : "கடன் காலம் (ஆண்டுகள்)"}</span>
                    <span className="font-extrabold text-indigo-400">{tenureYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    step="1"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-ew-resize"
                  />
                </div>

                {/* EMI Output summary view */}
                <div className="pt-3 border-t border-white/5 flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-white/10">
                  <div className="text-left">
                    <span className="text-[9px] text-slate-400 block font-semibold uppercase font-mono leading-none">Interest Rate</span>
                    <span className="text-xs font-bold text-slate-200 mt-1 block">{interestRate}% p.a.</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 block font-semibold uppercase font-mono leading-none">Estimated Monthly EMI</span>
                    <span className="text-base font-extrabold text-indigo-400 mt-1 block">₹{emiVal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Guidelines Checklist */}
          <div className="text-left">
            <h4 className="font-bold text-white mb-2 text-sm md:text-base font-display">
              {language === Language.EN ? "Criteria Checklists & Docs" : "தேவையான ஆவணங்களின் பட்டியல்"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Aadhaar Card (ஆதார் கார்டு)</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Residence Certificate (விலாசம்)</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Income Certificate (வருமானச் சான்று)</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Active Savings Bank Account</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-white/15 hover:bg-white/5 text-slate-300 text-sm font-semibold rounded-xl transition-all cursor-pointer text-center"
          >
            {language === Language.EN ? "Cancel" : "ரத்து செய்ய"}
          </button>

          {isOffline ? (
            <div className="flex-[2] py-3 bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-bold rounded-xl inline-flex items-center justify-center gap-2 text-center select-none px-4">
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{language === Language.EN ? "Network Connection Required to Apply" : "விண்ணப்பிக்க இணைய இணைப்புத் தேவை"}</span>
            </div>
          ) : scheme.applyUrl ? (
            <a
              href={scheme.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (onApplyInitiated) onApplyInitiated(scheme);
              }}
              className="flex-[2] py-3 bg-indigo-600 text-white hover:bg-indigo-500 text-sm font-bold rounded-xl transition-all inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/20 cursor-pointer text-center"
            >
              <span>{language === Language.EN ? "Apply via Official Portal" : "அதிகாரப்பூர்வ தளம் வழி விண்ணப்பிக்க"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button
              onClick={() => {
                if (onApplyInitiated) onApplyInitiated(scheme);
                alert("This portal is currently synced with state database. Redirecting request to Bharat gateway shortly!");
                onClose();
              }}
              className="flex-[2] py-3 bg-indigo-600 text-white hover:bg-indigo-500 text-sm font-bold rounded-xl transition-all inline-flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/20 cursor-pointer"
            >
              <span>{language === Language.EN ? "Initiate Direct Apply" : "விண்ணப்பத்தைத் தொடங்குக"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
