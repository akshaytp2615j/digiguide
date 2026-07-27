import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI = null;
if (process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log("Gemini AI Initialized on backend.");
} else {
    console.warn("⚠️ GEMINI_API_KEY is not defined in server environment variables. Fallbacks will be utilized.");
}

// Local offline fallback messages
const getLocalResponse = (prompt, systemInstruction = "") => {
    const p = prompt.toLowerCase();
    const s = systemInstruction.toLowerCase();

    // 1. VOICE GUARD SCAM DETECTION LOGIC
    if (s.includes("transcript") || s.includes("fraud")) {
        const fraudKeywords = [
            "irs", "tax", "warrant", "arrest", "social security", "refund", "gift card",
            "western union", "wire transfer", "suspended", "compromised", "lottery",
            "verify", "urgent", "immediate action", "police", "jail", "computer virus",
            "microsoft support", "apple support", "amazon", "bank", "unauthorized charge",
            "credit card", "password", "venmo", "zelle", "cashapp", "remote access"
        ];
        const isFraud = fraudKeywords.some(k => p.includes(k));
        return isFraud ? "High Risk: Likely a Scam Call" : "Low Risk: Seems safe";
    }

    // 2. SCAM ANALYZER LOGIC
    if (s.includes("scam") || s.includes("safety expert") || s.includes("analyze")) {
        const scamKeywords = [
            "urgent", "winner", "prize", "bank", "password", "social security", "gift card",
            "verify", "suspended", "click here", "login", "lottery", "free money", "crypto",
            "robux", "v-bucks", "giveaway", "discord nitro"
        ];
        if (p.includes("click link") || p.includes("verify your account") || p.includes("you won") || p.includes("act now")) {
            return "SCAM";
        }
        const isScam = scamKeywords.some(keyword => p.includes(keyword));
        return isScam ? "SCAM" : "SAFE";
    }

    // 3. DAILY SAFETY TIP LOGIC
    if (s.includes("safety tip") || s.includes("digital tip") || p.includes("tip")) {
        const tips = [
            "Never share your password, even with best friends!",
            "Turn on 2-Factor Authentication (2FA) whenever possible.",
            "Don't click links in emails from people you don't know.",
            "Keep your social media accounts private.",
            "Use a different password for every app.",
            "If someone is mean online, block and report them.",
            "Always ask a trusted adult before downloading new files.",
            "Cover your webcam when not in use!"
        ];
        return tips[Math.floor(Math.random() * tips.length)];
    }

    // 4. CHAT / GENERAL PIXEL LOGIC
    if (p.match(/\b(hi|hello|hey|yo|greetings)\b/)) return "Hello! I am Pixel, your Digital Safety Assistant. Ask me about passwords, scams, or privacy!";
    if (p.includes("password")) return "Strong passwords use a mix of uppercase letters, symbols, and numbers. Never use '123456'!";
    if (p.includes("2fa")) return "2FA adds a second lock to your account, like a verification code code. It keeps hackers out!";
    if (p.includes("bully") || p.includes("mean")) return "Cyberbullying is wrong. Don't reply—block the person and tell a trusted adult immediately.";
    if (p.includes("friend") || p.includes("stranger")) return "Online strangers are not real friends. Never meet them in person without a parent.";
    if (p.includes("roblox") || p.includes("game")) return "Gaming is fun! But never trade virtual items with strangers or share logins for 'free' skins.";

    return "That's a great question about digital safety! Always remember: if something feels wrong online, tell a trusted adult.";
};

export const generateGeminiContent = async (prompt, systemInstruction = "") => {
    if (genAI) {
        try {
            let finalSystemInstruction = systemInstruction;
            // Append explicit kid instructions
            if (systemInstruction.includes("transcript") || systemInstruction.includes("fraud")) {
                finalSystemInstruction += " You must return ONLY 'High Risk' or 'Low Risk' followed by a very short explanation. If it's a scam, start with 'High Risk'.";
            } else if (systemInstruction.includes("Safety Expert") || systemInstruction.includes("scam") || systemInstruction.includes("analyze")) {
                finalSystemInstruction += " You must return ONLY the single word 'SCAM' or 'SAFE'. No explanation.";
            }

            const model = genAI.getGenerativeModel({
                model: "gemini-1.5-flash",
                systemInstruction: finalSystemInstruction
            });

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text().trim();
        } catch (error) {
            console.error("Gemini API server-side execution error:", error);
            // fallback
        }
    }

    // fallback with minor delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return getLocalResponse(prompt, systemInstruction);
};
