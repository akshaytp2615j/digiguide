
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Local Fallback Logic (kept for offline/backup use)
const getLocalResponse = async (prompt, systemInstruction) => {
    const p = prompt.toLowerCase();
    const s = systemInstruction.toLowerCase();

    // --- 1. VOICE GUARD SPECIFIC LOGIC ---
    // Triggered if system instruction mentions 'transcript' or 'fraud'
    if (s.includes("transcript") || s.includes("fraud")) {
        const fraudKeywords = [
            "irs", "tax", "warrant", "arrest", "social security", "refund", "gift card",
            "western union", "wire transfer", "suspended", "compromised", "lottery",
            "verify", "urgent", "immediate action", "police", "jail", "computer virus",
            "microsoft support", "apple support", "amazon", "bank", "unauthorized charge",
            "credit card", "debit card", "card number", "cvv", "pin", "password", "account number",
            "money", "pay", "payment", "dollar", "cash", "venmo", "zelle", "cashapp",
            "remote access", "anydesk", "teamviewer", "download this", "connect to your computer"
        ];
        const isFraud = fraudKeywords.some(k => p.includes(k));
        return isFraud ? "High Risk: Likely a Scam Call" : "Low Risk: Seems safe";
    }

    // --- 2. SCAM ANALYZER LOGIC ---
    if (s.includes("scam") || s.includes("safety expert") || s.includes("analyze")) {
        const scamKeywords = [
            "urgent", "winner", "prize", "bank", "password", "social security", "gift card",
            "verify", "account suspended", "click here", "login immediately", "lottery",
            "inheritance", "transfer", "irs", "tax refund", "unauthorized", "suspicious",
            "free money", "invest", "crypto", "bitcoin", "support team", "warranty", "offer",
            "robux", "v-bucks", "fortnite", "skin", "cheat", "hack", "mod",
            "free", "giveaway", "login", "username", "discord nitro", "steam", "trade",
            "credit card", "billing", "invoice", "receipt", "purchase", "order confirmed"
        ];
        if (p.includes("click link") || p.includes("verify your account") || p.includes("you won") || p.includes("act now")) return "SCAM";
        const isScam = scamKeywords.some(keyword => p.includes(keyword));
        return isScam ? "SCAM" : "SAFE";
    }

    // --- 3. DAILY SAFETY TIP LOGIC ---
    if (s.includes("safety tip") || p.includes("tip")) {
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

    // --- 4. CHAT / GENERAL LOGIC ---
    if (p.match(/\b(hi|hello|hey|yo|greetings)\b/)) return "Hello! I am Pixel, your Digital Safety Assistant. Ask me about passwords, scams, or privacy!";
    if (p.includes("password")) return "Strong passwords use a mix of uppercase letters, symbols, and numbers. Never use '123456'!";
    if (p.includes("phishing")) return "Phishing is when scammers pretend to be a trusted company to steal your info. Check the sender's email carefully!";
    if (p.includes("2fa") || p.includes("two factor")) return "2FA adds a second lock to your account, like a code sent to your phone. It keeps hackers out!";
    if (p.includes("bully") || p.includes("mean") || p.includes("harass")) return "Cyberbullying is wrong. Don't reply—block the person and tell a trusted adult immediately.";
    if (p.includes("friend") || p.includes("stranger")) return "Online friends are not the same as real friends. Never meet them in person without a parent.";
    if (p.includes("game") || p.includes("roblox") || p.includes("fortnite") || p.includes("minecraft")) return "Gaming is fun! But never trade items with strangers or give out your login info for 'free' skins.";
    if (p.includes("virus") || p.includes("malware")) return "Viruses can hide in free downloads. Only download games from official app stores.";
    if (p.includes("youtube") || p.includes("video") || p.includes("tiktok")) return "Be careful what you post. Once a video is online, it can stay there forever.";
    if (p.includes("location") || p.includes("address")) return "Never share your home address or school name online. Keep your location services off for public apps.";
    if (p.includes("hack")) return "Hacking is illegal. If you think you've been hacked, change your password immediately!";

    return "That's a great question about digital safety! Always remember: if something feels wrong online, tell a trusted adult.";
};

export const gemini = async (prompt, systemInstruction = "") => {
    // 1. Try Real API First
    if (genAI) {
        try {
            // Enforce strict output format for Voice Guard
            let finalSystemInstruction = systemInstruction;
            if (systemInstruction.includes("VoiceGuard") || systemInstruction.includes("transcript") || systemInstruction.includes("fraud")) {
                finalSystemInstruction += " You must return ONLY 'High Risk' or 'Low Risk' followed by a very short explanation. If it's a scam, start with 'High Risk'. If safe, start with 'Low Risk'.";
            } else if (systemInstruction.includes("Safety Expert") || systemInstruction.includes("scam") || systemInstruction.includes("analyze")) {
                finalSystemInstruction += " You must return ONLY the single word 'SCAM' or the single word 'SAFE'. Do not add any explanation or punctuation.";
            }

            const model = genAI.getGenerativeModel({
                model: "gemini-flash-latest",
                systemInstruction: finalSystemInstruction
            });

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("Gemini API Error (Falling back to local):", error);
            // Fall through to local logic
        }
    } else {
        console.warn("No Gemini API Key found. Using local logic.");
    }

    // 2. Fallback to Local Logic
    // Simulate network delay for realism if we fell back immediately
    await new Promise(resolve => setTimeout(resolve, 600));
    return getLocalResponse(prompt, systemInstruction);
};
