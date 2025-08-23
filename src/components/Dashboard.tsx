import React, { useState } from 'react';
import { MOCK_LAPTOPS } from '../constants';
import { Laptop } from '../types';
import RemoteControl from './RemoteControl';
import SmartCommander from './SmartCommander';

const StatusIndicator: React.FC<{ status: Laptop['status'] }> = ({ status }) => {
  const baseClasses = "w-3 h-3 rounded-full mr-2";
  let colorClass = "bg-gray-500";
  if (status === 'Online') colorClass = "bg-green-500 animate-pulse";
  if (status === 'Offline') colorClass = "bg-red-500";
  if (status === 'Sleeping') colorClass = "bg-yellow-500";

  return <div className={`${baseClasses} ${colorClass}`}></div>;
};

const LaptopCard: React.FC<{ laptop: Laptop; onSelect: () => void; isSelected: boolean }> = ({ laptop, onSelect, isSelected }) => (
  <div
    onClick={onSelect}
    className={`p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${isSelected ? 'bg-gray-700 border-cyan-500 shadow-lg shadow-cyan-500/20' : 'bg-gray-800 border-gray-700 hover:border-gray-600'}`}
  >
    <img src={laptop.imageUrl} alt={laptop.name} className="w-full h-32 object-cover rounded-lg mb-3"/>
    <h3 className="font-bold text-lg text-white">{laptop.name}</h3>
    <p className="text-sm text-gray-400">{laptop.os}</p>
    <div className="flex items-center mt-2 text-sm text-gray-300">
      <StatusIndicator status={laptop.status} />
      {laptop.status}
    </div>
  </div>
);

interface DashboardProps {
  apiKey: string | null;
  onApiKeyChange: (key: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ apiKey, onApiKeyChange }) => {
  const [selectedLaptop, setSelectedLaptop] = useState<Laptop | null>(MOCK_LAPTOPS[0]);
  const [localApiKey, setLocalApiKey] = useState(apiKey || '');
  const [showApiMessage, setShowApiMessage] = useState(false);

  const handleSaveApiKey = () => {
    onApiKeyChange(localApiKey);
    setShowApiMessage(true);
    setTimeout(() => setShowApiMessage(false), 3000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-8">
      <header className="text-center">
        <h1 className="text-5xl font-bold text-cyan-400">HABU</h1>
        <p className="text-gray-400 mt-2">Remote Control Dashboard</p>
      </header>

      <section className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-semibold mb-4 text-gray-300">Settings</h2>
        <div className="flex items-center gap-4">
          <input
            type="password"
            value={localApiKey}
            onChange={(e) => setLocalApiKey(e.target.value)}
            placeholder="Enter your Gemini API Key"
            className="flex-grow px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
          />
          <button
            onClick={handleSaveApiKey}
            className="py-3 px-6 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-white font-semibold transition duration-200 shadow-md"
          >
            Save
          </button>
        </div>
        {showApiMessage && <p className="text-green-400 text-sm mt-2">API Key saved!</p>}
         {!apiKey && (
          <p className="text-yellow-400 text-sm mt-2">
            A Gemini API key is required for the Smart Commander AI features to work.
          </p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-gray-300">Select a Device</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_LAPTOPS.map(laptop => (
            <LaptopCard
              key={laptop.id}
              laptop={laptop}
              isSelected={selectedLaptop?.id === laptop.id}
              onSelect={() => setSelectedLaptop(laptop)}
            />
          ))}
        </div>
      </section>

      {selectedLaptop ? (
         <section className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 text-white">
                Control Panel: <span className="text-cyan-400">{selectedLaptop.name}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <RemoteControl selectedLaptop={selectedLaptop} />
                <SmartCommander selectedLaptop={selectedLaptop} apiKey={apiKey} />
            </div>
        </section>
      ) : (
        <div className="text-center py-16 bg-gray-800 rounded-2xl">
          <p className="text-gray-400">Please select a laptop to begin controlling.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
