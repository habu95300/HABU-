import React, { useState, useCallback } from 'react';
import { Laptop } from '../types';
import { generateScriptFromPrompt } from '../services/geminiService';
import { SendIcon, SparklesIcon } from './icons';

interface SmartCommanderProps {
  selectedLaptop: Laptop;
  apiKey: string | null;
}

const SmartCommander: React.FC<SmartCommanderProps> = ({ selectedLaptop, apiKey }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedScript, setGeneratedScript] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setGeneratedScript('');
    setFeedback('');

    const script = await generateScriptFromPrompt(prompt, selectedLaptop.os, apiKey);

    setGeneratedScript(script);
    setIsLoading(false);

    // Simulate sending the script
    console.log(`Sending generated script "${script}" to ${selectedLaptop.name}`);
    setFeedback(`Script executed on ${selectedLaptop.name}.`);
    setTimeout(() => setFeedback(''), 4000);
    setPrompt('');

  }, [prompt, isLoading, selectedLaptop, apiKey]);

  return (
    <div className="space-y-4 flex flex-col h-full">
      <h3 className="text-xl font-semibold text-gray-300 flex items-center">
        <SparklesIcon className="w-5 h-5 mr-2 text-cyan-400" />
        Smart Commander (AI)
      </h3>
      <p className="text-sm text-gray-400">
        Describe what you want to do in plain language. HABU's AI will generate and run the command.
      </p>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={`e.g., "delete all .tmp files in downloads"`}
          className="flex-grow px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="p-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-white font-semibold transition duration-200 shadow-md disabled:bg-gray-600 disabled:cursor-not-allowed"
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? (
            <div className="w-6 h-6 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
          ) : (
            <SendIcon className="w-6 h-6" />
          )}
        </button>
      </form>

      <div className="flex-grow bg-black/30 rounded-lg p-4 font-mono text-sm min-h-[100px]">
        <div className="text-gray-500">> Output Log</div>
        {generatedScript && (
          <div className="mt-2">
            <p className="text-yellow-400">
              <span className="text-gray-400">Generated:</span> {generatedScript}
            </p>
          </div>
        )}
        {feedback && (
          <div className="mt-2">
            <p className="text-green-400">
              <span className="text-gray-400">Status:</span> {feedback}
            </p>
          </div>
        )}
        {!generatedScript && !feedback && (
            <div className="text-gray-600 mt-2">Awaiting command...</div>
        )}
      </div>
    </div>
  );
};

export default SmartCommander;
