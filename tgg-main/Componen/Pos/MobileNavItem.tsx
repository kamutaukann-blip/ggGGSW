import React from 'react';

export default function MobileNavItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-all min-w-[52px]
        ${active 
          ? 'text-purple-600' 
          : 'text-gray-400'
        }`}
    >
      <span className={active ? 'text-purple-500' : ''}>
        {React.cloneElement(icon, { size: 20 })}
      </span>
      <span className="text-[10px] mt-0.5 font-medium">{label}</span>
    </button>
  );
}