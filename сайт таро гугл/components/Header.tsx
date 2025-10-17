
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';
import LanguageSwitcher from './LanguageSwitcher';

const Header: React.FC = () => {
  const { t } = useLocalization();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-amber-500 text-slate-900'
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;

  return (
    <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-amber-500/10">
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="text-amber-400 font-bold text-xl">
              Таро: Путешествие Героя
            </NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={navLinkClass}>{t.navHome}</NavLink>
            <NavLink to="/readings" className={navLinkClass}>{t.navReadings}</NavLink>
            <NavLink to="/encyclopedia" className={navLinkClass}>{t.navEncyclopedia}</NavLink>
            <NavLink to="/test" className={navLinkClass}>{t.navTest}</NavLink>
            <NavLink to="/blog" className={navLinkClass}>{t.navBlog}</NavLink>
            <NavLink to="/workshop" className={navLinkClass}>{t.navWorkshop}</NavLink>
            <NavLink to="/shop" className={navLinkClass}>{t.navShop}</NavLink>
            <NavLink to="/contact" className={navLinkClass}>{t.navContact}</NavLink>
          </div>
          <div className="flex items-center">
             <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
