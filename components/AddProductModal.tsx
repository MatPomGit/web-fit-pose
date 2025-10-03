/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// Note: This file is repurposed to house the ShareModal component.
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon, LinkIcon, TwitterIcon } from './icons';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string | null;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, imageUrl }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);
  
  const handleCopyLink = () => {
    // Cannot copy data URL as it's too long and not useful.
    // We'll copy the page URL instead as a stand-in.
    navigator.clipboard.writeText(window.location.href).then(() => {
      setIsCopied(true);
    });
  };

  const shareText = "Check out my new look created with Gemini-powered Virtual Try-On! Remix this app to build your own.";
  const appUrl = "https://aistudio.google.com/app/kits/a0118012-1d54-463d-82c5-110257e8f572";
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(appUrl)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col shadow-xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-xl font-serif tracking-wider text-gray-800">Share Your Outfit</h2>
              <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-800" aria-label="Close share modal">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 flex-grow overflow-y-auto flex flex-col gap-6">
              {imageUrl && (
                <div className="w-full aspect-[2/3] bg-gray-100 rounded-lg overflow-hidden border">
                    <img src={imageUrl} alt="Outfit to share" className="w-full h-full object-contain" />
                </div>
              )}
              
              <div className="flex flex-col gap-3">
                 <a
                    href={twitterShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center text-center bg-[#1DA1F2] text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 ease-in-out hover:bg-[#0c85d0] active:scale-95 text-base"
                >
                    <TwitterIcon className="w-5 h-5 mr-2" />
                    Share on X
                </a>
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center text-center bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200 ease-in-out hover:bg-gray-200 active:scale-95 text-base"
                >
                  <LinkIcon className="w-5 h-5 mr-2" />
                  {isCopied ? 'Link Copied!' : 'Copy Link'}
                </button>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShareModal;