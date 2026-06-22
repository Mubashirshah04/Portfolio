'use client';

import { useEffect, useRef, useState } from 'react';

type AdType = 'native' | 'sidebar' | 'leaderboard' | '300x250' | '728x90' | '320x50';

interface AdsterraAdProps {
  type: AdType;
}

export default function AdsterraAd({ type }: AdsterraAdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [screenSize, setScreenSize] = useState<'desktop' | 'mobile' | null>(null);

  // Detect screen size on client side to handle responsive leaderboard correctly
  useEffect(() => {
    const handleResize = () => {
      setScreenSize(window.innerWidth >= 768 ? 'desktop' : 'mobile');
    };
    handleResize(); // Initial detection
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // If we are still resolving screen size on initial load, do nothing
    if (type === 'leaderboard' && screenSize === null) return;
    if (!containerRef.current) return;

    const currentContainer = containerRef.current;
    
    // Clear any previous ad script or elements inside this container to handle dynamic resizing / route changes
    currentContainer.innerHTML = '';

    if (type === 'native') {
      const containerId = 'container-d1e45e18cb7bdb7e1287a6556a63fe6b';
      
      console.log(`[Adsterra] Mounting Native Banner (Container: ${containerId})`);

      // Create the inner div container needed for Adsterra Native banner
      const innerDiv = document.createElement('div');
      innerDiv.id = containerId;
      currentContainer.appendChild(innerDiv);

      // Create and append the script
      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.src = 'https://pl29843735.effectivecpmnetwork.com/d1e45e18cb7bdb7e1287a6556a63fe6b/invoke.js';
      
      currentContainer.appendChild(script);
    } else {
      let key = '';
      let width = 0;
      let height = 0;

      // Map ad type to dimensions and keys
      if (type === 'sidebar' || type === '300x250') {
        key = '3672630aa016bfae6b1ad3ee729817d9';
        width = 300;
        height = 250;
      } else if (type === '320x50') {
        key = 'aeb7d6ffa1015a3fadf6f802bb616cd2';
        width = 320;
        height = 50;
      } else if (type === '728x90') {
        key = '45cc8eb2d1bac9114b10d08e7e043d44';
        width = 728;
        height = 90;
      } else if (type === 'leaderboard') {
        // Auto-resolve based on responsive screen width
        if (screenSize === 'mobile') {
          key = 'aeb7d6ffa1015a3fadf6f802bb616cd2'; // 320x50
          width = 320;
          height = 50;
        } else {
          key = '45cc8eb2d1bac9114b10d08e7e043d44'; // 728x90
          width = 728;
          height = 90;
        }
      }

      if (!key) return;

      console.log(`[Adsterra] Mounting Banner: ${type} (${width}x${height}) with key: ${key}`);

      const atOptions = {
        key,
        format: 'iframe',
        height,
        width,
        params: {},
      };

      // Set global config script - declaring globally via var and window to avoid strict-mode issues
      const confScript = document.createElement('script');
      confScript.innerHTML = `
        var atOptions = ${JSON.stringify(atOptions)};
        window.atOptions = atOptions;
      `;
      currentContainer.appendChild(confScript);

      // Set the ad invocation script
      const invokeScript = document.createElement('script');
      invokeScript.type = 'text/javascript';
      invokeScript.src = `https://www.highperformanceformat.com/${key}/invoke.js`;
      currentContainer.appendChild(invokeScript);
    }

    // Cleanup inside container on unmount
    return () => {
      currentContainer.innerHTML = '';
    };
  }, [type, screenSize]);

  // Determine container styling based on ad size
  let widthStr = '100%';
  let heightStr = 'auto';
  
  if (type === 'sidebar' || type === '300x250') {
    widthStr = '300px';
    heightStr = '250px';
  } else if (type === '320x50') {
    widthStr = '320px';
    heightStr = '50px';
  } else if (type === '728x90') {
    widthStr = '728px';
    heightStr = '90px';
  } else if (type === 'leaderboard') {
    widthStr = screenSize === 'mobile' ? '320px' : '728px';
    heightStr = screenSize === 'mobile' ? '50px' : '90px';
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '2rem auto',
      width: '100%',
      maxWidth: '100%',
      overflow: 'hidden'
    }}>
      {/* Premium Advertisement Label */}
      <span style={{
        fontSize: '0.65rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: 'var(--text-light, #94a3b8)',
        marginBottom: '0.5rem',
        userSelect: 'none'
      }}>
        Advertisement
      </span>

      {/* Ad Container Wrapper */}
      <div 
        ref={containerRef}
        className={`adsterra-ad adsterra-${type}`}
        style={{
          width: widthStr,
          minHeight: heightStr,
          textAlign: 'center',
          background: 'rgba(var(--bg-surface-hover), 0.1)',
          border: '1px dashed var(--border-color, #e2e8f0)',
          borderRadius: 'var(--radius-md, 8px)',
          padding: type === 'native' ? '12px' : '0',
          boxSizing: 'content-box'
        }}
      />
    </div>
  );
}
