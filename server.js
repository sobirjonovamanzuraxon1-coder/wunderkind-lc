// server.js - WUNDERKIND LC Authentication Server (FIXED VERSION)
const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");
const bcrypt = require("bcryptjs");
const TelegramBot = require('node-telegram-bot-api');

const app = express();
const PORT = 5001;
const USERS_FILE = path.join(__dirname, "users.json");

// ========== TELEGRAM BOT CONFIGURATION ==========
// ⚠️ REPLACE WITH YOUR ACTUAL BOT TOKEN FROM @BotFather
const TELEGRAM_TOKEN = '8225726372:AAFdoG_P-kjc6GWG39zFZEeRZ4DXcHmNHwc';
// ⚠️ REPLACE WITH YOUR ACTUAL CHAT ID (number, not string)
const ADMIN_CHAT_ID = 7226038682; // Example: Your actual chat ID

console.log('=== SERVER STARTING ===');
console.log('🤖 Initializing Telegram Bot...');

// Initialize Telegram bot
let bot;
try {
    bot = new TelegramBot(TELEGRAM_TOKEN, { polling: false });
    console.log('✅ Telegram Bot initialized');
} catch (error) {
    console.log('❌ Telegram Bot initialization failed:', error.message);
    bot = null;
}

// ========== MIDDLEWARE ==========
app.use(cors({
    origin: true, // Allow all origins
    credentials: true
}));
app.use(express.json());
app.use(express.static(__dirname));

// ========== HELPER FUNCTIONS ==========
async function initUsersFile() {
    try {
        await fs.access(USERS_FILE);
        console.log("✅ Found users.json");
    } catch {
        await fs.writeFile(USERS_FILE, JSON.stringify({ users: [] }, null, 2));
        console.log("✅ Created users.json");
    }
}

async function readUsers() {
    try {
        const data = await fs.readFile(USERS_FILE, "utf8");
        return JSON.parse(data);
    } catch {
        return { users: [] };
    }
}

async function writeUsers(data) {
    await fs.writeFile(USERS_FILE, JSON.stringify(data, null, 2));
}

// ========== TELEGRAM FUNCTIONS ==========
async function sendTelegramNotification(applicationData) {
    if (!bot) {
        console.log('❌ Telegram bot not initialized');
        return false;
    }

    try {
        const { name, email, phone, course, message } = applicationData;
        
        // Format course name
        const courseNames = {
            'cefr': 'CEFR Preparation',
            'ielts': 'IELTS Intensive', 
            'business': 'Business English'
        };
        
        const courseDisplay = courseNames[course] || course;
        const currentTime = new Date().toLocaleString('uz-UZ');
        
        // Create Telegram message
        const telegramMessage = `
🎓 *YANGI KURS ARIZASI / NEW COURSE APPLICATION*

👤 *Ism / Name:* ${name}
📧 *Email:* ${email || 'Yo\'q / None'}
📱 *Telefon / Phone:* ${phone}
📚 *Kurs / Course:* ${courseDisplay}
💬 *Xabar / Message:* ${message || 'Yo\'q / None'}

⏰ *Vaqt / Time:* ${currentTime}
🏫 *WUNDERKIND LC*
        `;
        
        // Try sending with Markdown first
        try {
            const result = await bot.sendMessage(ADMIN_CHAT_ID, telegramMessage, {
                parse_mode: 'Markdown',
                disable_web_page_preview: true
            });
            
            console.log('✅ Telegram notification sent successfully:', result.message_id);
            return true;
            
        } catch (markdownError) {
            console.log('⚠️ Markdown failed, trying plain text...');
            
            // Fallback to plain text
            const plainMessage = `
🎓 NEW COURSE APPLICATION

👤 Name: ${name}
📧 Email: ${email || 'None'}
📱 Phone: ${phone}
📚 Course: ${courseDisplay}
💬 Message: ${message || 'None'}

⏰ Time: ${currentTime}
🏫 WUNDERKIND LC
            `;
            
            const result = await bot.sendMessage(ADMIN_CHAT_ID, plainMessage);
            console.log('✅ Telegram notification sent (plain text):', result.message_id);
            return true;
        }
        
    } catch (error) {
        console.error('❌ Telegram error:', error.message);
        console.error('Error details:', error);
        return false;
    }
}

// ========== API ROUTES ==========

// Health check
app.get("/api", (req, res) => {
    res.json({ 
        message: "WUNDERKIND LC API Server",
        version: "1.0.0",
        status: "running",
        telegram: bot ? "connected" : "disabled"
    });
});

// ========== COURSE APPLICATION ENDPOINT ==========
app.post("/api/apply-course", async (req, res) => {
    try {
        console.log('📝 Course application received:', JSON.stringify(req.body, null, 2));
        
        const { name, email, phone, course, message } = req.body;
        
        // Validation
        if (!name || !phone || !course) {
            return res.status(400).json({ 
                success: false, 
                message: "Name, phone, and course are required" 
            });
        }
        
        // Save application to file
        try {
            const applicationsFile = path.join(__dirname, "applications.json");
            let applications = [];
            
            try {
                const data = await fs.readFile(applicationsFile, "utf8");
                applications = JSON.parse(data);
            } catch {
                // File doesn't exist yet
            }
            
            const newApp = {
                id: Date.now(),
                name,
                email: email || '',
                phone,
                course,
                message: message || '',
                createdAt: new Date().toISOString(),
                status: "new"
            };
            
            applications.push(newApp);
            await fs.writeFile(applicationsFile, JSON.stringify(applications, null, 2));
            console.log('💾 Application saved to file');
            
        } catch (fileError) {
            console.log('⚠️ Could not save to file:', fileError.message);
        }
        
        // Send Telegram notification to admin
        console.log('📱 Sending Telegram notification...');
        const telegramSent = await sendTelegramNotification(req.body);
        
        if (telegramSent) {
            console.log('✅ Telegram notification sent successfully');
            res.json({ 
                success: true, 
                message: "✅ Arizangiz qabul qilindi! Admin 24 soat ichida bog'lanadi." 
            });
        } else {
            console.log('⚠️ Telegram failed but application saved');
            res.json({ 
                success: true, 
                message: "✅ Arizangiz qabul qilindi. Admin tez orada bog'lanadi." 
            });
        }
        
    } catch (error) {
        console.error("❌ Course application error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error processing application" 
        });
    }
});

