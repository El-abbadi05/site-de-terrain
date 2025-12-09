import React, { useState } from 'react';
import Navbar from './components/Navbar';
import TerrainCard from './components/TerrainCard';
import BookingForm from './components/BookingForm';
import Admin from './components/Admin';
import IntroSection from './components/IntroSection';
import WelcomeScreen from './components/WelcomeScreen'; // <--- 1. IMPORT DU NOUVEAU COMPOSANT
import { TERRAINS_DATA } from './data/terrains';

const App = () => {
  // --- 2. NOUVEL ÉTAT POUR L'INTRO ---
  const [showWelcome, setShowWelcome] = useState(true);

  const [selectedTerrain, setSelectedTerrain] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');

  const scrollToSection = (section) => {
    const targetId = section === 'réservation' ? 'reservation' : section;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSuccess = (newReservation) => {
    setReservations([...reservations, newReservation]);
  };

  const handleDeleteReservation = (id) => {
    setReservations(reservations.filter(res => res.id !== id));
  };

  const filteredTerrains = activeFilter === 'all' 
    ? TERRAINS_DATA 
    : TERRAINS_DATA.filter(t => t.type === activeFilter);

  return (
    <div className="min-h-screen bg-slate-950">
      
      {/* --- 3. AFFICHAGE CONDITIONNEL --- */}
      {showWelcome && (
        <WelcomeScreen onStart={() => setShowWelcome(false)} />
      )}

      {/* Le reste du site est caché derrière le WelcomeScreen au début, 
          mais on le laisse rendu pour que ce soit fluide quand l'intro part */}
      
      <Navbar scrollToSection={scrollToSection} />

      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* ... (Garde tout le code de ta section Hero identique à avant) ... */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-slate-900 to-cyan-900/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)'
        }}></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8 animate-bounce">
            <span className="text-9xl">🥅</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-pulse">
            kooora
          </h1>
          <p className="text-2xl md:text-3xl text-slate-300 mb-12 font-light">
            Réservez votre terrain de football synthétique en quelques clics
          </p>
          <button
            onClick={() => scrollToSection('reservation')} 
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-bold px-12 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-emerald-500/50"
          >
            Réserver Maintenant
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-transparent rounded-full"></div>
        </div>
      </section>

      <IntroSection />

      <section id="reservation" className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 text-white">Nos Terrains</h2>
          <p className="text-center text-slate-400 mb-12 text-lg">Choisissez parmi nos 12 terrains synthétiques premium</p>

          <div className="flex justify-center space-x-4 mb-12">
            {['all', '5v5', '6v6'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {filter === 'all' ? 'Tous' : filter}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredTerrains.map((terrain) => (
              <TerrainCard
                key={terrain.id}
                terrain={terrain}
                onSelect={setSelectedTerrain}
                isSelected={selectedTerrain?.id === terrain.id}
              />
            ))}
          </div>

          <div id="reservation-form" className="max-w-2xl mx-auto pt-8">
            <BookingForm
              selectedTerrain={selectedTerrain}
              reservations={reservations}
              onBookingSuccess={handleBookingSuccess}
            />
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-4 bg-slate-960">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-white">Contactez-nous</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-center border border-slate-700 hover:border-emerald-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-8xl mb-4">📍</div>
              <h3 className="text-xl font-bold text-white mb-2">Adresse</h3>
              <p className="text-slate-400">Fès, Maroc</p>
            </div>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-center border border-slate-700 hover:border-emerald-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-8xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-white mb-2">Téléphone</h3>
              <p className="text-slate-400">+212 691095865</p>
              <p className="text-slate-400">+212 644938527</p>
            </div>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-center border border-slate-700 hover:border-emerald-500 transition-all duration-300 transform hover:scale-105">
              <div className="text-8xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-slate-400">mohammed.elabbadi@usmba.ac.ma</p>
              <p className="text-slate-400">othman.elmghari@usmba.ac.ma</p>
            </div>
          </div>
        </div>
      </section>

      <section id="admin" className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <Admin reservations={reservations} onDeleteReservation={handleDeleteReservation} />
        </div>
      </section>

      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <span className="text-4xl">⚽</span>
            <h3 className="text-2xl font-bold text-white">kooora</h3>
          </div>
          <p className="text-slate-400 mb-6">Votre destination premium pour le football synthétique à Fès</p>
          <p className="text-slate-600 text-sm">© 2025 kooora. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default App; 