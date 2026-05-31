import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('pp-cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('pp-cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('pp-cookie-consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] md:bottom-4 md:left-4 md:right-auto md:max-w-sm
                    bg-brand-navy-deep border border-white/20 shadow-2xl
                    md:rounded-2xl p-5 text-white">
      <p className="text-sm text-white/80 mb-4 leading-relaxed">
        We use cookies to analyse site traffic and improve your experience.{' '}
        <a href="/privacy" className="underline hover:text-white">Privacy policy</a>.
      </p>
      <div className="flex gap-2">
        <button
          onClick={accept}
          className="flex-1 bg-brand-green text-white font-bold text-sm py-2 rounded-lg hover:bg-green-600 transition-colors">
          Accept
        </button>
        <button
          onClick={decline}
          className="flex-1 border border-white/20 text-white/60 font-semibold text-sm py-2 rounded-lg hover:border-white/40 hover:text-white transition-colors">
          Decline
        </button>
      </div>
    </div>
  );
}
