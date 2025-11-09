# 🎯 EventBudget Pro

**AI-Powered Event Budget Management Platform**

A production-ready SaaS platform built with Next.js 16, Prisma, tRPC, and Claude Sonnet 4.5 for intelligent event budget management.

---

## 🚀 Features

### Core Platform
- ✅ **Multi-tenant Architecture** - Agency isolation with white-label support
- ✅ **Excel-like Interface** - Familiar spreadsheet UI with formulas and dependencies
- ✅ **Real-time Collaboration** - Multi-user editing with Pusher
- ✅ **Complete Audit Trail** - Track every change with full history
- ✅ **Client Portal** - Password-protected budget sharing
- ✅ **Role-based Access** - Fine-grained permissions system

### AI Intelligence (Claude Sonnet 4.5)
- 🤖 **Visual Budget Analysis** - Upload event concepts → Get instant cost breakdowns
- 🤖 **Conversational Assistant** - Chat-based budget estimation
- 🤖 **Cost Validation** - Automatic anomaly detection and optimization
- 🤖 **Historical Learning** - Improves accuracy from past projects
- 🤖 **Extended Thinking** - Deep analysis for complex $5M+ budgets

---

## 📦 Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- TanStack Query & Table

**Backend:**
- tRPC (Type-safe API)
- Prisma ORM
- PostgreSQL
- NextAuth v5

**AI & Intelligence:**
- Anthropic Claude Sonnet 4.5
- Cloudinary (Image hosting)
- Custom formula engine

**Real-time:**
- Pusher

**Export:**
- XLSX, PDF

---

## 🏗️ Project Structure

```
event-budget-app/
├── prisma/
│   ├── schema.prisma          # Database schema (15 models)
│   └── seed.ts                # TikTok LIVE FEST budget seed
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing page
│   │   ├── login/             # Authentication
│   │   └── api/
│   │       └── auth/          # NextAuth routes
│   ├── components/            # React components
│   ├── lib/
│   │   ├── prisma.ts          # Database client
│   │   └── utils.ts           # Helpers
│   ├── server/                # tRPC server (pending)
│   └── types/                 # TypeScript types
├── BUILD_PROGRESS.md          # Detailed build status
└── README.md                  # This file
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (local or cloud)
- API keys (see Environment Setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jaie-rio/event-budget-app.git
   cd event-budget-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your values
   ```

4. **Set up database**
   ```bash
   # Update DATABASE_URL in .env.local, then:
   npm run db:push      # Create tables
   npm run db:seed      # Load TikTok LIVE FEST budget
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000
   ```

---

## 🔧 Environment Variables

Create `.env.local` with the following:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/eventbudget"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Anthropic AI (Claude Sonnet 4.5)
ANTHROPIC_API_KEY="sk-ant-api03-your-key"

# Cloudinary (Image Storage)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Pusher (Real-time)
PUSHER_APP_ID="your-app-id"
PUSHER_KEY="your-key"
PUSHER_SECRET="your-secret"
PUSHER_CLUSTER="mt1"
NEXT_PUBLIC_PUSHER_KEY="your-key"
NEXT_PUBLIC_PUSHER_CLUSTER="mt1"
```

**Get API Keys:**
- **PostgreSQL:** [Supabase](https://supabase.com) (recommended) or [Railway](https://railway.app)
- **Claude API:** [Anthropic Console](https://console.anthropic.com)
- **Cloudinary:** [Cloudinary.com](https://cloudinary.com)
- **Pusher:** [Pusher.com](https://pusher.com)

---

## 📊 Database Schema

**15 Models:**
- Agency, User, Project, ProjectUser
- BudgetSection, BudgetLineItem, StaffingItem
- PortalLink, ChangeLog, ValidationRule
- **AIBudgetAnalysis**, **AILearningData** (AI features)

**Key Features:**
- Multi-tenant isolation
- Hierarchical budget structure
- Formula dependencies tracking
- Complete audit logging
- AI analysis storage

View schema: `prisma/schema.prisma`

---

## 🎨 Demo Credentials

After running `npm run db:seed`:

```
Email: demo@eventbudget.pro
Password: demo123
```

**Sample Budget:** TikTok LIVE FEST 2025 ($8.5M event)

---

## 📋 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:seed      # Load seed data
npm run db:studio    # Open Prisma Studio
```

