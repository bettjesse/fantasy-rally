import { useState } from 'react';
import { useRallies } from '../../hooks/useTeam';
import { useUpdateRally } from '../../hooks/useAdmin';
import type { Rally } from '../../services/teamService';
import { sortByStart, toDateInput } from '../../utils/rally';
import { inputClass, secondaryButtonClass } from '../../utils/styles';
import Spinner from '../common/Spinner';

const RallyRow = ({ rally }: { rally: Rally }) => {
  const update = useUpdateRally();
  const [start, setStart] = useState(toDateInput(rally.start_date));
  const [end, setEnd] = useState(toDateInput(rally.end_date));
  const dirty = start !== toDateInput(rally.start_date) || end !== toDateInput(rally.end_date);

  return (
    <tr className="border-b border-gray-800">
      <td className="px-2 py-2 text-gray-400">{rally.round}</td>
      <td className="px-2 py-2 text-white">
        {rally.name} <span className="text-gray-500 text-xs">{rally.country}</span>
        {update.isError && <div className="text-red-400 text-xs">{update.error.message}</div>}
      </td>
      <td className="px-2 py-2">
        <input type="date" className={inputClass} value={start} onChange={(e) => setStart(e.target.value)} aria-label="Start date" />
      </td>
      <td className="px-2 py-2">
        <input type="date" className={inputClass} value={end} onChange={(e) => setEnd(e.target.value)} aria-label="End date" />
      </td>
      <td className="px-2 py-2 text-right">
        <button
          type="button"
          disabled={!dirty || update.isPending}
          onClick={() => update.mutate({ id: rally.id, input: { start_date: start, end_date: end } })}
          className={secondaryButtonClass}
        >
          {update.isPending ? 'Saving…' : 'Save'}
        </button>
      </td>
    </tr>
  );
};

const RalliesAdmin = () => {
  const rallies = useRallies();
  if (rallies.isLoading) return <Spinner />;
  return (
    <div className="overflow-x-auto">
      <p className="text-gray-400 text-sm mb-3">Team selection locks at 00:00 UTC on the start date.</p>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
            <th className="px-2 py-2">#</th>
            <th className="px-2 py-2">Rally</th>
            <th className="px-2 py-2">Start</th>
            <th className="px-2 py-2">End</th>
            <th className="px-2 py-2" />
          </tr>
        </thead>
        <tbody>
          {sortByStart(rallies.data ?? []).map((r) => (
            <RallyRow key={`${r.id}-${r.updated_at}`} rally={r} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RalliesAdmin;
