import { allCarImages } from '../../utils/livery';

const CarLineup = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-end justify-center -space-x-3 ${className}`} aria-hidden="true">
    {allCarImages.map((src) => (
      <img key={src} src={src} alt="" className="flex-1 min-w-0 max-w-40 object-contain drop-shadow-2xl" />
    ))}
  </div>
);

export default CarLineup;
