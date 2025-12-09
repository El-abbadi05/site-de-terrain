import React from 'react';

const IntroSection = () => {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      
      {/* --- FOND DECORATIF (Lignes Tactiques) --- */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
        <div className="absolute w-96 h-96 border border-white/20 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* EN-TÊTE */}
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-2 block">
            Pourquoi choisir Kooora ?
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Passez au <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Niveau Pro</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Nous ne louons pas seulement des terrains. Nous offrons les conditions de jeu des plus grands stades européens.
          </p>
        </div>

        {/* --- GRID BENTO (Le cœur du design) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* CARTE 1: GRANDE IMAGE (Focus Qualité) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2070&auto=format&fit=crop" 
              alt="Terrain Synthétique" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <div className="flex items-center gap-2 mb-2 text-emerald-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span className="font-bold text-sm tracking-wider">CERTIFIÉ FIFA QUALITY</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Pelouse Synthétique Dernière Génération</h3>
              <p className="text-slate-300 text-sm">Amorti parfait, rebond réaliste et adhérence optimale pour prévenir les blessures.</p>
            </div>
          </div>

          {/* CARTE 2: STATISTIQUES (Style Dashboard) */}
          <div className="md:col-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group hover:border-emerald-500/50 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            
            <div className="space-y-8">
              <div>
                <div className="text-4xl font-black text-white mb-1">12</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Terrains Premium</div>
              </div>
              <div className="w-full h-px bg-slate-800"></div>
              <div>
                <div className="text-4xl font-black text-white mb-1">24/7</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Disponibilité</div>
              </div>
              <div className="w-full h-px bg-slate-800"></div>
              <div>
                <div className="text-4xl font-black text-white mb-1">5★</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Avis Joueurs</div>
              </div>
            </div>
          </div>

          {/* CARTE 3: ÉCLAIRAGE (Image sombre) */}
          <div className="md:col-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden group min-h-[250px]">
             <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 z-0"></div>
             <div className="relative z-10">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-4 text-yellow-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Éclairage LED Pro</h3>
                <p className="text-slate-400 text-sm">Visibilité parfaite pour vos matchs nocturnes, sans éblouissement.</p>
             </div>
             {/* Effet Spotlight au survol */}
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          {/* CARTE 4: CALL TO ACTION (Large) */}
          <div className="md:col-span-2 bg-gradient-to-r from-emerald-900 to-slate-900 border border-emerald-900/50 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
             {/* Motif de fond filet */}
             <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
             
             <div className="relative z-10 mb-6 md:mb-0">
                <h3 className="text-2xl font-bold text-white mb-2">Prêt pour le coup d'envoi ?</h3>
                <p className="text-emerald-200/80">Rejoignez la plus grande communauté de football à Fès.</p>
             </div>
             
             <div className="relative z-10 flex gap-4">
                <div className="flex -space-x-4">
                  <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=33" alt="Player" />
                  <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=12" alt="Player" />
                  <img className="w-10 h-10 rounded-full border-2 border-slate-900" src="https://i.pravatar.cc/100?img=59" alt="Player" />
                  <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-700 text-white flex items-center justify-center text-xs font-bold">+500</div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IntroSection;