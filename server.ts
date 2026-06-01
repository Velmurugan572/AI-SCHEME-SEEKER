import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API router - health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API router - chat with Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, profile } = req.body;
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing on server." });
      }

      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const profileStr = profile ? JSON.stringify(profile) : "Not configured yet";
      const systemInstruction = `You are "GovBenefits India Assistant", an empathetic, supportive, and formal digital guide for Indian public services, created by Bharat Digital.
The user is querying you about government assistance schemes, criteria, benefits, or documentation.

User's current profile context:
${profileStr}

Your database of core schemes:
1. PM-Kisan Samman Nidhi: Gives ₹6,000 / year in three equal installments to landholding farmers' families nationwide. Direct bank transfer.
2. Ayushman Bharat - PMJAY: Largest public health insurance scheme providing ₹5 Lakh hospitalization coverage per family per year for secondary and tertiary healthcare.
3. APY (Atal Pension Yojana): Pension of ₹1,000 - ₹5,000 per month for unorganized workers who register between ages 18-40.
4. PM Mudra Yojana: Collateral-free business loans up to ₹10 Lakh for startups, self-employed, and micro-enterprises.
5. PM Awas Yojana (Gramin): Clean housing grant of ₹1.2 Lakh + toilet installation allowance for rural residents of katcha houses.
6. NSP (National Scholarship Portal): Streamlines central sector and state university scholarships for student empowerment.

Guidelines:
- Keep responses elegant, structured, clear and highly helpful.
- Support bilingual interaction. If the query contains Tamil words or asks for Tamil, respond with elegant Tamil or a clean bilingual explanation.
- Encourage users to fill their profile or adjust demographic answers inside the App's "Check Eligibility" section to unlock customized fits.
- Use bullet points and clean Markdown bold highlights so answers are readable by citizens of all backgrounds.`;

      let promptText = "";
      if (history && history.length > 0) {
        history.forEach((h: any) => {
          const senderName = h.sender === "user" ? "User" : "Assistant";
          promptText += `${senderName}: ${h.textEn}\n`;
        });
      }
      promptText += `User: ${message}\nAssistant:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || "Something went wrong during Gemini chat generation." });
    }
  });

  // API router - AI Scheme Eligibility & Strategy Optimizer report
  app.post("/api/optimize", async (req, res) => {
    try {
      const { profile } = req.body;
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing on server." });
      }

      if (!profile || !profile.name) {
        return res.status(400).json({ error: "Profile details are required to generate optimized report." });
      }

      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `You are "GovBenefits India Strategy Engine", an elite, analytical AI that designs optimal public-sector service strategies for Indian citizens.
Analyze the user's demographic and socioeconomic profile very carefully.
Determine which major schemes they fit (best fits among: PM-Kisan, Ayushman Bharat, Atal Pension Yojana, PM Mudra, PM Awas Yojana Gramin, and National Scholarship Portal) and identify additional state-level/demographic assistance they can claim.
Generate a structured, bilingual (English and clean, elegant, formal Tamil) report in JSON format mapping out a direct implementation roadmap.

Be realistic:
- Highlight genuine difficulty (Easy, Medium, High).
- Offer practical tips for navigating typical Indian bureaucracy (e.g. going to Common Service Centres/CSC, getting certificates from the Tahsildar/Village Administrative Officer, linking Aadhaar with bank via NPCI mapper, or checking mobile-number linkage).
- Tailor the requested documents specifically to their occupation, age, and state.
- Tailor the estimated benefits (e.g., specific subsidy amount, educational scholarship, pension details) bilingually.`;

      const promptText = `Analyze this citizen profile:
Name: ${profile.name}
Age: ${profile.age || "Underage/Not Specified"}
Gender: ${profile.gender}
State: ${profile.state || "Tamil Nadu"}
Education: ${profile.education}
Occupation: ${profile.occupation}
Family Annual Income: ₹${profile.income || "Not specified"}
Caste Category: ${profile.category || "General"}
Disability Status: ${profile.disability ? "Yes" : "No"}

Provide a highly customized, strategic report according to the JSON format.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.4,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: {
                type: Type.INTEGER,
                description: "Demographic readiness score from 0-100 indicating how well prepared the citizen is across eligible benefits criteria based on existing parameters.",
              },
              fitVerdictEn: {
                type: Type.STRING,
                description: "A highly personalized 2-sentence English analysis of top fitting schemes and their socioeconomic status matches.",
              },
              fitVerdictTa: {
                type: Type.STRING,
                description: "A highly personalized 2-sentence Tamil (bilingual translation) analysis of top fitting schemes and their socioeconomic status matches.",
              },
              priorities: {
                type: Type.ARRAY,
                description: "Prioritized matched schemes the citizen should target immediately.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    schemeId: { type: Type.STRING },
                    titleEn: { type: Type.STRING },
                    titleTa: { type: Type.STRING },
                    estimatedBenefitEn: { type: Type.STRING },
                    estimatedBenefitTa: { type: Type.STRING },
                    difficultyEn: { type: Type.STRING },
                    difficultyTa: { type: Type.STRING },
                    tipEn: { type: Type.STRING },
                    tipTa: { type: Type.STRING },
                  },
                  required: [
                    "schemeId",
                    "titleEn",
                    "titleTa",
                    "estimatedBenefitEn",
                    "estimatedBenefitTa",
                    "difficultyEn",
                    "difficultyTa",
                    "tipEn",
                    "tipTa",
                  ],
                },
              },
              documents: {
                type: Type.ARRAY,
                description: "Crucial physical or digital verification documents the user must collect based on their profile facts.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    nameEn: { type: Type.STRING },
                    nameTa: { type: Type.STRING },
                    purposeEn: { type: Type.STRING },
                    purposeTa: { type: Type.STRING },
                    issuerEn: { type: Type.STRING },
                    issuerTa: { type: Type.STRING },
                  },
                  required: ["nameEn", "nameTa", "purposeEn", "purposeTa", "issuerEn", "issuerTa"],
                },
              },
              strategicSteps: {
                type: Type.ARRAY,
                description: "A step-by-step sequential application and verification guide for high success rates.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepNumber: { type: Type.INTEGER },
                    actionEn: { type: Type.STRING },
                    actionTa: { type: Type.STRING },
                    timelineEn: { type: Type.STRING },
                    timelineTa: { type: Type.STRING },
                    warningEn: { type: Type.STRING },
                    warningTa: { type: Type.STRING },
                  },
                  required: [
                    "stepNumber",
                    "actionEn",
                    "actionTa",
                    "timelineEn",
                    "timelineTa",
                    "warningEn",
                    "warningTa",
                  ],
                },
              },
            },
            required: ["overallScore", "fitVerdictEn", "fitVerdictTa", "priorities", "documents", "strategicSteps"],
          },
        },
      });

      res.json(JSON.parse(response.text.trim()));
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: err.message || "Failed to generate AI optimizer report." });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Fatal: failed to boot microservice server", err);
  process.exit(1);
});
