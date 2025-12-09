import React, { useState } from 'react';
import { TIME_SLOTS } from '../data/terrains';

const BookingForm = ({ selectedTerrain, reservations, onBookingSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const isTimeSlotAvailable = (terrainId, date, time) => {
    return !reservations.some(
      res => res.terrainId === terrainId && res.date === date && res.time === time
    );
  };

  const handleSubmit = () => {
    if (!selectedTerrain || !formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    if (!isTimeSlotAvailable(selectedTerrain.id, formData.date, formData.time)) {
      alert('Ce créneau horaire est déjà réservé');
      return;
    }

    const newReservation = {
      id: Date.now(),
      terrainId: selectedTerrain.id,
      terrainName: selectedTerrain.name,
      ...formData
    };

    onBookingSuccess(newReservation);
    setShowSuccess(true);
    setFormData({ name: '', phone: '', date: '', time: '' });
    
    setTimeout(() => setShowSuccess(false), 5000);
  };

  if (!selectedTerrain) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-12 text-center border border-slate-700">
        <div className="text-8xl mb-6">👥</div>
        <p className="text-slate-400 text-lg">Sélectionnez un terrain pour commencer votre réservation</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 shadow-2xl">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">{selectedTerrain.name}</h3>
        <p className="text-emerald-400 text-xl font-semibold">{selectedTerrain.price} DH / heure</p>
      </div>

      {showSuccess && (
        <div className="mb-6 bg-emerald-500/20 border border-emerald-500 rounded-xl p-4 flex items-center space-x-3 animate-pulse">
          <span className="text-3xl">✅</span>
          <span className="text-emerald-300 font-semibold">Réservation confirmée avec succès!</span>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            <span className="text-xl mr-2">👤</span>
            Nom complet
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
            placeholder="Votre nom"
          />
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            <span className="text-xl mr-2">📱</span>
            Téléphone
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
            placeholder="06XXXXXXXX"
          />
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            <span className="text-xl mr-2">📅</span>
            Date
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            min={new Date().toISOString().split('T')[0]}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-slate-300 font-semibold mb-2">
            <span className="text-xl mr-2">🕐</span>
            Heure
          </label>
          <div className="grid grid-cols-4 gap-3">
            {TIME_SLOTS.map((time) => {
              const available = isTimeSlotAvailable(selectedTerrain.id, formData.date, time);
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => available && setFormData({...formData, time})}
                  disabled={!available}
                  className={`py-3 rounded-xl font-semibold transition-all duration-300 ${
                    formData.time === time
                      ? 'bg-emerald-500 text-white transform scale-105 shadow-lg'
                      : available
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      : 'bg-slate-900 text-slate-600 cursor-not-allowed opacity-50'
                  }`}
                >
                  {time}
                  {!available && <span className="ml-1">❌</span>}
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50"
        >
          Confirmer la réservation
        </button>
      </div>
    </div>
  );
};

export default BookingForm;