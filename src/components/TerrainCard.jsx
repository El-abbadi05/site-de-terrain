import React from 'react';

const TerrainCard = ({ terrain, onSelect, isSelected }) => {
  
  // Fonction qui gère le clic sur "Réserver"
  const handleReservation = (e) => {
    e.stopPropagation(); // Empêche le clic de se propager au reste de la carte
    onSelect(terrain);   // 1. Sélectionne le terrain (remplit le formulaire automatiquement)
    
    // 2. Trouve le formulaire et descend vers lui
    const formSection = document.getElementById('reservation-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      onClick={() => onSelect(terrain)}
      className={`relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 ${
        isSelected ? 'ring-4 ring-emerald-400 shadow-2xl shadow-emerald-500/50' : 'hover:shadow-2xl'
      }`}
    >
      {/* ... (Le reste du code de l'image et du header reste identique) ... */}
      
      <div className="relative h-64 overflow-hidden">
         <img src={terrain.image} alt={terrain.name} className="w-full h-full object-cover" />
         {/* ... badges ... */}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-900 to-transparent">
        <h3 className="text-xl font-bold text-white mb-2">{terrain.name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-emerald-400">{terrain.price} DH/h</span>
          
          {/* C'EST ICI QUE LE BOUTON EST MODIFIÉ */}
          <button 
            onClick={handleReservation}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Réserver
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default TerrainCard;