import { useEffect, useMemo, useState } from 'react';
import { useDrivers, useRallies } from '../../hooks/useTeam';
import { useRallyResults } from '../../hooks/useResults';
import { useSaveResults } from '../../hooks/useAdmin';
import type { ResultInput } from '../../services/adminService';
import { sortByStart } from '../../utils/rally';
import { inputClass, primaryButtonClass } from '../../utils/styles';
import ErrorMessage from '../common/ErrorMessage';
import Spinner from '../common/Spinner';

type Row = Omit<ResultInput, 'driver_id'>;
const emptyRow: Row = { position: 0, super_sunday_pos: 0, power_stage_pos: 0, stage_wins: 0 };
const fields: { key: keyof Row; label: string }[] = [
  { key: 'position', label: 'Overall' },
  { key: 'super_sunday_pos', label: 'Super Sunday' },
  { key: 'power_stage_pos', label: 'Power Stage' },
  { key: 'stage_wins', label: 'Stage wins' },
];

const ResultsAdmin = () => {
  const rallies = useRallies();
  const drivers = useDrivers();
  const calendar = useMemo(() => sortByStart(rallies.data ?? []), [rallies.data]);
  const [rallyId, setRallyId] = useState(0);
  const results = useRallyResults(rallyId);
  const save = useSaveResults();
  const [rows, setRows] = useState<Record<number, Row>>({});

  useEffect(() => {
    if (!rallyId && calendar.length > 0) setRallyId(calendar[0].id);
  }, [calendar, rallyId]);

  // Load saved results into the form whenever the rally (or its results) change
  useEffect(() => {
    const next: Record<number, Row> = {};
    for (const r of results.data ?? []) {
      next[r.driver_id] = {
        position: r.position,
        super_sunday_pos: r.super_sunday_pos,
        power_stage_pos: r.power_stage_pos,
        stage_wins: r.stage_wins,
      };
    }
    setRows(next);
  }, [results.data]);

  if (rallies.isLoading || drivers.isLoading) return <Spinner />;

  const savedIds = new Set((results.data ?? []).map((r) => r.driver_id));
  const pointsByDriver = new Map((results.data ?? []).map((r) => [r.driver_id, r.points_earned]));
  const isEmpty = (row?: Row) => !row || Object.values(row).every((v) => v === 0);

  const update = (driverId: number, key: keyof Row, value: string) =>
    setRows((prev) => ({ ...prev, [driverId]: { ...(prev[driverId] ?? emptyRow), [key]: Math.max(0, Number(value) || 0) } }));

  const onSave = () => {
    const toSave: ResultInput[] = [];
    const removed: number[] = [];
    for (const d of drivers.data ?? []) {
      const row = rows[d.id];
      if (!isEmpty(row)) toSave.push({ driver_id: d.id, ...(row as Row) });
      else if (savedIds.has(d.id)) removed.push(d.id);
    }
    save.mutate({ rallyId, results: toSave, removedDriverIds: removed });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select className={inputClass} value={rallyId} onChange={(e) => setRallyId(Number(e.target.value))}>
          {calendar.map((r) => (
            <option key={r.id} value={r.id}>
              R{r.round} {r.name}
            </option>
          ))}
        </select>
        <span className="text-gray-400 text-sm">
          Positions are 1-based; leave 0 for not classified. A driver with all zeros has no result.
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
              <th className="px-2 py-2">Driver</th>
              {fields.map((f) => (
                <th key={f.key} className="px-2 py-2 text-center">{f.label}</th>
              ))}
              <th className="px-2 py-2 text-right">Points</th>
            </tr>
          </thead>
          <tbody>
            {(drivers.data ?? []).map((d) => (
              <tr key={d.id} className="border-b border-gray-800">
                <td className="px-2 py-2">
                  <div className="text-white">{d.name}</div>
                  <div className="text-gray-500 text-xs">{d.team}</div>
                </td>
                {fields.map((f) => (
                  <td key={f.key} className="px-2 py-2 text-center">
                    <input
                      type="number"
                      min={0}
                      aria-label={`${d.name} ${f.label}`}
                      className={`${inputClass} w-20 text-center`}
                      value={rows[d.id]?.[f.key] ?? 0}
                      onChange={(e) => update(d.id, f.key, e.target.value)}
                    />
                  </td>
                ))}
                <td className="px-2 py-2 text-right text-white font-bold">{pointsByDriver.get(d.id) ?? '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {save.isError && <ErrorMessage message={save.error.message} />}
      {save.isSuccess && <ErrorMessage variant="success" message="Results saved and all scores recalculated." />}
      <button type="button" onClick={onSave} disabled={save.isPending || !rallyId} className={primaryButtonClass}>
        {save.isPending ? 'Saving...' : 'Save results'}
      </button>
    </div>
  );
};

export default ResultsAdmin;
