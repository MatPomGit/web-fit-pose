/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';

interface PosePanelProps {
  poseInstructions: string[];
  currentPoseIndex: number;
  onSelectPose: (index: number) => void;
  isLoading: boolean;
}

const PosePanel: React.FC<PosePanelProps> = ({ poseInstructions, currentPoseIndex, onSelectPose, isLoading }) => {
  return (
    <div className="pt-6 border-t border-gray-400/50">
      <h2 className="text-xl font-serif tracking-wider text-gray-800 mb-3">Select a Pose</h2>
      <div className="grid grid-cols-2 gap-2">
        {poseInstructions.map((pose, index) => (
          <button
            key={pose}
            onClick={() => onSelectPose(index)}
            disabled={isLoading || index === currentPoseIndex}
            className={`w-full text-left text-sm font-medium p-3 rounded-lg transition-colors duration-200 ease-in-out disabled:cursor-not-allowed
              ${index === currentPoseIndex 
                ? 'bg-gray-800 text-white cursor-default' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200 disabled:opacity-50 disabled:bg-gray-100'}
            `}
          >
            {pose}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PosePanel;