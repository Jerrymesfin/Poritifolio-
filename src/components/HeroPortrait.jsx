
import { useState } from 'react';
import { Camera } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroPortrait() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="relative flex w-full items-center justify-center py-2 sm:py-4">
      <div className="relative w-full max-w-[420px] aspect-[10/9] overflow-hidden">
        {!imageMissing ? (
          <img
            src={PROFILE.photoPath}
            alt={`${PROFILE.name} portrait`}
            loading="eager"
            decoding="async"
            onError={() => setImageMissing(true)}
            className="block w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-[#081326]">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-xl font-bold text-cyan-200 mb-3">
              EM
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
              <Camera className="w-4 h-4" />
              Photo Placeholder
            </div>

            <p className="text-xs text-slate-400">
              Check your profile photo path in portfolioData.js
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
