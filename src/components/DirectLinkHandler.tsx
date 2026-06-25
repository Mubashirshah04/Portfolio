'use client';

import { useEffect } from 'react';

export default function DirectLinkHandler() {
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Find the closest clickable element (link or button)
      const target = e.target as HTMLElement;
      const clickable = target.closest('a, button');
      
      if (!clickable) return;

      // Extract href if available to avoid opening popunders on external ads/links
      const href = clickable.getAttribute('href');
      if (href) {
        const isExternal = href.startsWith('http') && !href.includes(window.location.hostname);
        const isAdDomain = href.includes('omg10.com') || href.includes('highperformance') || href.includes('quge5') || href.includes('nap5k') || href.includes('n6wxm');
        if (isExternal || isAdDomain) return;
      }

      // Check if we have triggered a popunder recently (60-second cooldown)
      // This bypasses browser pop-up blockers which flag rapid popups
      const lastTrigger = sessionStorage.getItem('last_pop_trigger');
      const now = Date.now();
      
      if (lastTrigger && now - parseInt(lastTrigger) < 60000) {
        return; // Skip to avoid pop-up blocking and spamming users
      }

      // Trigger the Adsterra Direct Link (opens in a new tab)
      try {
        const adWindow = window.open('https://omg10.com/4/11199694', '_blank');
        if (adWindow) {
          sessionStorage.setItem('last_pop_trigger', now.toString());
          // Focus back on our main website tab
          window.focus();
        }
      } catch (err) {
        console.warn('[DirectLink] Pop-up blocker intercepted redirection.', err);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return null;
}
