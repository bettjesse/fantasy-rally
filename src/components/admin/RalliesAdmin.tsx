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
  const [km, setKm] = useState(rally.stage_km_run);
  const [sundayVoid, setSundayVoid] = useState(rally.super_sunday_void);
  const dirty =
    start !== toDateInput(rally.start_date) ||
    end !== toDateInput(rally.end_date) ||
    km !== rally.stage_km_run ||
    sundayVoid !== rally.super_sunday_void;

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
      <td className="px-2 py-2">
        <input
          type="number"
          min={0}
          step={0.01}
          className={`${inputClass} w-24`}
          value={km}
          onChange={(e) => setKm(Math.max(0, Number(e.target.value) || 0))}
          aria-label="Stage km run"
        />
      </td>
      <td className="px-2 py-2 text-center">
        <input type="checkbox" checked={sundayVoid} onChange={(e) => setSundayVoid(e.target.checked)} aria-label="Super Sunday void" />
      </td>
      <td className="px-2 py-2 text-right">
        <button
          type="button"
          disabled={!dirty || update.isPending}
          onClick={() => update.mutate({ id: rally.id, input: { start_date: start, end_date: end, stage_km_run: km, super_sunday_void: sundayVoid } })}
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
      <p className="text-gray-400 text-sm mb-3">
        Team selection locks at 00:00 UTC on the start date. Only for shortened rallies: set the stage km actually run
        (0 = full distance; under 225 km scores reduced points) and tick Sunday void if under half the final day ran.
      </p>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
            <th className="px-2 py-2">#</th>
            <th className="px-2 py-2">Rally</th>
            <th className="px-2 py-2">Start</th>
            <th className="px-2 py-2">End</th>
            <th className="px-2 py-2">Km run</th>
            <th className="px-2 py-2 text-center">Sunday void</th>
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
