import React from 'react';
import { ASSETS } from '../data/catalog';
import { AppRoute } from '../lib/router';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#E4E0D6] bg-[#F4F1EA]/70 mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E4E0D6]">
          <div className="md:col-span-5 space-y-4">
            <div className="h-10 w-36 overflow-hidden flex items-center">
              <img
                src={ASSETS.logo}
                alt="ReServe"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover mix-blend-multiply scale-[1.18]"
              />
            </div>
            <p className="text-sm text-[#5C615B] leading-relaxed max-w-sm">
              Rescuing surplus winter vegetables from Bogura, Rangpur, and Munshiganj into 5-minute kettle-prep bhuna khichuri for Bashundhara R/A students and rapid communal disaster relief.
            </p>
            <p className="text-xs text-[#5C615B]">
              Bashundhara R/A, Dhaka 1229 · Sunday &amp; Wednesday Batched Drops
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#171A17]">Explore</h3>
            <ul className="space-y-2 text-sm text-[#5C615B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#1B4327] transition-colors cursor-pointer"
                >
                  Home &amp; Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/subscribe')}
                  className="hover:text-[#1B4327] transition-colors cursor-pointer"
                >
                  Subscribe &amp; Build-Your-Box
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/recycle')}
                  className="hover:text-[#1B4327] transition-colors cursor-pointer"
                >
                  Return-10 Campus Recycling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/relief')}
                  className="hover:text-[#1B4327] transition-colors cursor-pointer"
                >
                  NGO &amp; Bank CSR Relief Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-sm font-semibold text-[#171A17]">Campus Drop Hubs</h3>
            <ul className="space-y-2 text-sm text-[#5C615B]">
              <li>IUB Gate Pickup Desk · Sun &amp; Wed, 5:30–8:00 PM</li>
              <li>NSU Gate 1 / Plaza Point · Sun &amp; Wed, 5:30–8:00 PM</li>
              <li>Bashundhara R/A Blocks A–I · Batched Doorstep</li>
              <li className="pt-1 font-mono text-xs text-[#171A17]">
                <a
                  href="https://wa.me/8801622664739"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1B4327] underline decoration-[#E4E0D6] underline-offset-4 transition-colors"
                >
                  WhatsApp Support: +880 1622-664739
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5C615B]">
          <p>© {new Date().getFullYear()} ReServe Foods Bangladesh. All rights reserved.</p>
          <p>bKash · Nagad · SSLCommerz · Campus COD · Return-10 Circular Kraft</p>
        </div>
      </div>
    </footer>
  );
};
