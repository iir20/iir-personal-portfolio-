interface AdminPanelProps {
  accentColor?: "green" | "cyan" | "purple" | "amber";
  onBackToApp?: () => void;
}

export default function AdminPanel({ onBackToApp }: AdminPanelProps) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-20 text-slate-100">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-300">Admin disabled</p>
      <h1 className="mt-3 text-3xl font-bold text-white">This static portfolio has no admin login.</h1>
      <p className="mt-4 leading-7 text-slate-300">
        A public frontend cannot securely hide an admin password or API key. Content is updated through the GitHub
        repository instead.
      </p>
      {onBackToApp ? (
        <button
          type="button"
          onClick={onBackToApp}
          className="mt-6 rounded-full bg-cyan-300 px-5 py-3 font-bold text-slate-950"
        >
          Back to portfolio
        </button>
      ) : null}
    </main>
  );
}
