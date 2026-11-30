// Moods on both avatars:  npm run demo  ->  /moods.html  (optional ?mood=joy sets the starting mood)
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HumanCanvas, useHumanPackage } from '../src/web';
import { ForgeAvatar } from '../src/forge2d/ForgeAvatar';
import { DEFAULT_CONFIG } from '../src/forge2d/defaults';
import { MOODS, MOOD_LABELS, MoodId, resolveMood } from '../src/mood';

const HUMAN = { hair: 'ponytail01' };

function App() {
  const { pkg, error } = useHumanPackage('/human');
  const [mood, setMood] = useState<MoodId>(resolveMood(new URLSearchParams(location.search).get('mood')));
  const [intensity, setIntensity] = useState(1);
  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12, height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        {MOODS.map((m) => (
          <button key={m} onClick={() => setMood(m)} aria-pressed={m === mood}
            style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid #ccc', background: m === mood ? '#6c4cf0' : '#fff', color: m === mood ? '#fff' : '#222' }}>
            {MOOD_LABELS[m]}
          </button>
        ))}
        <label style={{ marginLeft: 8 }}>Intensity <input type="range" min={0} max={1} step={0.05} value={intensity} onChange={(e) => setIntensity(+e.target.value)} /></label>
      </div>
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        <div style={{ width: 300 }}><ForgeAvatar config={DEFAULT_CONFIG} mood={mood} viewBox={[100, 14, 200, 210]} /></div>
        <div style={{ flex: 1, minWidth: 0, borderRadius: 16, overflow: 'hidden' }}>
          {error ? <p>Couldn't load the human assets: {error.message}</p>
            : pkg ? <HumanCanvas pkg={pkg} config={HUMAN} framing="face" mood={mood} moodIntensity={intensity} style={{ width: '100%', height: '100%' }} />
            : <p>Loading…</p>}
        </div>
      </div>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
