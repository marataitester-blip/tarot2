
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
    const { t } = useLocalization();
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-slate-400">
        <p>{t.footerText}</p>
      </div>
    </footer>
  );
};

export default Footer;
