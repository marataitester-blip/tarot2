
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const ContactPage: React.FC = () => {
  const { t } = useLocalization();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-8 text-center">{t.contactTitle}</h1>
      <div className="bg-slate-800/50 p-8 rounded-lg shadow-lg">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-slate-300 mb-2">{t.contactFormName}</label>
            <input type="text" id="name" className="w-full px-3 py-2 rounded bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-slate-300 mb-2">{t.contactFormEmail}</label>
            <input type="email" id="email" className="w-full px-3 py-2 rounded bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-slate-300 mb-2">{t.contactFormMessage}</label>
            <textarea id="message" rows={5} className="w-full px-3 py-2 rounded bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-amber-500 text-slate-900 font-bold py-2 px-6 rounded-full hover:bg-amber-400 transition-colors duration-300">
              {t.contactFormSend}
            </button>
          </div>
        </form>
        <div className="mt-8 pt-6 border-t border-slate-700 text-center">
            <p className="text-slate-400">Email: <a href="mailto:samolety22@gmail.com" className="text-amber-400 hover:underline">samolety22@gmail.com</a></p>
            <a href="https://t.me/+h7clZapDPXo5NjNi" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block bg-sky-600 text-white font-semibold py-2 px-5 rounded-full hover:bg-sky-500 transition-colors duration-300">
                {t.contactTelegram}
            </a>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
