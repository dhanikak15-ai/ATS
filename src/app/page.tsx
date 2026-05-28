/**
 * Home Page - Landing/Navigation Hub
 * 
 * Entry point to the ATS system. Provides navigation to:
 * - ATS Dashboard (for recruiters)
 * - Resume Checker (for students)
 * Features: professional design, feature highlights, call-to-action buttons
 */

'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900">ATS Auditor</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors">
                Documentation
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-grow flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-950 leading-tight">
              Professional Hiring Made
              <br />
              <span className="text-emerald-600">
                Simple & Intelligent
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Enterprise-grade ATS system with AI-powered resume optimization. Built for recruiters who care about quality hiring and students who want to stand out.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/ats"
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-green-500/20"
            >
              Recruiter Dashboard
            </Link>
            <Link
              href="/resume-checker"
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 font-semibold rounded-lg border border-slate-300 hover:border-emerald-500 transition-all shadow-sm"
            >
              Resume Auditor
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-slate-950 mb-12 text-center">
            Powerful Features Built In
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Intelligent Job Matrix
              </h4>
              <p className="text-slate-600">
                Sortable table view with department tags, applicant counts, and inline status controls
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Kanban Pipeline
              </h4>
              <p className="text-slate-600">
                Visual 5-stage pipeline with drag-drop support and real-time candidate tracking
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👤</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Candidate Details
              </h4>
              <p className="text-slate-600">
                Comprehensive profiles with action history, notes, and resume inspection
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Resume Scoring
              </h4>
              <p className="text-slate-600">
                AI-powered analysis with radial score and 4-category breakdown (100 points total)
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Gap Analyzer
              </h4>
              <p className="text-slate-600">
                Compare resume against job descriptions to identify missing keywords
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Bullet Optimizer
              </h4>
              <p className="text-slate-600">
                Transform weak bullets using proven X-Y-Z formula for maximum impact
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-8 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-semibold text-slate-900 mb-4">Product</h5>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link href="/ats" className="hover:text-slate-900 transition-colors">
                    ATS Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/resume-checker" className="hover:text-slate-900 transition-colors">
                    Resume Checker
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-slate-900 mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    API Reference
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-slate-900 mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-slate-900 mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-900 transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 flex items-center justify-between text-sm text-slate-500">
            <p>&copy; 2026 ATS Auditor. All rights reserved.</p>
            <p>Built with Next.js, TypeScript & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
