export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            AI Refund Pilot
          </h1>

          <p className="text-sm text-slate-500">
            AI-powered Refund Decision Assistant
          </p>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          Demo
        </span>
      </div>
    </header>
  );
}