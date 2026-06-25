'use client';

import { useEffect, useState } from 'react';

type AdType = 'native' | 'sidebar' | 'leaderboard' | '300x250' | '728x90' | '320x50';

interface AdsterraAdProps {
  type: AdType;
}

export default function AdsterraAd({ type }: AdsterraAdProps) {
  const [screenSize, setScreenSize] = useState<'desktop' | 'mobile' | null>(null);

  // Detect screen size to serve responsive leaderboard
  useEffect(() => {
    const handleResize = () => {
      setScreenSize(window.innerWidth >= 768 ? 'desktop' : 'mobile');
    };
    handleResize(); // Initial detection
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (type === 'leaderboard' && screenSize === null) return null;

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

  // Render Native Banner in its own isolated frame
  if (type === 'native') {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        margin: '2rem auto',
        width: '100%',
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

        <iframe
          srcDoc={`
            <!DOCTYPE html>
            <html>
              <head>
                <style>
                  body { margin: 0; padding: 0; display: flex; justify-content: center; background: transparent; }
                  #container-d1e45e18cb7bdb7e1287a6556a63fe6b { width: 100%; text-align: center; }
                </style>
              </head>
              <body>
                <div id="container-d1e45e18cb7bdb7e1287a6556a63fe6b"></div>
                <script async="async" data-cfasync="false" src="https://pl29843735.effectivecpmnetwork.com/d1e45e18cb7bdb7e1287a6556a63fe6b/invoke.js"></script>
              </body>
            </html>
          `}
          width="100%"
          style={{
            border: 'none',
            overflow: 'hidden',
            minHeight: '160px',
            background: 'transparent'
          }}
          scrolling="no"
        />
      </div>
    );
  }

  if (!key) return null;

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

      {/* Isolated iframe for synchronous script execution */}
      <iframe
        srcDoc={`
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }
              </style>
            </head>
            <body>
              <script type="text/javascript">
                atOptions = {
                  'key' : '${key}',
                  'format' : 'iframe',
                  'height' : ${height},
                  'width' : ${width},
                  'params' : {}
                };
              </script>
              <script type="text/javascript" src="https://www.highperformanceformat.com/${key}/invoke.js"></script>
            </body>
          </html>
        `}
        width={`${width}px`}
        height={`${height}px`}
        style={{
          border: 'none',
          overflow: 'hidden',
          background: 'transparent',
          boxSizing: 'content-box'
        }}
        scrolling="no"
      />
    </div>
  );
}
