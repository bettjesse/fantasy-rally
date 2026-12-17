import CarLineup from '../team/CarLineup';

interface AuthShowcaseProps {
  image: string;
  title: string;
  text: string;
}

const AuthShowcase = ({ image, title, text }: AuthShowcaseProps) => (
  <div className="hidden md:flex md:w-1/2 relative overflow-hidden">
    <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-[#0A0E17]/60 to-[#0A0E17]/10" />
    <div className="relative mt-auto w-full p-12 pb-10">
      <h2 className="text-4xl font-bold text-white mb-3">{title}</h2>
      <p className="text-gray-300 max-w-md mb-10">{text}</p>
      <CarLineup />
    </div>
  </div>
);

export default AuthShowcase;
