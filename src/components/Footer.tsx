import { Language } from "../types";
import { Phone, Mail, Award, Globe, Shield, HelpCircle } from "lucide-react";

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-[#030712]/40 border-t border-white/10 py-12 pb-24 md:pb-12 text-slate-300 font-sans mt-auto backdrop-blur-md relative z-10">
      <div className="container mx-auto px-6 md:px-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-900/80 flex items-center justify-center overflow-hidden border border-white/10">
                <img
                  alt="Logo"
                  className="w-5 h-5 object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtBMT-yTLBD6nnZi6lFjHIHLWt1kSV6liWgPgCo6MsHbnayphTPntCv68eox3A-3d7Iu2UNIgneEyxB0_a-KkarV8Cv1-fIM0ssmcnosfakzkxUbKTy_MK1jghnJHYJtFVhicOtt3GngiFHxQ7xfibTF4YCLq99pxV_6OLR4oJ4uLgfT_jGkEc8PPTEp2ynlW0awI-WtnmsHFzVPJ7HZf_X6XgYpnAjX6BHR5xoeloA8BljkbA5wsJGTanYmKt5zwoSce5Kp8sBx_V"
                />
              </div>
              <span className="text-lg font-bold text-white font-display">GovBenefits India</span>
            </div>
            <p className="text-slate-400 max-w-sm text-sm">
              {language === Language.EN
                ? "An initiative by Bharat Digital to ensure transparency and efficiency in the delivery of citizen-centric government services."
                : "குடிமக்கள் சார்ந்த அரசு சேவைகளை வழங்குவதில் வெளிப்படைத்தன்மை மற்றும் செயல்திறனை நாடும் பாரத் டிஜிட்டல் அமைப்பின் ஒரு முயற்சி."}
            </p>
          </div>

          <div>
            <h5 className="font-bold text-white font-display uppercase tracking-wider text-xs mb-4">
              {language === Language.EN ? "Quick Links" : "முக்கிய இணைப்புகள்"}
            </h5>
            <ul className="space-y-2.5 text-slate-400 font-medium">
              <li>
                <a href="#privacy" className="hover:text-white transition-colors flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{language === Language.EN ? "Privacy Policy" : "தனியுரிமைக் கொள்கை"}</span>
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{language === Language.EN ? "Terms of Service" : "சேவை விதிமுறைகள்"}</span>
                </a>
              </li>
              <li>
                <a href="#charter" className="hover:text-white transition-colors flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{language === Language.EN ? "Citizen Charter" : "குடிமக்கள் சாசனம்"}</span>
                </a>
              </li>
              <li>
                <a href="#help" className="hover:text-white transition-colors flex items-center gap-2">
                  <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{language === Language.EN ? "Help Center" : "உடுவி மையம்"}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white font-display uppercase tracking-wider text-xs mb-4">
              {language === Language.EN ? "Contact Us" : "தொடர்பு கொள்ள"}
            </h5>
            <ul className="space-y-3 text-slate-400 font-medium">
              <li className="flex items-center gap-2 text-xs md:text-sm">
                <Phone className="w-4 h-4 text-indigo-400" />
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase font-bold leading-none">Toll-Free</span>
                  <a href="tel:8072446249" className="text-slate-200 hover:text-indigo-400 transition-colors cursor-pointer select-all">
                    8072446249
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-xs md:text-sm">
                <Mail className="w-4 h-4 text-indigo-400" />
                <div>
                  <span className="block text-slate-500 text-[10px] uppercase font-bold leading-none">Email Support</span>
                  <span className="break-all text-slate-200">support@govbenefits.gov.in</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-500">
          <p>© 2026 GovBenefits India. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#facebook" className="hover:text-white transition-colors">Facebook</a>
            <a href="#twitter" className="hover:text-white transition-colors">Twitter</a>
            <a href="#youtube" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
