# 🎯 ATS & Student Resume Auditor Engine

A **production-grade Applicant Tracking System** with integrated **AI-powered Resume Optimizer**. Built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

### For Recruiters 👔
- **Job Management Matrix** - Sortable table of all openings with department tags and applicant counts
- **Kanban Pipeline** - Visual 5-stage hiring pipeline with drag-and-drop support
- **Candidate Profiles** - Complete profiles with contact info, skills, experience, and action audit trail
- **Real-time Tracking** - Move candidates between stages with automatic status logging

### For Students 🎓
- **Resume Upload** - Professional drag-and-drop file interface
- **AI Scoring** - Comprehensive score breakdown across 4 weighted categories (100 points total)
- **Gap Analysis** - Compare resume against job descriptions to find missing keywords
- **Bullet Optimizer** - Transform weak bullet points using the proven X-Y-Z formula

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Routes
- `/` - Home page with feature overview
- `/ats` - Recruiter dashboard (job + candidate management)
- `/resume-checker` - Student resume auditor

## 📊 What's Included

✅ **100% TypeScript** - Full type safety, no `any` types
✅ **10+ Components** - Modular, reusable React components  
✅ **2 Custom Hooks** - State management for ATS and Resume checking
✅ **Complete Types** - 15+ interfaces for all domain entities
✅ **Seed Data** - 3 jobs, 5 candidates, 1 sample resume (pre-populated)
✅ **Professional Design** - Dark theme with emerald green accents
✅ **Production Ready** - Zero compilation errors, fully documented

## 📁 Project Structure

```
src/
├── app/              # Next.js pages and layouts
├── components/       # React components (shared, ATS, resume-checker)
├── hooks/           # Custom React hooks (useATS, useResumeChecker)
├── types/           # TypeScript definitions
├── data/            # Seed data and fixtures
└── lib/             # Utility functions
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI**: [React 19](https://react.dev/)
- **Runtime**: Node.js 18+

## 🎨 Design System

Professional dark theme with emerald green accents (inspired by Linear, Vercel, Stripe):
- Deep slate backgrounds with crisp borders
- Off-white text for maximum readability
- Emerald green for success states and primary actions
- Smooth animations and hover effects
- Fully responsive across all devices

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Comprehensive technical documentation
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Feature overview and setup guide
- **Code Comments** - Every component and hook is documented with JSDoc

## 🚢 Deployment

### Build for Production
```bash
npm run build
npm run start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel deploy
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Built with enterprise-grade architecture and production-ready code.**

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
