import React, { useState } from 'react';
import { Laptop } from '../types';
import { PowerIcon, RefreshCwIcon, MoonIcon, LockIcon, GlobeIcon, TerminalIcon } from './icons';

interface RemoteControlProps {
  selectedLaptop: Laptop;
}

interface Action {
  name: string;
  icon: React.ReactNode;
  color: string;
  command: string;
}

const actions: Action[] = [
  { name: 'Shutdown', icon: <PowerIcon />, color: 'red', command: 'shutdown /s /t 0' },
  { name: 'Restart', icon: <RefreshCwIcon />, color: 'orange', command: 'shutdown /r /t 0' },
  { name: 'Sleep', icon: <MoonIcon />, color: 'blue', command: 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0' },
  { name: 'Lock', icon: <LockIcon />, color: 'purple', command: 'rundll32.exe user32.dll,LockWorkStation' },
  { name: 'Open Browser', icon: <GlobeIcon />, color: 'green', command: 'start chrome' },
  { name: 'Open Terminal', icon: <TerminalIcon />, color: 'gray', command: 'start cmd' },
];

const ActionButton: React.FC<{ action: Action; onClick: (command: string, name: string) => void }> = ({ action, onClick }) => {
  const colorClasses = {
    red: 'bg-red-500/20 hover:bg-red-500/30 text-red-400',
    orange: 'bg-orange-500/20 hover:bg-orange-500/30 text-orange-400',
    blue: 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400',
    purple: 'bg-purple-500/20 hover:bg-purple-500/30 text-purple-400',
    green: 'bg-green-500/20 hover:bg-green-500/30 text-green-400',
    gray: 'bg-gray-500/20 hover:bg-gray-500/30 text-gray-300',
  };

  return (
    <button
      onClick={() => onClick(action.command, action.name)}
      className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-200 aspect-square ${colorClasses[action.color as keyof typeof colorClasses]}`}
    >
      <div className="mb-2">{action.icon}</div>
      <span className="font-semibold text-sm">{action.name}</span>
    </button>
  );
};


const RemoteControl: React.FC<RemoteControlProps> = ({ selectedLaptop }) => {
  const [feedback, setFeedback] = useState<string>('');

  const handleActionClick = (command: string, name: string) => {
    console.log(`Sending command "${command}" to ${selectedLaptop.name}`);
    setFeedback(`'${name}' command sent to ${selectedLaptop.name}.`);
    setTimeout(() => setFeedback(''), 3000); // Clear feedback after 3 seconds
  };

  return (
    <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-300">Standard Controls</h3>
        <div className="grid grid-cols-3 gap-4">
            {actions.map(action => (
                <ActionButton key={action.name} action={action} onClick={handleActionClick} />
            ))}
        </div>
        {feedback && (
            <div className="mt-4 p-3 bg-cyan-900/50 text-cyan-300 text-sm rounded-lg text-center transition-opacity duration-300">
                {feedback}
            </div>
        )}
    </div>
  );
};

export default RemoteControl;
