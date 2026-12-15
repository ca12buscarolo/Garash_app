import { demoWaveform } from '../data/discovery-demo.js';

function Waveform({ activeBars = 9, className = '' }) {
  return (
    <div className={`flex h-12 items-end gap-1 overflow-hidden ${className}`} aria-hidden="true">
      {demoWaveform.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className={`wave-bar min-w-1 flex-1 rounded-t-full ${
            index < activeBars ? 'bg-primary-container' : 'bg-surface-container-highest'
          }`}
          style={{ height: `${height}%`, animationDelay: `${(index % 7) * 70}ms` }}
        />
      ))}
    </div>
  );
}

export default Waveform;
