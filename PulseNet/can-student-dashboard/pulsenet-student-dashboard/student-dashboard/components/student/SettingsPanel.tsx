export default function SettingsPanel() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Settings</div>
      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <div>Theme: Ambient AI Workspace</div>
        <div>Attention sensitivity: Medium</div>
        <div>Break reminder: Every 25 minutes</div>
        <div>Sensor sync: Enabled</div>
      </div>
    </div>
  );
}
