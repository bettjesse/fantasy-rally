import { useEffect, useState } from 'react';
import { useRallies } from '../../hooks/useTeam';
import { getRallyStatus, sortByStart } from '../../utils/rally';

const pad = (n: number) => String(n).padStart(2, '0');

const Countdown = () => {
  const { data: rallies = [] } = useRallies();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const next = sortByStart(rallies).find((r) => getRallyStatus(r) === 'open');
  if (!next) return null;

  const ms = Math.max(0, new Date(next.start_date).getTime() - now);
  const parts = [
    { label: 'D', value: Math.floor(ms / 86_400_000) },
    { label: 'H', value: Math.floor(ms / 3_600_000) % 24 },
    { label: 'M', value: Math.floor(ms / 60_000) % 60 },
    { label: 'S', value: Math.floor(ms / 1000) % 60 },
  ];

  return (
    <div className="bg-[#1A1A1A] py-8">
      <div className="container mx-auto px-4 text-center text-white">
        <h2 className="text-2xl font-bold mb-1">Teams lock for {next.name} in</h2>
        <p className="text-gray-400 mb-4">Round {next.round} • {next.country}</p>
        <div className="flex justify-center space-x-6 text-5xl font-bold">
          {parts.map((p) => (
            <div key={p.label} className="flex flex-col items-center">
              <span>{pad(p.value)}</span>
              <span className="text-sm text-gray-400">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Countdown;
