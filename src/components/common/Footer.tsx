import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/rules', label: 'Rules & scoring' },
  { to: '/standings', label: 'Standings' },
  { to: '/leagues', label: 'Leagues' },
];

const Footer = () => (
  <footer className="bg-[#222222] text-white py-8">
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-6">
      <div className="max-w-md">
        <h3 className="text-lg font-bold mb-2">WRC Fantasy</h3>
        <p className="text-gray-400 text-sm">
          A fan-made fantasy game for the World Rally Championship. Not affiliated with WRC Promoter or the FIA.
        </p>
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-gray-300 hover:text-[#FF3A2F]">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
    <p className="text-center text-gray-500 text-xs mt-6">© {new Date().getFullYear()} WRC Fantasy (fan project)</p>
  </footer>
);

export default Footer;