---

## 🗓️ Build Roadmap

### Phase 1: Core Platform (Weeks 1-8)
- ✅ **Week 1:** Foundation, Schema, Auth (90% complete)
- ⏳ **Week 2:** tRPC API Layer
- ⏳ **Week 3-4:** Excel-like Spreadsheet UI
- ⏳ **Week 5-6:** Formulas + Real-time
- ⏳ **Week 7-8:** Client Portal + Exports

### Phase 2: AI Intelligence (Weeks 9-18)
- ⏳ **Week 9-10:** AI Foundation (Claude SDK)
- ⏳ **Week 11-12:** Visual Analysis (Image → Budget)
- ⏳ **Week 13-14:** Conversational Assistant
- ⏳ **Week 15-16:** Budget Intelligence & Learning
- ⏳ **Week 17-18:** Integration & Polish

**Current Status:** Week 1 - 90% Complete ✅

---

## 🤖 AI Features (Claude Sonnet 4.5)

### Visual Budget Analysis
Upload event concept renders and get instant budget breakdowns:
- Scene understanding (capacity, complexity, elements)
- Line-by-line cost estimates with ranges
- Market rate comparisons
- Risk factor identification

### Conversational Assistant
Natural language budget estimation:
```
User: "What would an after party for 600 people cost in Las Vegas?"
AI: [Generates detailed $584K-$796K budget with optimization options]
```

### Cost Validation
Automatic budget analysis:
- Flags items outside market rates
- Detects missing categories
- Identifies optimization opportunities
- Calculates potential savings

### Historical Learning
Improves over time:
- Learns from completed projects
- Provides predictions based on past events
- Tracks actual vs estimated costs
- Builds agency-specific knowledge base

**Model:** `claude-sonnet-4-5-20250929`

---

## 📖 Documentation

**Project Docs:**
- [BUILD_PROGRESS.md](./BUILD_PROGRESS.md) - Detailed build status
- [EventBudget_Pro_HYBRID_BUILD.md](../event-budget-app-files/) - Complete implementation guide
- [EventBudget_Pro_AI_Assistant.md](../event-budget-app-files/) - AI features specification

**External:**
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [tRPC Documentation](https://trpc.io/docs)
- [Anthropic API Documentation](https://docs.anthropic.com)

---

## 🐛 Known Issues

1. **Database not connected** - Requires PostgreSQL setup
2. **Image hosting warning** - Using deprecated config (non-critical)

---

## 🤝 Contributing

This is a private development project. For questions or issues, contact the development team.

---

## 📄 License

ISC

---

## 🙏 Acknowledgments

**Built with:**
- Next.js by Vercel
- Prisma by Prisma Data
- Claude by Anthropic
- TanStack by Tanner Linsley
- And many other amazing open-source projects

**Inspired by:**
- Real-world event budget management challenges
- The need for better tools than Excel spreadsheets
- AI's potential to revolutionize cost estimation

---

## 📞 Support

**Development Team:**
- GitHub: [@jaie-rio](https://github.com/jaie-rio)
- Project: [event-budget-app](https://github.com/jaie-rio/event-budget-app)

**For Users:**
- See BUILD_PROGRESS.md for detailed status
- Check documentation files for implementation details
- Demo available at http://localhost:3000 after setup

---

**Status:** 🟢 Active Development
**Version:** 0.1.0 (Week 1 Foundation)
**Last Updated:** November 9, 2025

Built with ❤️ and Claude Sonnet 4.5