// ========== TEST TELEGRAM ENDPOINT ==========
app.get("/api/test-telegram", async (req, res) => {
    console.log('🔄 Testing Telegram bot...');
    
    if (!bot) {
        return res.status(500).json({ 
            success: false, 
            error: "Telegram bot not initialized",
            message: "Check server console for bot initialization errors"
        });
    }
    
    try {
        const testMessage = `
🤖 *WUNDERKIND BOT TEST*
✅ Server is working correctly!
⏰ Time: ${new Date().toLocaleString('uz-UZ')}
📍 Port: ${PORT}
        `;
        
        const result = await bot.sendMessage(ADMIN_CHAT_ID, testMessage, {
            parse_mode: 'Markdown'
        });
        
        console.log('✅ Test Telegram sent:', result.message_id);
        res.json({ 
            success: true, 
            message: "✅ Test message sent to Telegram! Check your phone.",
            messageId: result.message_id
        });
        
    } catch (error) {
        console.error('❌ Test Telegram error:', error.message);
        console.error('Error details:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message,
            details: "Check server console for more info"
        });
    }
});

// ========== USER MANAGEMENT ENDPOINTS ==========

// Get all users
app.get("/api/users", async (req, res) => {
    const data = await readUsers();
    
    // Remove passwords from response
    const safeUsers = data.users.map(user => {
        const { password, ...safeUser } = user;
        return safeUser;
    });
    
    res.json({ success: true, users: safeUsers });
});

// REGISTER USER
app.post("/api/register", async (req, res) => {
    try {
        console.log('👤 Registration attempt:', req.body.email);
        
        const { name, email, password } = req.body;
        
        if (!name || !email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: "All fields required" 
            });
        }
        
        const data = await readUsers();
        
        // Check duplicate email
        if (data.users.some(user => user.email === email)) {
            return res.status(400).json({ 
                success: false, 
                message: "Email already registered" 
            });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            role: "student",
            level: "A1",
            active: true
        };
        
        data.users.push(newUser);
        await writeUsers(data);
        
        // Don't send password back
        const { password: _, ...safeUser } = newUser;
        
        console.log('✅ User registered:', email);
        
        res.status(201).json({
            success: true,
            message: "Registration successful!",
            user: safeUser
        });
        
    } catch (error) {
        console.error("❌ Registration error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error" 
        });
    }
});

// LOGIN USER
app.post("/api/login", async (req, res) => {
    try {
        console.log('🔑 Login attempt:', req.body.email);
        
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: "Email and password required" 
            });
        }
        
        const data = await readUsers();
        const user = data.users.find(u => u.email === email);
        
        if (!user) {
            console.log('❌ Login failed: User not found');
            return res.status(401).json({ 
                success: false, 
                message: "Invalid email or password" 
            });
        }
        
        // Check password
        const validPassword = await bcrypt.compare(password, user.password);
        
        if (!validPassword) {
            console.log('❌ Login failed: Wrong password');
            return res.status(401).json({ 
                success: false, 
                message: "Invalid email or password" 
            });
        }
        
        // Don't send password back
        const { password: _, ...safeUser } = user;
        
        // Add level field
        safeUser.level = user.level || "A1";
        
        console.log('✅ Login successful:', email);
        
        res.json({
            success: true,
            message: "Login successful!",
            user: safeUser
        });
        
    } catch (error) {
        console.error("❌ Login error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error" 
        });
    }
});

// Health endpoint
app.get("/api/health", (req, res) => {
    res.json({ 
        status: "healthy",
        timestamp: new Date().toISOString(),
        endpoints: [
            "/api",
            "/api/health", 
            "/api/users",
            "/api/register",
            "/api/login",
            "/api/apply-course",
            "/api/test-telegram"
        ]
    });
});

// ========== START SERVER ==========
async function startServer() {
    await initUsersFile();
    
    app.listen(PORT, () => {
        console.log(`
        🚀 WUNDERKIND SERVER STARTED!
        🔗 Local: http://localhost:${PORT}
        📍 Port: ${PORT}
        
        📡 ESSENTIAL API ENDPOINTS:
        GET    /api                    - API info
        GET    /api/health             - Health check
        GET    /api/users              - List users (admin)
        POST   /api/register           - Register user
        POST   /api/login              - Login user
        
        📝 COURSE APPLICATIONS:
        POST   /api/apply-course       - Submit course application
        GET    /api/test-telegram      - Test Telegram bot
        
        🤖 TELEGRAM BOT: ${bot ? 'ACTIVE ✅' : 'DISABLED ❌'}
        👤 Admin Chat ID: ${ADMIN_CHAT_ID}
        
        💾 Data storage: users.json
        📁 Applications: applications.json
        
        ⚠️ REMEMBER TO:
        1. Replace TELEGRAM_TOKEN with your actual bot token
        2. Replace ADMIN_CHAT_ID with your actual chat ID
        3. Start your bot via @BotFather on Telegram
        `);
    });
}

startServer();