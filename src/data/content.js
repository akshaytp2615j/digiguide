export const DATA = {
    kid: {
        title: "Kid: Digital Safety HQ",
        primary: "bg-red-700",
        missions: [
            { id: 1, title: "Mission 1: Password Vault", icon: "fas fa-lock", difficulty: "Easy", briefing: "Learn to build super-strong passwords that digital monsters can't guess. Use symbols and capital letters! A strong password is your first line of defense." },
            { id: 2, title: "Mission 2: Stranger Danger", icon: "fas fa-user-secret", difficulty: "Easy", briefing: "Don't share secrets with online 'friends'. They might be villains in disguise! Real friends don't ask for your home address or passwords." },
            { id: 3, title: "Mission 3: Safe Sharing", icon: "fas fa-camera", difficulty: "Medium", briefing: "Check your photos! Does that picture show your school uniform or house number? Always ask a grown-up before posting anything personal." },
            { id: 4, title: "Mission 4: Kindness Crew", icon: "fas fa-heart", difficulty: "Medium", briefing: "Cyberbullies are just digital trolls. The best power is kindness. If you see something mean, tell a trusted adult immediately." },
            { id: 5, title: "Mission 5: Digital Footprint", icon: "fas fa-shoe-prints", difficulty: "Hard", briefing: "Everything you do online stays forever like a footprint in cement. Make sure your footprints are helpful and positive." },
            { id: 6, title: "Mission 6: Download Defender", icon: "fas fa-virus", difficulty: "Hard", briefing: "Suspicious games or 'free coins' can carry viruses. Always check with a grown-up hero before clicking 'Install' on a new app." }
        ],
        games: {
            1: { q: "Which password is the strongest?", opts: ["cat123", "P@sswOrd!99", "12345678"], a: "P@sswOrd!99" },
            2: { q: "Do you give your home address to 'GameMaster99'?", opts: ["Yes, for a prize!", "No, keep it secret"], a: "No, keep it secret" },
            3: { q: "Should you post a photo with your house number visible?", opts: ["Yes, it looks cool", "No, keep location secret"], a: "No, keep location secret" },
            4: { q: "Someone is mean to your friend. What do you do?", opts: ["Be mean back", "Tell a trusted adult"], a: "Tell a trusted adult" },
            5: { q: "Can you truly delete something from the web?", opts: ["Yes, instantly", "No, it leaves a trail"], a: "No, it leaves a trail" },
            6: { q: "A pop-up says free coins! Click it?", opts: ["Yes, I want them!", "No, ask parent first"], a: "No, ask parent first" }
        }
    },
    elder: {
        title: "Elder: Confidence Center",
        primary: "bg-black",
        missions: [
            { id: 1, title: "Lesson 1: Phishing Detection", icon: "fas fa-envelope-open-text", difficulty: "Easy", briefing: "Identify fake emails by looking for urgent threats, misspelled words, or suspicious links. Real banks will never ask for your PIN over email." },
            { id: 2, title: "Lesson 2: Password Security", icon: "fas fa-key", difficulty: "Easy", briefing: "Using unique passwords for every account is your best defense. Consider using a 'passphrase' with special characters to keep hackers out." },
            { id: 3, title: "Lesson 3: Tech Support Scams", icon: "fas fa-exclamation-triangle", difficulty: "Medium", briefing: "Legitimate tech companies like Microsoft or Google will never call you unsolicited to claim your computer has a virus." },
            { id: 4, title: "Lesson 4: Managing Social Privacy", icon: "fas fa-user-lock", difficulty: "Medium", briefing: "Lock your social media profiles so only verified family and friends can see your updates and photos. Avoid 'Public' sharing." },
            { id: 5, title: "Lesson 5: Financial Fraud", icon: "fas fa-money-check-alt", difficulty: "Hard", briefing: "Beware of urgent requests for money via gift cards or wire transfers. These are classic methods used by scammers to steal untraceable funds." },
            { id: 6, title: "Lesson 6: Account Recovery", icon: "fas fa-shield-alt", difficulty: "Hard", briefing: "If you think your account is hacked, use official account recovery tools immediately and never share your 6-digit OTP codes with anyone." }
        ],
        games: {
            1: { q: "Bank asks for login via email link. Action?", opts: ["Login to verify", "It's a phishing scam"], a: "It's a phishing scam" },
            2: { q: "Is it safe to use 'password123' for all?", opts: ["Yes, easy", "No, increases risk"], a: "No, increases risk" },
            3: { q: "A pop-up says 'Call Apple Support' for a virus. Do you call?", opts: ["Call immediately", "Ignore and close"], a: "Ignore and close" },
            4: { q: "Who should see your profile updates?", opts: ["Everyone (Public)", "Only verified friends"], a: "Only verified friends" },
            5: { q: "A stranger asks for payment via Gift Card. Action?", opts: ["Yes, if urgent", "No, it's a scam"], a: "No, it's a scam" },
            6: { q: "Someone asks for your 6-digit code. Share it?", opts: ["Yes, to fix account", "Never share OTP"], a: "Never share OTP" }
        }
    }
};
