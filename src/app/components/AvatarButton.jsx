import React from 'react';
import { WolfAvatar } from './wolf-avatar';

export default function AvatarButton({ onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 w-20 h-20 md:w-24 md:h-24 rounded-full shadow-2xl bg-white border-4 border-[#5A5A5A] overflow-hidden z-50 group ${className}`}>
      <div className="w-full h-full p-2">
        <WolfAvatar className="w-full h-full" animated />
      </div>
    </button>
  );
}
