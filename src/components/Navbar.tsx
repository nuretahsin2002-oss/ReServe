import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { AppRoute } from '../lib/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Story' },
  { route: '/subscribe', label: 'Subscribe' },
  { route: '/recycle', label: 'Return-10' },
  { route: '/relief', label: 'Relief CSR' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDarkHero = currentRoute === '/';

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-200 ${
        isDarkHero
          ? 'bg-[#0B0D0C]/90 border-white/10 text-[#FCFCFA]'
          : 'bg-[#FCFCFA]/95 border-[#E4E0D6] text-[#121513]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          aria-label="ReServe Home"
          className={`flex items-center shrink-0 whitespace-nowrap rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3FA663] ${
            isDarkHero ? 'bg-[#FAF9F5] px-2.5 py-1.5' : ''
          }`}
        >
          <img
            src={ASSETS.logo}
            alt="ReServe"
            referrerPolicy="no-referrer"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3FA663] ${
                  isDarkHero
                    ? active
                      ? 'text-[#FCFCFA] border-[#3FA663]'
                      : 'text-[#A7ACA8] border-transparent hover:text-[#FCFCFA] hover:border-white/30'
                    : active
                      ? 'text-[#1B4327] border-[#1B4327]'
                      : 'text-[#5C615B] border-transparent hover:text-[#121513] hover:border-[#D4CFC2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/subscribe')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3FA663] ${
              isDarkHero
                ? 'bg-[#FCFCFA] text-[#0B0D0C] hover:bg-[#EAE7DF]'
                : 'bg-[#1B4327] text-white hover:bg-[#13311C]'
            }`}
          >
            Build Your Box
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
              isDarkHero
                ? 'text-[#FCFCFA] hover:bg-white/10'
                : 'text-[#121513] hover:bg-[#F4F1EA]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-4 space-y-2 ${
            isDarkHero
              ? 'border-white/10 bg-[#0B0D0C]'
              : 'border-[#E4E0D6] bg-[#FCFCFA]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  isDarkHero
                    ? active
                      ? 'bg-[#1B4327] text-[#FCFCFA]'
                      : 'text-[#D2D6D3] hover:bg-white/10'
                    : active
                      ? 'bg-[#F4F1EA] text-[#1B4327]'
                      : 'text-[#121513] hover:bg-[#F4F1EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('/subscribe')}
            className={`w-full mt-2 px-4 py-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
              isDarkHero
                ? 'bg-[#FCFCFA] text-[#0B0D0C] hover:bg-[#EAE7DF]'
                : 'bg-[#1B4327] text-white hover:bg-[#13311C]'
            }`}
          >
            Build Your Box
          </button>
        </div>
      )}
    </header>
  );
};
