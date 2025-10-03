/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { SavedOutfit, WardrobeItem } from '../types';
import { Trash2Icon } from './icons';

interface SavedOutfitsPanelProps {
  savedOutfits: SavedOutfit[];
  wardrobe: WardrobeItem[];
  onLoadOutfit: (outfit: SavedOutfit) => void;
  onDeleteOutfit: (outfitId: string) => void;
  isLoading: boolean;
}

const SavedOutfitsPanel: React.FC<SavedOutfitsPanelProps> = ({ savedOutfits, wardrobe, onLoadOutfit, onDeleteOutfit, isLoading }) => {
  const getGarmentById = (id: string) => wardrobe.find(item => item.id === id);

  return (
    <div className="pt-6 border-t border-gray-400/50">
      <h2 className="text-xl font-serif tracking-wider text-gray-800 mb-3">Saved Outfits</h2>
      {savedOutfits.length === 0 ? (
        <p className="text-center text-sm text-gray-500 py-4">Your saved outfits will appear here.</p>
      ) : (
        <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
          {savedOutfits.map(outfit => (
            <div key={outfit.id} className="bg-white/50 p-3 rounded-lg border border-gray-200/80 flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-2 overflow-x-auto">
                {outfit.garmentIds.map(id => {
                  const garment = getGarmentById(id);
                  return garment ? (
                    <img key={id} src={garment.url} alt={garment.name} title={garment.name} className="w-10 h-10 object-cover rounded-md flex-shrink-0" />
                  ) : null;
                })}
              </div>
              <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                <button
                  onClick={() => onLoadOutfit(outfit)}
                  disabled={isLoading}
                  className="px-3 py-1.5 text-sm font-semibold text-gray-800 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Load
                </button>
                <button
                  onClick={() => onDeleteOutfit(outfit.id)}
                  disabled={isLoading}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
                  aria-label="Delete outfit"
                >
                  <Trash2Icon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedOutfitsPanel;
