import { useManufacturers } from '../../hooks/useTeam';
import { liveryFor } from '../../utils/livery';
import SoundButton from '../common/SoundButton';
import { formatPrice } from '../../utils/team';
import RallyCar from '../team/RallyCar';

const CarShowcase = () => {
  const { data: manufacturers = [] } = useManufacturers();
  if (manufacturers.length === 0) return null;
  const sorted = [...manufacturers].sort((a, b) => b.price - a.price);

  return (
    <section className="container mx-auto px-4 pt-16">
      <h2 className="text-3xl font-bold text-white">Meet the cars</h2>
      <p className="text-gray-400 mt-2">
        Pick one constructor per rally. It scores the points of its best two drivers.
      </p>
      <SoundButton src="/sounds/antilag.mp3" label="Anti-lag sound" iconOnly className="mt-4 mb-8" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {sorted.map((m) => (
          <div
            key={m.id}
            className="rounded-xl overflow-hidden border border-gray-800 bg-[#1A1A1A] transition-transform hover:-translate-y-1"
          >
            <div className="h-32 flex items-center justify-center px-3 bg-gradient-to-b from-slate-600/50 to-[#0A0E17]">
              <RallyCar livery={liveryFor(m.name)} team={m.name} className="w-full" />
            </div>
            <div className="p-4">
              <div className="text-white font-semibold truncate">{m.name}</div>
              <div className="text-gray-400 text-sm truncate">{m.car}</div>
              <div className="text-[#FF3A2F] font-bold mt-2">{formatPrice(m.price)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CarShowcase;
