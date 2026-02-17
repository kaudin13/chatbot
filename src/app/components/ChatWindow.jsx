import React from 'react';

export default function ChatWindow({ children, className = '' }) {
  return (
    <div className={`fixed bottom-6 right-6 w-[90vw] md:w-[360px] h-[75vh] md:h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden z-50 border-2 border-[#5A5A5A] ${className}`}>
      {children}
    </div>
  );
}
