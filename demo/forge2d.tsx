// 2D avatar creator demo:  npm run demo  ->  /forge2d.html
// Try the mood options: /forge2d.html?mood=joy&moods=smiling,joy,sad,angry
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ForgeEditor } from '../src/forge2d/ForgeEditor';
import { isMood } from '../src/mood';

const q = new URLSearchParams(location.search);
const mood = q.get('mood');
const moods = q.get('moods')?.split(',').filter(isMood);

createRoot(document.getElementById('root')!).render(
  <ForgeEditor defaultMood={isMood(mood) ? mood : undefined} moods={moods?.length ? moods : undefined} onChange={(c) => ((window as any).__config = c)} />,
);
