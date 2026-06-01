export enum Language {
  EN = "en",
  TA = "ta",
}

export interface UserProfile {
  name: string;
  age: number | "";
  gender: "male" | "female" | "other" | "";
  state: string;
  education: string;
  occupation: string;
  income: number | "";
  category: "general" | "obc" | "sc" | "st" | "";
  disability: boolean;
}

export interface Scheme {
  id: string;
  titleEn: string;
  titleTa: string;
  category: "Healthcare" | "Agriculture" | "Education" | "Social Welfare" | "Pension" | "Business" | "Housing";
  benefitEn: string;
  benefitTa: string;
  matchPercentage: number;
  matchReasonEn: string;
  matchReasonTa: string;
  descriptionEn: string;
  descriptionTa: string;
  nextInstallmentEn?: string;
  nextInstallmentTa?: string;
  imgUrl?: string; // Hotlinked
  iconName: string; // Lucide icon
  tagsEn: string[];
  tagsTa: string[];
  applyUrl?: string;
}

export type TabType = "home" | "dashboard" | "ai_assistant" | "assessment";

export interface NotificationItem {
  id: string;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  type: "scheme_match" | "status_update" | "reminder";
  isRead: boolean;
  timeAgoEn: string;
  timeAgoTa: string;
  schemeId?: string;
}

export interface Message {
  id: string;
  sender: "user" | "assistant";
  textEn: string;
  textTa?: string;
  timestamp: string;
  suggestions?: string[];
  schemes?: string[]; // Recommended scheme IDs
}
