import FloatingChat from './components/FloatingChat'

// Page d'exemple (sera remplacée par les vraies pages de l'app)
function DashboardPlaceholder() {
  return (
    <div className="min-h-screen hex-grid flex flex-col">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-green-500/4 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-violet-500/4 rounded-full blur-3xl" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/5"
        style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk' }}>
            Recolty
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-violet-600/40 border border-violet-500/30 flex items-center justify-center text-xs text-violet-300 font-bold">
            A
          </div>
          <span className="text-sm text-slate-400">Ahmed</span>
        </div>
      </nav>

      {/* Content */}
      <main className="relative z-10 flex-1 p-6 max-w-5xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk' }}>
            Bonjour, <span className="text-green-400">Ahmed</span> 👋
          </h1>
          <p className="text-slate-500 text-sm">Voici un aperçu de votre exploitation</p>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Revenus', value: '12 400 DT', icon: '📈', color: 'green' },
            { label: 'Dépenses', value: '5 200 DT', icon: '📉', color: 'red' },
            { label: 'Employés', value: '8 actifs', icon: '👷', color: 'violet' },
            { label: 'Projets', value: '3 en cours', icon: '🌱', color: 'emerald' },
          ].map(k => (
            <div key={k.label} className="glass rounded-2xl p-4">
              <div className="text-2xl mb-2">{k.icon}</div>
              <div className="text-lg font-bold text-white">{k.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Projets */}
        <div className="glass rounded-2xl p-5 mb-4">
          <h2 className="text-sm font-semibold text-slate-300 mb-4">Projets actifs</h2>
          <div className="space-y-3">
            {[
              { name: 'Tomates Serre 2026', culture: 'Tomate', surface: '2.5 ha', status: 'actif' },
              { name: 'Olivier Nord', culture: 'Olive', surface: '5 ha', status: 'actif' },
              { name: 'Blé Printemps', culture: 'Blé', surface: '8 ha', status: 'en_pause' },
            ].map(p => (
              <div key={p.name} className="flex items-center justify-between py-2.5 px-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-400/10 border border-green-400/15 flex items-center justify-center text-sm">🌿</div>
                  <div>
                    <div className="text-sm text-white font-medium">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.culture} · {p.surface}</div>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium
                  ${p.status === 'actif' ? 'bg-green-400/10 text-green-400 border border-green-400/20' : 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20'}`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-slate-700 mt-8">
          💡 Cliquez sur le bouton vert en bas à droite pour parler à votre assistant IA
        </p>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <>
      <DashboardPlaceholder />
      {/* Widget IA flottant — visible sur toutes les pages */}
      <FloatingChat />
    </>
  )
}
