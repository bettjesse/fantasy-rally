import type { StandingEntry } from '../../services/resultsService';
import type { Column } from '../common/Table';

export const standingColumns: Column<StandingEntry>[] = [
  { header: '#', render: (s) => s.rank, className: 'w-10' },
  { header: 'Player', render: (s) => <span className="text-white">{s.username}</span> },
  { header: 'Rallies', render: (s) => s.rallies, className: 'text-center' },
  { header: 'Points', render: (s) => <span className="font-bold text-white">{s.points}</span>, className: 'text-right' },
];
