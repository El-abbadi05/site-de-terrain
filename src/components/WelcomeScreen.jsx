import React, { useState } from 'react';

const WelcomeScreen = ({ onStart }) => {
  const [isShooting, setIsShooting] = useState(false);

  const handleStart = () => {
    setIsShooting(true);
    
    // L'animation du tir dure 1 seconde
    // À 800ms, on déclenche la disparition de l'écran d'accueil
    setTimeout(() => {
      onStart();
    }, 800);
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 transition-opacity duration-1000 ${
        isShooting ? 'pointer-events-none' : ''
      }`}
      // Au lieu de faire glisser l'écran vers le haut, on fait un fade-out (opacité 0)
      // pour qu'on puisse voir le filet apparaître derrière le ballon
      style={{ opacity: isShooting ? 0 : 1 }}
    >
      {/* CSS pour l'animation de tir personnalisée */}
      <style>{`
        @keyframes shootGoal {
          0% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            top: 35%; /* Position initiale (milieu un peu haut) */
          }
          50% {
             top: 25%; /* Le ballon monte un peu (lobe) */
             transform: translate(-50%, -50%) scale(0.8) rotate(360deg);
          }
          100% {
            transform: translate(-50%, -50%) scale(0.4) rotate(720deg);
            top: 22%; /* Position finale approximative du filet dans App.js */
            opacity: 0; /* Il disparaît DANS le filet */
          }
        }
        
        .ball-shooting {
          position: fixed !important;
          left: 50%;
          top: 35%;
          z-index: 200; /* Au-dessus de tout */
          animation: shootGoal 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>

      {/* Image de fond avec overlay */}
      <div className="absolute inset-0 z-0 transition-transform duration-1000 transform scale-105">
        <img 
          src="https://wallpapercave.com/wp/wp6416543.jpg"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-emerald-900/30"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
        
        {/* LE BALLON MAGIQUE */}
        <div className="h-32 mb-4 relative">
             <span 
               className={`text-8xl inline-block filter drop-shadow-[0_0_15px_rgba(16,185,129,0.5)] ${
                 isShooting ? 'ball-shooting' : 'animate-bounce'
               }`}
             >
               ⚽
             </span>
        </div>

        {/* Le reste du contenu disparaît un peu plus vite quand on tire */}
        <div className={`transition-all duration-500 ${isShooting ? 'opacity-0 scale-95' : 'opacity-100'}`}>
            {/* Titre Principal */}
            <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter text-white drop-shadow-2xl">
              KOOORA
            </h1>

            {/* Ligne de décoration */}
            <div className="w-24 h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full mb-8"></div>

            {/* Phrase de motivation */}
            <div className="space-y-4 mb-16">
              <p className="text-2xl md:text-4xl font-light text-slate-200">
                Plus qu'un terrain. <span className="text-emerald-400 font-bold">Votre arène.</span>
              </p>
            </div>

            {/* Bouton d'action */}
            <button
              onClick={handleStart}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-slate-900 focus:outline-none ring-offset-2 focus:ring-2 ring-emerald-400 cursor-pointer"
            >
              <span className="absolute w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-200"></span>
              <span className="relative text-xl flex items-center gap-3">
                TIRER ET ENTRER
                <svg 
                  className="w-6 h-6 transform transition-transform group-hover:translate-x-2" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;