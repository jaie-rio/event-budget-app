export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-12">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            🎯 EventBudget Pro
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            AI-Powered Event Budget Management
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-semibold text-lg mb-2">Excel-Like Interface</h3>
              <p className="text-sm text-gray-600">
                Familiar spreadsheet UI with formulas, dependencies, and real-time validation
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="font-semibold text-lg mb-2">AI Budget Assistant</h3>
              <p className="text-sm text-gray-600">
                Claude Sonnet 4.5 analyzes concepts, estimates costs, and optimizes budgets
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="font-semibold text-lg mb-2">Real-Time Collaboration</h3>
              <p className="text-sm text-gray-600">
                Multi-user editing, audit trails, and client portal access
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              🚀 Build Status
            </h2>

            <div className="bg-gray-50 p-6 rounded-lg text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>Next.js 16 + TypeScript + Tailwind CSS</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>Prisma ORM + PostgreSQL Database Schema</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>tRPC API Layer + TanStack Query</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>Anthropic Claude Sonnet 4.5 SDK</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>TikTok LIVE FEST Budget Seed Data Ready</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>NextAuth Authentication System</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✅</span>
                  <span>Login Page with Demo Credentials</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 text-xl">⏳</span>
                  <span>Budget Spreadsheet UI (Pending)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 text-xl">⏳</span>
                  <span>AI Assistant Panel (Pending)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">📋 Next Steps</h3>
              <ol className="text-left space-y-2 text-sm">
                <li>1. Set up PostgreSQL database and update DATABASE_URL in .env.local</li>
                <li>2. Run: <code className="bg-white px-2 py-1 rounded">npm run db:push</code> to create tables</li>
                <li>3. Run: <code className="bg-white px-2 py-1 rounded">npm run db:seed</code> to load TikTok budget</li>
                <li>4. Visit: <a href="/login" className="text-blue-600 hover:underline">/login</a> to test authentication</li>
                <li>5. Continue with tRPC API and spreadsheet UI</li>
              </ol>
            </div>

            <div className="mt-6 flex gap-4 justify-center">
              <a
                href="/login"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Try Login Page →
              </a>
              <a
                href="https://github.com/jaie-rio/event-budget-app"
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <p>
                <strong>18-Week Build Plan:</strong> Core Platform (8 weeks) + AI Intelligence (10 weeks)
              </p>
              <p className="mt-2">
                Powered by Claude Sonnet 4.5 for visual analysis, cost estimation, and budget optimization
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
