import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Persistent inquiries file path
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const enquiriesFilePath = path.join(dataDir, 'enquiries.json');

const getEnquiries = () => {
  try {
    const data = fs.readFileSync(enquiriesFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveEnquiries = (enquiries) => {
  fs.writeFileSync(enquiriesFilePath, JSON.stringify(enquiries, null, 2));
};

// Chatbot Engine tailored for Master Maths Mind Abacus Academy (RJ Group)
const getChatbotReply = (message) => {
  const q = (message || "").toLowerCase().trim();

  if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("start")) {
    return {
      text: "👋 Welcome to **Master Maths Mind Abacus Academy (RJ Group)**! How may I assist you today?",
      suggestions: ["Book Free Demo Class", "Programs & Age Groups", "Tuition & Fees", "WhatsApp Counselor"]
    };
  }

  if (q.includes("demo") || q.includes("free") || q.includes("trial") || q.includes("book")) {
    return {
      text: "🎉 We offer a **100% Free 45-Minute 1-on-1 Diagnostic Demo Class**!\n\nYour child interacts directly with our senior master trainer and receives a free cognitive speed evaluation report. Scroll down to reserve your slot or chat with us on WhatsApp!",
      suggestions: ["Fill Enquiry Form", "Chat on WhatsApp (+91 98765 43210)"]
    };
  }

  if (q.includes("fee") || q.includes("cost") || q.includes("price")) {
    return {
      text: "💰 Affordable tuition starting from **₹1,499 / month** in small 1:5 live interactive batches. The complete physical Japanese Soroban starter kit with workbooks and bag is delivered free to your doorstep!",
      suggestions: ["Book Free Demo Class", "Speak to Counselor on WhatsApp"]
    };
  }

  if (q.includes("age") || q.includes("eligib") || q.includes("who")) {
    return {
      text: "👶 We welcome children aged **4 to 14 years** across 3 focused programs:\n• **Foundation (Ages 4-6)**\n• **Junior Prodigy (Ages 7-10)**\n• **Grandmaster (Ages 11-14)**\nPeak brain neuroplasticity occurs in this window!",
      suggestions: ["Book Free Demo", "Tuition & Fees"]
    };
  }

  if (q.includes("benefit") || q.includes("brain") || q.includes("why")) {
    return {
      text: "🧠 **Key Benefits of Master Maths Mind Abacus**:\n1. **Whole-Brain Activation** (Left & Right brain synchronized)\n2. **5x Faster Mental Calculation** without pen or paper\n3. **300% Boost in Concentration & Visual Memory**\n4. **100% Math Confidence** in school exams!",
      suggestions: ["View Our Champions", "Book Free Demo Class"]
    };
  }

  return {
    text: "Thank you for reaching out to **Master Maths Mind Abacus Academy (RJ Group)**! Our certified trainers specialize in Japanese Soroban mental arithmetic for children aged 4 to 14.",
    suggestions: ["Book Free Demo Class", "Chat on WhatsApp (+91 98765 43210)", "Tuition & Fees"]
  };
};

// API Endpoints
app.post('/api/enquiries', (req, res) => {
  try {
    const { parentName, childName, childAge, phone, mode, preferredSlot } = req.body;

    if (!parentName || !phone || !childName) {
      return res.status(400).json({
        success: false,
        error: "Parent name, child name, and contact phone number are required."
      });
    }

    const enquiries = getEnquiries();
    const newId = `MMM-${Math.floor(1000 + Math.random() * 9000)}`;

    const newEnquiry = {
      id: newId,
      parentName: parentName.trim(),
      childName: childName.trim(),
      childAge: childAge || "7",
      phone: phone.trim(),
      mode: mode || "Online Live",
      preferredSlot: preferredSlot || "Weekend Morning",
      createdAt: new Date().toISOString()
    };

    enquiries.unshift(newEnquiry);
    saveEnquiries(enquiries);

    return res.status(201).json({
      success: true,
      message: "Free Demo Class reserved successfully!",
      enquiry: newEnquiry
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Internal server error." });
  }
});

app.get('/api/enquiries', (req, res) => {
  const enquiries = getEnquiries();
  res.json({ success: true, count: enquiries.length, enquiries });
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const reply = getChatbotReply(message);
  res.json({ success: true, reply });
});

app.get('/api/health', (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Serve frontend in production
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Master Maths Mind Abacus Academy server running on http://localhost:${PORT}`);
});
