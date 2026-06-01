import React, { useState, useRef, useEffect } from "react";
import { Language, Message, UserProfile, Scheme } from "../types";
import { Send, Sparkles, Paperclip, Loader2, ArrowRight, BookOpen, GraduationCap, Coins, Mic, MicOff, Volume2, VolumeX, Info } from "lucide-react";
import { SCHEMES } from "../data";

interface AssistantViewProps {
  language: Language;
  profile: UserProfile;
  onSelectSchemeItem: (scheme: Scheme) => void;
  theme: "dark" | "light";
}

export default function AssistantView({
  language,
  profile,
  onSelectSchemeItem,
  theme,
}: AssistantViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      sender: "assistant",
      textEn: "Namaste! I am your AI Assistant for Government Benefits. How can I help you discover relevant schemes today?",
      textTa: "வணக்கம்! அரசு சலுகைகளுக்கான உங்கள் AI உதவியாளர் நான். இன்று உங்களுக்குத் தேவையான திட்டங்களைக் கண்டறிய நான் எப்படி உதவ முடியும்?",
      timestamp: "09:00 AM",
      suggestions: ["Scholarships for B.Tech", "Farming subsidies", "Medical benefits", "Housing Loans"]
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [showVoiceTooltip, setShowVoiceTooltip] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Check if in iframe for permissions warning
  useEffect(() => {
    try {
      setIsInIframe(window.self !== window.top);
    } catch (e) {
      setIsInIframe(true);
    }
  }, []);

  // Stop synthesis on unmount to prevent lingering audio loops
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const startVoiceInput = () => {
    setVoiceError(null);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(
        language === Language.EN
          ? "Speech recognition is not supported by your current browser. Please try Google Chrome or Safari."
          : "உங்கள் உலாவியில் குரல் அங்கீகாரம் ஆதரிக்கப்படவில்லை. கூகுள் குரோம் அல்லது சபாரியை முயற்சிக்கவும்."
      );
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
      console.error("Speech typing error:", e);
      setIsListening(false);
      
      if (e.error === "not-allowed") {
        setVoiceError(
          language === Language.EN
            ? "Microphone access is blocked! Since this application is running inside an iframe, please open the 'Development App URL' or 'Shared App URL' in a new tab, then click the browser mic settings icon to allow microphone permission."
            : "மைக்ரோஃபோன் அணுகல் தடுக்கப்பட்டது! தளம் லோக்கல் ஃபிரேமில் (iframe) இருப்பதால், மைக்ரோஃபோன் அனுமதியை சரிசெய்ய புதிய தாவலில் (New Tab) திறக்கவும்."
        );
      } else if (e.error === "no-speech") {
        setVoiceError(
          language === Language.EN
            ? "No speech was detected. Please try speaking closer to your microphone."
            : "குரல் எதுவும் கேட்கவில்லை. மைக்ரோஃபோனுக்கு அருகில் பேச முயற்சிக்கவும்."
        );
      } else {
        setVoiceError(
          language === Language.EN
            ? `Voice search error: ${e.error || "unavailable"}. Try opening the app in a new tab.`
            : `குரல் தேடல் பிழை: ${e.error || "இல்லை"}. புதிய தாவலில் இயக்கிப் பார்க்கவும்.`
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      if (result) {
        setInputVal(result);
        setVoiceError(null);
      }
    };

    try {
      recognition.start();
    } catch (err: any) {
      console.error("Failed to start SpeechRecognition:", err);
      setVoiceError(
        language === Language.EN
          ? "Microphone is already active or failed to initialize. Try re-opening the speech assistant."
          : "மைக்ரோஃபோன் ஏற்கனவே பயன்பாட்டில் உள்ளது அல்லது துவங்கவில்லை."
      );
    }
  };

  const speakText = (messageId: string, text: string) => {
    if (speakingMsgId === messageId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === Language.EN ? "en-IN" : "ta-IN";
    utterance.onend = () => {
      setSpeakingMsgId(null);
    };
    utterance.onerror = () => {
      setSpeakingMsgId(null);
    };

    setSpeakingMsgId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  // Suggestions list
  const suggestionChips = [
    { labelEn: "Scholarships for B.Tech", labelTa: "பி.டெக் கல்வி உதவித்தொகை" },
    { labelEn: "Farming subsidies", labelTa: "விவசாய மானியங்கள்" },
    { labelEn: "Medical benefits", labelTa: "மருத்துவச் சலுகைகள்" },
    { labelEn: "Housing Loans", labelTa: "வீட்டு கடன்கள்" }
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const timestampStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      textEn: textToSend,
      timestamp: timestampStr
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
           message: textToSend,
           history: messages.slice(-10), // Send last 10 messages context
           profile: profile
         })
      });

      if (!response.ok) {
        throw new Error("HTTP error on server proxy");
      }

      const data = await response.json();
      const assistantMsg: Message = {
        id: Math.random().toString(),
        sender: "assistant",
        textEn: data.text || "I was unable to retrieve a response from GovBenefits cloud right now.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      // Inline matching heuristic logic on frontend to display interactive scheme recommendation blocks
      const lowerText = (data.text || "").toLowerCase();
      const matchedIds: string[] = [];
      if (lowerText.includes("kisan") || lowerText.includes("farmer") || lowerText.includes("விவசாயம்")) {
        matchedIds.push("pm-kisan");
      }
      if (lowerText.includes("ayushman") || lowerText.includes("bharat") || lowerText.includes("insurance") || lowerText.includes("சுகாதாரம்")) {
        matchedIds.push("ayushman-bharat");
      }
      if (lowerText.includes("awas") || lowerText.includes("house") || lowerText.includes("வீடு")) {
        matchedIds.push("pm-awas-yojana");
      }
      if (lowerText.includes("mudra") || lowerText.includes("loan") || lowerText.includes("கடன்")) {
        matchedIds.push("mudra-loan");
      }
      if (lowerText.includes("scholarship") || lowerText.includes("nsp") || lowerText.includes("கல்வி")) {
        matchedIds.push("nsp-scholarship");
      }

      if (matchedIds.length > 0) {
        assistantMsg.schemes = matchedIds;
      }

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: Message = {
        id: Math.random().toString(),
        sender: "assistant",
        textEn: "Namaste, the server is experiencing high volumes. Let me summarize the key scholarships or agricultural schemes directly for your quick reference limit.",
        textTa: "தரவிறக்கம் செய்யும்போது சிறிய சிக்கல் ஏற்பட்டது. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
        timestamp: timestampStr
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleChipClick = (labelEn: string) => {
    handleSendMessage(labelEn);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  return (
    <div className={`font-sans bg-transparent flex flex-col justify-between h-[calc(100vh-12rem)] md:h-[calc(100vh-8rem)] w-full max-w-4xl mx-auto px-3 sm:px-4 md:px-6 relative overflow-hidden ${
      theme === "light" ? "text-slate-900" : "text-slate-100"
    }`}>
      {/* Siri-style / Google Assistant-style micro-keyframes for voice waves */}
      <style>{`
        @keyframes raise-bar-1 { 0%, 100% { height: 4px; } 50% { height: 16px; } }
        @keyframes raise-bar-2 { 0%, 100% { height: 8px; } 50% { height: 22px; } }
        @keyframes raise-bar-3 { 0%, 100% { height: 3px; } 50% { height: 14px; } }
        @keyframes subtle-glow { 0%, 100% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.2); } 50% { box-shadow: 0 0 24px rgba(99, 102, 241, 0.4); } }
        .wave-bar-1 { animation: raise-bar-1 0.7s infinite ease-in-out; }
        .wave-bar-2 { animation: raise-bar-2 0.6s infinite ease-in-out 0.15s; }
        .wave-bar-3 { animation: raise-bar-3 0.8s infinite ease-in-out 0.3s; }
        .glowing-pulse { animation: subtle-glow 2s infinite ease-in-out; }
      `}</style>

      {/* Floating Active Voice Search Prompt / Listening Banner */}
      {isListening && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-rose-600/95 dark:bg-rose-600/95 text-white border border-rose-500/20 py-2.5 px-5 sm:px-6 rounded-full flex items-center gap-3 shadow-2xl animate-bounce leading-none whitespace-nowrap">
          <div className="flex gap-1 h-3.5 items-end shrink-0">
            <span className="w-1 bg-white rounded-full wave-bar-1" />
            <span className="w-1 bg-white rounded-full wave-bar-2" />
            <span className="w-1 bg-white rounded-full wave-bar-3" />
            <span className="w-1 bg-white rounded-full wave-bar-2" />
            <span className="w-1 bg-white rounded-full wave-bar-1" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider font-mono">
            {language === Language.EN ? "Listening live... Speak now!" : "அதிர்வுகள் கேட்கின்றன... பேசவும்!"}
          </span>
        </div>
      )}

      {/* Floating Reading Voice Aloud Banner */}
      {speakingMsgId && (
        <div className="absolute bottom-40 left-1/2 -translate-x-1/2 z-50 bg-indigo-600/95 dark:bg-indigo-650/95 text-white border border-indigo-500/20 py-2 md:py-2.5 px-4 sm:px-5 rounded-full flex items-center gap-2.5 shadow-2xl transition-all leading-none">
          <div className="flex gap-0.5 h-3 items-end shrink-0">
            <span className="w-[3px] bg-white rounded-full wave-bar-2" />
            <span className="w-[3px] bg-white rounded-full wave-bar-1" />
            <span className="w-[3px] bg-white rounded-full wave-bar-3" />
          </div>
          <span className="text-[11px] sm:text-xs font-bold font-mono">
            {language === Language.EN ? "Reading answer..." : "பதில் ஒலிக்கிறது..."}
          </span>
          <button
            onClick={() => {
              window.speechSynthesis.cancel();
              setSpeakingMsgId(null);
            }}
            className="ml-2 bg-white/20 hover:bg-white/35 text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full cursor-pointer transition-colors"
          >
            {language === Language.EN ? "Stop" : "நிறுத்து"}
          </button>
        </div>
      )}

      {/* Scrollable messages container - No-scrollbar and height optimized */}
      <div
        ref={scrollRef}
        className="flex-grow overflow-y-auto space-y-6 pr-1 md:pr-2 pt-2 pb-44"
      >
        {messages.map((m) => {
          const isAssistant = m.sender === "assistant";
          return (
            <div
              key={m.id}
              className={`flex flex-col gap-1.5 max-w-[90%] sm:max-w-[85%] ${
                isAssistant ? "items-start text-left self-start" : "items-end text-left self-end ml-auto"
              }`}
            >
              <div
                className={`p-3.5 sm:p-4 rounded-2xl shadow-lg border backdrop-blur-xl ${
                  isAssistant
                    ? theme === "light"
                      ? "bg-stone-100/90 text-slate-800 rounded-tl-none border-stone-200"
                      : "bg-white/5 text-slate-100 rounded-tl-none border-white/10"
                    : "bg-indigo-600 text-white rounded-tr-none border-indigo-500/20 shadow-indigo-600/10"
                }`}
              >
                {/* Visual content line */}
                <div className="flex items-start gap-3 sm:gap-4 justify-between">
                  <div className="text-xs sm:text-sm md:text-base leading-relaxed space-y-2 whitespace-pre-wrap text-left flex-grow min-w-0">
                    <p>{language === Language.EN ? m.textEn : m.textTa || m.textEn}</p>
                  </div>
                  {isAssistant && (
                    <button
                      type="button"
                      onClick={() => speakText(m.id, language === Language.EN ? m.textEn : m.textTa || m.textEn)}
                      className={`p-1.5 rounded-lg border shrink-0 transition-all cursor-pointer ${
                        speakingMsgId === m.id
                          ? "bg-rose-500/10 border-rose-500/20 text-rose-400 animate-pulse"
                          : theme === "light"
                          ? "bg-stone-50 border-stone-200 text-slate-500 hover:text-slate-900 hover:bg-stone-200"
                          : "bg-white/5 border-white/10 text-slate-400 hover:text-slate-100 hover:bg-white/10"
                      }`}
                      title={language === Language.EN ? "Read Voice Aloud" : "குரலாகக் கேட்கவும்"}
                    >
                      {speakingMsgId === m.id ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  )}
                </div>

                {/* Localized Tamil greeting if first intro message */}
                {m.id === "intro" && language === Language.TA && (
                  <p className="text-xs sm:text-sm italic mt-2 text-slate-500 dark:text-slate-400">{m.textTa}</p>
                )}

                {/* Embed clickable Scheme snippets directly inside chat */}
                {m.schemes && m.schemes.length > 0 && (
                  <div className={`mt-4 space-y-2 pt-3 border-t ${theme === "light" ? "border-slate-200" : "border-white/10"}`}>
                    <p className="text-[10px] uppercase font-bold tracking-wider text-indigo-500 dark:text-indigo-400 flex items-center gap-1 font-mono">
                      <Sparkles className="w-3 h-3 fill-current" />
                      <span>{language === Language.EN ? "Related Schemes Linked" : "தொடர்புடைய திட்டங்கள்"}</span>
                    </p>
                    <div className="space-y-2">
                      {m.schemes.map((sid) => {
                        const recScheme = SCHEMES.find((s) => s.id === sid);
                        if (!recScheme) return null;
                        return (
                          <div
                            key={recScheme.id}
                            onClick={() => onSelectSchemeItem(recScheme)}
                            className={`p-3 rounded-xl flex items-center justify-between cursor-pointer active:scale-98 transition-all ${
                              theme === "light"
                                ? "bg-white hover:bg-stone-50 border border-slate-200 shadow-sm"
                                : "bg-slate-900/60 hover:bg-slate-900 border border-white/5"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20 shrink-0">
                                <GraduationCap className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                              </div>
                              <div className="text-left min-w-0">
                                <h5 className={`font-bold text-xs font-display truncate ${
                                  theme === "light" ? "text-slate-950" : "text-white"
                                }`}>
                                  {language === Language.EN ? recScheme.titleEn : recScheme.titleTa}
                                </h5>
                                <p className={`text-[10px] font-medium truncate ${
                                  theme === "light" ? "text-slate-500" : "text-slate-400"
                                }`}>
                                  {language === Language.EN ? recScheme.benefitEn : recScheme.benefitTa}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Timestamp label */}
              <span className="text-[10px] text-slate-500 font-mono font-semibold px-2">
                {isAssistant
                  ? language === Language.EN
                    ? `AI Assistant • ${m.timestamp}`
                    : `செயற்கை நுண்ணறிவு • ${m.timestamp}`
                  : language === Language.EN
                  ? `You • ${m.timestamp}`
                  : `நீங்கள் • ${m.timestamp}`}
              </span>
            </div>
          );
        })}

        {/* Typing loading bubble */}
        {loading && (
          <div className="flex flex-col gap-1 items-start text-left max-w-[85%]">
            <div className={`p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3 border ${
              theme === "light" ? "bg-stone-100 border-stone-200" : "bg-white/5 border-white/10"
            }`}>
              <Loader2 className="w-4 h-4 text-indigo-500 dark:text-indigo-400 animate-spin" />
              <span className={`text-xs font-medium font-mono ${theme === "light" ? "text-slate-500" : "text-slate-400"}`}>
                {language === Language.EN ? "AI is processing response..." : "பதில் தயார் செய்யப்படுகிறது..."}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestion Chips and Send Message area sticky at bottom (responsive layout alignment) */}
      <div className={`fixed bottom-[56px] md:bottom-0 left-0 md:left-20 right-0 z-40 pb-5 pt-3 border-t backdrop-blur-xl ${
        theme === "light" 
          ? "bg-slate-50/95 border-slate-200 shadow-[0_-1px_10px_2px_rgba(0,0,0,0.02)]" 
          : "bg-[#030712]/95 md:bg-[#030712]/70 border-white/10"
      }`}>
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-3">
          {/* Voice troubleshooting alert */}
          {voiceError && (
            <div className={`p-3 rounded-xl border text-xs text-left flex justify-between items-start gap-3 shadow-lg ${
              theme === "light"
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : "bg-amber-950/40 border-amber-500/20 text-amber-300"
            }`}>
              <div className="flex gap-2">
                <span className="text-base shrink-0 leading-none">⚠️</span>
                <span className="leading-relaxed font-medium">{voiceError}</span>
              </div>
              <button
                type="button"
                onClick={() => setVoiceError(null)}
                className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/10 transition-all cursor-pointer whitespace-nowrap active:scale-95"
              >
                {language === Language.EN ? "Dismiss" : "நீக்கு"}
              </button>
            </div>
          )}

          {/* Suggestion Chips Horizontal Carousel */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 text-left">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChipClick(chip.labelEn)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-95 shadow-sm shrink-0 ${
                  theme === "light"
                    ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                    : "bg-white/5 border-white/10 text-slate-200 hover:bg-indigo-600/20 hover:border-indigo-400/30"
                }`}
              >
                {language === Language.EN ? chip.labelEn : chip.labelTa}
              </button>
            ))}
          </div>

          {/* Interactive Tooltip showing speech permission guidelines */}
          {showVoiceTooltip && (
            <div className={`p-4 rounded-2xl border text-xs text-left shadow-2xl relative animate-in fade-in slide-in-from-bottom-2 duration-200 z-50 ${
              theme === "light"
                ? "bg-white border-indigo-200 text-slate-700 shadow-indigo-100/50"
                : "bg-slate-900/95 border-indigo-500/20 text-slate-200 shadow-[#000000]/60"
            }`}>
              <div className="flex justify-between items-start mb-2 gap-3">
                <h4 className="font-bold text-indigo-400 flex items-center gap-1.5 uppercase tracking-wider text-[10px] sm:text-[11px] font-mono">
                  <span>🎙️</span>
                  <span>{language === Language.EN ? "Voice Recognition Settings" : "குரல் அங்கீகார அமைப்பு"}</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setShowVoiceTooltip(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2 text-xs leading-relaxed">
                <p>
                  {language === Language.EN
                    ? "To speak with the AI assistant, microphone permission must be granted."
                    : "AI உதவியாளரிடம் பேச, மைக்ரோஃபோன் அணுகல் அனுமதியை வழங்க வேண்டும்."}
                </p>
                {isInIframe ? (
                  <div className={`p-2.5 rounded-xl border text-[11px] leading-relaxed ${
                    theme === "light" ? "bg-indigo-50/50 border-indigo-100" : "bg-indigo-950/20 border-indigo-500/10"
                  }`}>
                    <strong className="text-indigo-400 flex items-center gap-1.5 mb-1 font-sans">
                      <span>⚠️</span>
                      <span>{language === Language.EN ? "Iframe Mode Detected:" : "Iframe பயன்முறை:"}</span>
                    </strong>
                    {language === Language.EN ? (
                      <span>
                        Since you are previewing inside a sandbox frame, browsers block mic activation requests. To enable: please click the <strong>Development App URL</strong> or <strong>Shared App URL</strong> at the top of the screen to open the app in a <strong>New Tab</strong>, then allow speech permissions when prompted!
                      </span>
                    ) : (
                      <span>
                        தற்போது இந்தத் தளம் சாண்ட்பாக்ஸ் ஃபிரேமில் (iframe) இயங்குவதால் உலாவி பாதுகாப்பு மைக் அனுமதியைத் தடுக்கலாம். இதைச் சரிசெய்ய: மேலே உள்ள <strong>Development App URL</strong> அல்லது <strong>Shared App URL</strong> ஐ அழுத்தி <strong>புதிய தாவலில் (New Tab)</strong> திறந்து மைக் அனுமதியை இயக்கவும்!
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-400">
                    {language === Language.EN 
                      ? "If microphone is not responding, click the lock/settings icon inside your browser's address bar next to the URL, switch microphone to 'Allow', and re-try." 
                      : "மைக்ரோஃபோன் இயங்கவில்லை என்றால், உலாவியின் அட்ரஸ் பாரில் உள்ள லாக் (lock) குறியீட்டை அழுத்தி மைக்ரோஃபோனை 'அனுமதி' என மாற்றி மீண்டும் முயற்சிக்கவும்."}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Chat Form Area */}
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2 sm:gap-3 w-full">
            <div className={`flex-grow relative flex items-center rounded-full shadow-lg transition-all border ${
              theme === "light"
                ? "bg-white border-slate-250 focus-within:ring-2 focus-within:ring-indigo-500/40"
                : "bg-white/5 border-white/10 focus-within:ring-2 focus-within:ring-indigo-500/50"
            }`}>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={
                  isListening
                    ? (language === Language.EN ? "Listening..." : "கேட்கிறோம்...")
                    : (language === Language.EN 
                        ? "Ask me anything about govt schemes..." 
                        : "கேள்விகளை இங்கே எழுதவும்...")
                }
                className={`w-full pl-4 sm:pl-6 pr-26 sm:pr-32 py-3 sm:py-3.5 text-sm md:text-base border-none focus:ring-0 outline-none bg-transparent transition-all ${
                  isListening 
                    ? "text-rose-500 placeholder-rose-300" 
                    : theme === "light" ? "text-slate-900 placeholder-slate-400" : "text-white placeholder-slate-400"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowVoiceTooltip(!showVoiceTooltip)}
                className={`absolute right-17 sm:right-20 p-1.5 rounded-full cursor-pointer transition-colors relative ${
                  showVoiceTooltip
                    ? "text-indigo-400 bg-indigo-500/10"
                    : "text-slate-400 hover:text-indigo-400 hover:bg-white/5"
                }`}
                title={language === Language.EN ? "Voice Permission Help" : "ஒலி அனுமதி உதவி"}
              >
                <Info className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                {isInIframe && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={startVoiceInput}
                className={`absolute right-10 sm:right-12 p-1.5 rounded-full cursor-pointer transition-colors ${
                  isListening
                    ? "text-rose-500 animate-pulse bg-rose-500/10"
                    : "text-slate-400 hover:text-indigo-400 hover:bg-white/5"
                }`}
                title={language === Language.EN ? "Voice Search Input" : "குரல் வழித் தட்டச்சு"}
              >
                {isListening ? <MicOff className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <Mic className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
              </button>
              <button
                type="button"
                className="absolute right-3 sm:right-4 text-slate-400 p-1 hover:text-indigo-400 transition-colors"
                title="Attach files (Aadhaar or certificate)"
              >
                <Paperclip className="w-4 sm:w-5 h-4 sm:h-5" />
              </button>
            </div>

            <button
              type="submit"
              disabled={!inputVal.trim() || loading}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white transition-all shadow-md shrink-0 cursor-pointer ${
                !inputVal.trim()
                  ? "bg-white/5 border border-white/10 text-slate-500 pointer-events-none"
                  : "bg-indigo-600 hover:bg-indigo-500 active:scale-90 shadow-lg shadow-indigo-600/20"
              }`}
            >
              <Send className="w-4 sm:w-5 h-4 sm:h-5 shrink-0" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
