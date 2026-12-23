import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#526171]">
        <span>&copy; {new Date().getFullYear()} ProdGuide</span>
        <span>Links on this page may earn an affiliate commission at no extra cost to you.</span>
      </div>
    </footer>
  );
};
