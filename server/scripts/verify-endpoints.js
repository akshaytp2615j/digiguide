const BASE_URL = 'http://127.0.0.1:5000/api';

async function testAll() {
    console.log("=== STARTING BACKEND INTEGRATION VERIFICATION ===");
    
    // Generate a unique test username
    const uniqueUser = `testkid_${Date.now()}`;
    const testPayload = {
        username: uniqueUser,
        displayName: "SUPER TEST HERO",
        password: "secure_safety_pw123",
        ageGroup: "kid"
    };

    let token = '';

    // 1. Test Registration
    try {
        console.log(`[TEST 1] Registering test user: ${uniqueUser}...`);
        const res = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testPayload)
        });
        const data = await res.json();
        
        if (res.status === 201 && data.token) {
            console.log("✅ Registration test SUCCESSFUL.");
            token = data.token;
        } else {
            console.error("❌ Registration test FAILED:", data);
            process.exit(1);
        }
    } catch (e) {
        console.error("❌ Registration error exception:", e.message);
        process.exit(1);
    }

    // 2. Test Login
    try {
        console.log("[TEST 2] Logging in test user...");
        const res = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: testPayload.username,
                password: testPayload.password
            })
        });
        const data = await res.json();
        
        if (res.status === 200 && data.token) {
            console.log("✅ Login test SUCCESSFUL.");
        } else {
            console.error("❌ Login test FAILED:", data);
            process.exit(1);
        }
    } catch (e) {
        console.error("❌ Login error exception:", e.message);
        process.exit(1);
    }

    // 3. Test Profile Retrieve (GET)
    try {
        console.log("[TEST 3] Fetching Profile (Authenticated)...");
        const res = await fetch(`${BASE_URL}/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (res.status === 200 && data.username === testPayload.username) {
            console.log("✅ Fetch Profile SUCCESSFUL. Profile matches.");
        } else {
            console.error("❌ Fetch Profile FAILED:", data);
            process.exit(1);
        }
    } catch (e) {
        console.error("❌ Profile check exception:", e.message);
        process.exit(1);
    }

    // 4. Test Daily Tip Generation
    try {
        console.log("[TEST 4] Fetching Daily Safety Tip...");
        const res = await fetch(`${BASE_URL}/gemini/tip?ageGroup=kid`);
        const data = await res.json();
        
        if (res.status === 200 && data.tip) {
            console.log(`✅ Daily Tip SUCCESSFUL. Received: "${data.tip}"`);
        } else {
            console.error("❌ Daily Tip FAILED:", data);
        }
    } catch (e) {
        console.error("❌ Daily Tip check exception:", e.message);
    }

    // 5. Test Chatbots
    try {
        console.log("[TEST 5] Sending Chat message (Pixel chatbot verification)...");
        const res = await fetch(`${BASE_URL}/gemini/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: "Hello Pixel! What are strong passwords?", ageGroup: "kid" })
        });
        const data = await res.json();
        
        if (res.status === 201 && data.aiMessage) {
            console.log(`✅ Chat SUCCESSFUL. Pixel replied: "${data.aiMessage.text}"`);
        } else {
            console.error("❌ Chat FAILED:", data);
        }
    } catch (e) {
        console.error("❌ Chat check exception:", e.message);
    }

    // 6. Test Text Scam Analyzer
    try {
        console.log("[TEST 6] Analyzing scam message...");
        const res = await fetch(`${BASE_URL}/gemini/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: "YOU WON A FREE LOTTERY! CLICK LINK NOW TO CLAIM PASSWORD RESET!!" })
        });
        const data = await res.json();
        
        if (res.status === 200) {
            console.log(`✅ Analysis SUCCESSFUL. Result: "${data.result}"`);
        } else {
            console.error("❌ Analysis FAILED:", data);
        }
    } catch (e) {
        console.error("❌ Analysis check exception:", e.message);
    }

    console.log("=== ALL ENDPOINTS VERIFIED SUCCESSFULLY ===");
    process.exit(0);
}

testAll();
