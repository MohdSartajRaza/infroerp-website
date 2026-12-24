import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api.js';
import { brand as defaults } from './data/site.js';

const SiteContext = createContext({ brand: defaults, videos: [], partners: [], testimonials: [], reload: () => {} });
export const useSite = () => useContext(SiteContext);

/** Loads what the admin panel manages: contact details, logo, videos, partners, testimonials. */
export function SiteProvider({ children }) {
  const [remote, setRemote] = useState(null);
  const reload = useCallback(() => api('/site').then(setRemote).catch(() => {}), []);
  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo(() => {
    const s = remote?.settings || {};
    return {
      brand: {
        ...defaults,
        phone: s.phone || defaults.phone,
        email: s.email || defaults.email,
        supportEmail: s.support_email || s.email || defaults.supportEmail,
        address: s.address || defaults.address,
        hours: s.hours || defaults.hours,
        whatsapp: s.whatsapp ?? defaults.whatsapp,
        logo: s.logo || '',
      },
      videos: remote?.videos || [],
      partners: remote?.partners || [],
      testimonials: remote?.testimonials || [],
      reload,
    };
  }, [remote, reload]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

/** Pulls the video id out of any common YouTube link. */
export function youtubeId(url = '') {
  const m = String(url).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
