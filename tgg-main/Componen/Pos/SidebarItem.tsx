import React from 'react';

export default function SidebarItem({ icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium
        ${active 
          ? 'bg-gradient-to-r from-purple-50 to-cyan-50 text-purple-600 shadow-sm' 
          : 'text-gray-600 hover:bg-gray-50'
        }`}
    >
      <span className={`${active ? 'text-purple-500' : 'text-gray-400'}`}>
        {React.cloneElement(icon, { size: 18 })}
      </span>
      <span className="hidden lg:block flex-1 text-left">{label}</span>
      {badge && (
        <span className="hidden lg:flex items-center justify-center w-5 h-5 text-[10px] bg-red-500 text-white rounded-full font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}