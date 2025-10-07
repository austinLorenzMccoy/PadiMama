<div align="center">
  <img src="./public/logo.jpg" alt="PadiMama Logo" width="200" />
</div>

# 🌍 PadiMama — Your Everyday Financial Padi

> *"Banking that speaks your language, feels your culture, and works for your hustle."*

PadiMama is an inclusive, voice-first, multilingual financial assistant built for unbanked and underbanked users in Africa — especially market women, rural traders, and low-literacy earners. This repository contains the **frontend application** built with Next.js.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Backend Integration](#backend-integration)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

PadiMama addresses the barriers that keep over 350 million Africans unbanked:

- **Low literacy** and digital fear
- **Language exclusion** (many only speak local languages)
- **Trust gap** (fear of fraud and hidden fees)
- **Connectivity poverty** (limited smartphone/data access)

Our solution: A **culturally adaptive, voice-first banking interface** that works in English, Yoruba, Pidgin, Hausa, and more — accessible via mobile app, USSD, WhatsApp, and IVR.

---

## ✨ Features

### 🎤 Voice-First Interface
- Natural language processing for voice commands
- Multi-language support (English, Yoruba, Pidgin, Hausa, Igbo)
- Voice authentication for secure transactions

### 💰 Core Banking
- Send and receive money
- Check balance
- Buy airtime and data
- Savings goals with progress tracking

### 🔒 Security & Trust
- Voice biometric authentication
- Night-safe mode (face verification for late-night transactions)
- Trusted device management
- Anomaly detection for fraud prevention

### 🎨 Cultural Personalization
- Language-specific UI and messaging
- Culturally relevant celebrations for milestones
- Accessible design for low-literacy users

### 📱 Responsive Design
- Mobile-first approach
- Collapsible sidebar with persistent state
- Touch-friendly interface
- Works on feature phones via USSD fallback

---

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **UI Components:** shadcn/ui
- **State Management:** React Hooks + localStorage

### Backend (Separate Repository)
- **API:** FastAPI
- **AI/ML:** Groq (LLM), Whisper (ASR)
- **Database:** Supabase (PostgreSQL)
- **Payments:** Flutterwave/Moniepoint sandbox
- **Anomaly Detection:** IsolationForest (scikit-learn)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/padimama-frontend.git
   cd padimama-frontend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000

# Optional: Analytics
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
\`\`\`

---

## 📁 Project Structure

\`\`\`
padimama-frontend/
├── app/
│   ├── layout.tsx              # Root layout with fonts
│   ├── page.tsx                # Landing page
│   ├── not-found.tsx           # 404 page
│   ├── globals.css             # Global styles + PadiMama theme
│   └── dashboard/
│       ├── page.tsx            # Dashboard home
│       └── settings/
│           └── page.tsx        # Settings page
├── components/
│   ├── sidebar.tsx             # Collapsible sidebar with animations
│   ├── header.tsx              # Top navigation bar
│   └── ui/                     # shadcn/ui components
├── hooks/
│   ├── use-local-storage.ts    # localStorage hook
│   ├── use-mobile.tsx          # Mobile detection
│   └── use-toast.ts            # Toast notifications
├── lib/
│   └── utils.ts                # Utility functions (cn, etc.)
├── public/
│   └── (images and assets)
└── README.md
\`\`\`

---

## 🎨 Design System

### Color Palette (Market Heritage Theme)

\`\`\`css
--padi-bg: #FCFAF6          /* Soft off-white background */
--padi-primary: #2D6A4F     /* Deep market green */
--padi-accent: #F29B4E      /* Warm spice orange */
--padi-muted: #6B7280       /* Muted gray */
--padi-card: #FFFFFF        /* Card white */
--padi-shadow: rgba(16,24,40,0.06)  /* Subtle shadow */
\`\`\`

### Typography
- **Font Family:** Inter (UI), Geist Sans (fallback)
- **Headings:** Bold, large sizes for clarity
- **Body:** 16px base, leading-relaxed for readability

### Components
- **Cards:** Rounded corners (12px), subtle shadows
- **Buttons:** High contrast, large touch targets
- **Sidebar:** Collapsible with smooth animations
- **Icons:** Lucide React (consistent, accessible)

---

## 🔌 Backend Integration

The frontend connects to a FastAPI backend (separate repository) for:

- **Authentication:** OTP + voice enrollment
- **Transactions:** Send/receive money, airtime purchase
- **NLU:** Voice transcription and intent parsing (Groq + Whisper)
- **Anomaly Detection:** Fraud prevention
- **Notifications:** Push + SMS alerts

### API Endpoints (Example)

\`\`\`typescript
// Authentication
POST /auth/otp/request
POST /auth/otp/verify
POST /auth/voice/register
POST /auth/voice/verify

// Wallet & Transactions
GET /wallet
POST /transactions/send
GET /transactions/:id

// Savings
POST /savings
POST /savings/:id/topup

// Admin
GET /admin/anomalies
\`\`\`

See the [Backend PRD](./docs/backend-prd.md) for full API documentation.

---

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git push origin main
   \`\`\`

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Vercel auto-detects Next.js

3. **Add Environment Variables**
   - Set `NEXT_PUBLIC_API_URL` in Vercel dashboard

4. **Deploy**
   - Vercel deploys automatically on push

### Other Platforms
- **Netlify:** Works with Next.js
- **Railway:** Supports Docker deployments
- **Self-hosted:** Use `npm run build` + `npm start`

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Sidebar collapsed state persists after refresh
- [ ] Mobile sidebar opens/closes smoothly
- [ ] Language selector updates UI language
- [ ] Voice button triggers recording (when backend connected)
- [ ] Dashboard displays balance and transactions
- [ ] Settings page saves preferences
- [ ] 404 page redirects after countdown
- [ ] All links navigate correctly
- [ ] Responsive on mobile, tablet, desktop

### Automated Testing (Future)

\`\`\`bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e
\`\`\`

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. **Fork the repository**
2. **Create a feature branch**
   \`\`\`bash
   git checkout -b feature/amazing-feature
   \`\`\`
3. **Commit your changes**
   \`\`\`bash
   git commit -m "Add amazing feature"
   \`\`\`
4. **Push to your branch**
   \`\`\`bash
   git push origin feature/amazing-feature
   \`\`\`
5. **Open a Pull Request**

### Code Style
- Use TypeScript for type safety
- Follow existing component patterns
- Use Tailwind CSS for styling
- Add comments for complex logic
- Keep components small and focused

---

## 📚 Documentation

- [Research & Concept Brief](./docs/research.md)
- [Backend PRD](./docs/backend-prd.md)
- [Wireframe & Design Guide](./docs/wireframe.md)
- [API Documentation](./docs/api.md)

---

## 🎯 Roadmap

### MVP (Current)
- ✅ Landing page
- ✅ Dashboard with balance and transactions
- ✅ Settings page
- ✅ Collapsible sidebar
- ✅ Responsive design
- ⏳ Voice recording integration
- ⏳ Backend API connection

### Phase 2
- [ ] WhatsApp bot integration
- [ ] USSD menu support
- [ ] Offline mode with SMS fallback
- [ ] Financial education module
- [ ] Community savings groups

### Phase 3
- [ ] Multi-country support (Ghana, Kenya, etc.)
- [ ] Agent network integration
- [ ] Government G2P payments
- [ ] Advanced analytics dashboard

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **World Bank Findex** for unbanked population data
- **GSMA** for mobile money insights
- **Vercel** for hosting and deployment
- **shadcn/ui** for beautiful components
- **Groq** for fast LLM inference
- **OpenAI Whisper** for multilingual ASR

---

## 📞 Contact

- **Website:** [padimama.app](https://padimama.app)
- **Email:** hello@padimama.app
- **Twitter:** [@padimama](https://twitter.com/padimama)

---

**Built with ❤️ for financial inclusion in Africa**
