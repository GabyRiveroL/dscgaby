'use client';
import { useEffect, useState } from 'react';
import { getConsent, setConsent } from '../lib/consent';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const c = getConsent();
    // Expose to window for trackers
    if (typeof window !== 'undefined') window.__consent = { analytics: c.analytics };
    setVisible(!c.set);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] max-w-3xl w-[92vw] rounded-2xl border bg-white shadow-lg p-4 md:p-5">
      <div className="md:flex items-center gap-4">
        <div className="text-sm text-gray-700">
          Usamos cookies/tecnologías similares para medir visitas y mejorar el servicio. ¿Aceptas la analítica anónima?
        </div>
        <div className="mt-3 md:mt-0 flex gap-2 ml-auto">
          <button className="btn-secondary" onClick={() => { setConsent(false); setVisible(false); }}>Rechazar</button>
          <button className="btn-primary" onClick={() => { setConsent(true); setVisible(false); }}>Aceptar</button>
        </div>
      </div>
    </div>
  );
}
