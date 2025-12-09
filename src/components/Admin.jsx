import React from 'react';

const Admin = ({ reservations, onDeleteReservation }) => {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700">
      <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
        <span className="text-4xl mr-3">🎫</span>
        Tableau de bord Admin
      </h2>

      {reservations.length === 0 ? (
        <p className="text-slate-400 text-center py-12">Aucune réservation pour le moment</p>
      ) : (
        <div className="space-y-4">
          {reservations.map((res) => (
            <div key={res.id} className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-emerald-500 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-emerald-400">{res.terrainName}</h3>
                  <div className="text-slate-300 space-y-1">
                    <p><span className="mr-2">👤</span>{res.name}</p>
                    <p><span className="mr-2">📱</span>{res.phone}</p>
                    <p><span className="mr-2">📅</span>{res.date}</p>
                    <p><span className="mr-2">🕐</span>{res.time}</p>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteReservation(res.id)}
                  className="bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white px-4 py-2 rounded-lg transition-all duration-300 font-semibold"
                >
                  Annuler
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Admin;