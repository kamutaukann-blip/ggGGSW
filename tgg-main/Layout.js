import React from 'react';

export default function Layout({ children }) {
  return (
    <>
      <style>{`
        :root {
          --ios-blue: #9D7FEA;
          --ios-ice: #7DD3FC;
          --ios-gray: #8E8E93;
          --ios-bg: #FAF8FF;
        }

        /* Dark Mode Colors */
        .dark-mode {
          --ios-bg: #1a1a1a;
          --bg-primary: #0a0a0a;
          --bg-secondary: #1f1f1f;
          --text-primary: #f0f0f0;
          --text-secondary: #a0a0a0;
          --border-color: #333;
        }

        .dark-mode body,
        .dark-mode .bg-gray-50 {
          background: var(--bg-primary) !important;
          color: var(--text-primary);
        }

        .dark-mode .bg-white {
          background: var(--bg-secondary) !important;
        }

        .dark-mode .text-gray-900 {
          color: var(--text-primary) !important;
        }

        .dark-mode .text-gray-600,
        .dark-mode .text-gray-500,
        .dark-mode .text-gray-400 {
          color: var(--text-secondary) !important;
        }

        .dark-mode .border-gray-100,
        .dark-mode .border-gray-200 {
          border-color: var(--border-color) !important;
        }

        .dark-mode .ios-card {
          background: rgba(31, 31, 31, 0.9) !important;
          border-color: #333 !important;
        }
        
        /* iOS viewport fix */
        html, body {
          width: 100%;
          height: 100%;
          overflow-x: hidden;
          -webkit-text-size-adjust: 100%;
          touch-action: manipulation;
          background: #F2F2F7;
        }
        
        * {
          box-sizing: border-box;
        }
        
        #root, .app-container {
          max-width: 100vw;
          overflow-x: hidden;
        }
        
        /* Lucide icon fix for older Safari/iPad */
        svg {
          width: 22px;
          height: 22px;
          stroke-width: 1.8;
          flex-shrink: 0;
        }
        
        /* Navbar fix */
        .navbar, .topbar {
          width: 100%;
          max-width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
        }
        
        @media (orientation: portrait) {
          .navbar, .topbar { padding: 6px 10px; }
        }
        
        @media (orientation: landscape) {
          .navbar, .topbar { padding: 4px 8px; }
        }
        
        /* iOS style cards */
        .ios-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 18px;
          padding: 14px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
        }
        
        /* iOS buttons */
        .ios-btn {
          border-radius: 12px;
          padding: 10px 16px;
          background: linear-gradient(135deg, #9D7FEA 0%, #7DD3FC 100%);
          color: white;
          border: none;
          font-weight: 600;
          transition: all 0.15s ease;
          box-shadow: 0 2px 8px rgba(157, 127, 234, 0.3);
        }
        
        .ios-btn:active {
          transform: scale(0.97);
          opacity: 0.9;
        }
        
        .ios-btn:disabled {
          background: #E5E5EA;
          color: #8E8E93;
        }
        
        .ios-btn-secondary {
          background: #F5F3FF;
          color: #9D7FEA;
        }
        
        /* Safe area padding */
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom, 12px);
        }
        
        /* Scrollbar hide */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Animation */
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        
        .animate-bounce-short {
          animation: bounce-short 1s ease-in-out infinite;
        }

        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    </>
  );
}