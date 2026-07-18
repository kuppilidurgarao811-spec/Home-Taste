import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Heart } from 'lucide-react';

interface FooterProps {
  t: Record<string, string>;
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand column */}
        <div className="space-y-4">
          <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <span className="text-[#FF6B35]">HomeTaste</span>
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Revolutionizing food delivery by connecting passionate local home chefs with food lovers seeking pure homestyle nutrition.
          </p>
          <div className="flex gap-4">
            <a href="#facebook" className="p-2 rounded-full bg-gray-800 hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer text-gray-400">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#twitter" className="p-2 rounded-full bg-gray-800 hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer text-gray-400">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#instagram" className="p-2 rounded-full bg-gray-800 hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer text-gray-400">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Company</h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#about" className="hover:text-[#FF6B35] transition-colors">{t.aboutUs}</a>
            </li>
            <li>
              <a href="#careers" className="hover:text-[#FF6B35] transition-colors">Become a Partner</a>
            </li>
            <li>
              <a href="#news" className="hover:text-[#FF6B35] transition-colors">News & Press</a>
            </li>
            <li>
              <a href="#terms" className="hover:text-[#FF6B35] transition-colors">{t.terms}</a>
            </li>
          </ul>
        </div>

        {/* Support & Legal */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Support</h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#contact" className="hover:text-[#FF6B35] transition-colors">{t.contact}</a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#FF6B35] transition-colors">{t.faq}</a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-[#FF6B35] transition-colors">{t.privacy}</a>
            </li>
            <li>
              <a href="#safety" className="hover:text-[#FF6B35] transition-colors">Food Safety Guidelines</a>
            </li>
          </ul>
        </div>

        {/* Regional Offices / Contact Info */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Get in Touch</h4>
          <div className="flex items-start gap-2.5 text-xs text-gray-400">
            <MapPin className="w-4 h-4 text-[#FF6B35] flex-shrink-0 mt-0.5" />
            <p>Golden Heights Tower, Outer Ring Rd, Indiranagar, Bengaluru, 560038</p>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-gray-400">
            <Phone className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-gray-400">
            <Mail className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
            <span>support@hometaste.co.in</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-gray-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-gray-500">
          &copy; 2026 HomeTaste Food Technologies Private Limited. All rights reserved. GSTIN: 29AAFCH9414G1ZX.
        </p>
        <p className="text-[10px] text-gray-500 flex items-center gap-1">
          Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in India for authentic dining tables.
        </p>
      </div>
    </footer>
  );
}
