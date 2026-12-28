import { useState } from 'react';
import type { Driver } from '../../services/teamService';
import type { SimClassified, SimEvent, Simulation } from '../../services/simulationService';
import { useSimulation } from '../../hooks/useTeam';
import { liveryFor } from '../../utils/livery';
import { primaryButtonClass, secondaryButtonClass } from '../../utils/styles';
import ErrorMessage from '../common/ErrorMessage';
import RallyCar from './RallyCar';

interface SimulationPanelProps {
  rallyId: number;
  rallyName: string;
  manufacturerId: number;
  manufacturerName: string;
  driverIds: number[];
  captainId: number | null;
  drivers: Driver[];
}

const formatGap = (seconds: number) => {
  if (seconds < 60) return `+${seconds.toFixed(1)}s`;
  const m = Math.floor(seconds / 60);
  return `+${m}:${(seconds - m * 60).toFixed(1).padStart(4, '0')}`;
};

const formatTime = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = (seconds % 60).toFixed(1).padStart(4, '0');
  return `${h}:${String(m).padStart(2, '0')}:${s}`;
};

const place = (pos: number) => (pos > 0 ? `P${pos}` : '–');

const eventText = (e: SimEvent, name: string) => {
  const lost = e.time_lost ? ` and loses ${formatGap(e.time_lost).slice(1)}` : '';
  switch (e.kind) {
    case 'puncture':
      return `${name} has a puncture${lost}`;
    case 'mistake':
      return `${name} runs wide${lost}`;
    case 'off':
      return `${name} goes off the road${lost}`;
    case 'crash':
      return `${name} crashes out`;
    case 'restart':
      return `${name} restarts for Super Sunday`;
    case 'lead':
      return `${name} takes the lead`;
  }
};

const eventIcon: Record<SimEvent['kind'], string> = {
  puncture: '🛞',
  mistake: '⚠️',
  off: '🌲',
  crash: '💥',
  restart: '🔁',
  lead: '🏁',
};

const SimulationPanel = ({
  rallyId,
  rallyName,
  manufacturerId,
  manufacturerName,
  driverIds,
  captainId,
  drivers,
}: SimulationPanelProps) => {
  const simulation = useSimulation();
  const [showAllStages, setShowAllStages] = useState(false);
  const sim: Simulation | undefined = simulation.data;

  const byId = new Map(drivers.map((d) => [d.id, d]));
  const name = (id: number) => byId.get(id)?.name ?? `Driver ${id}`;
  const inTeam = (id: number) => driverIds.includes(id);

  const run = () =>
    simulation.mutate({
      rally_id: rallyId,
      manufacturer_id: manufacturerId,
      driver_ids: driverIds,
      ...(captainId !== null && { captain_id: captainId }),
    });

  const result = (c: SimClassified) => (c.position > 0 ? place(c.position) : `DNF (SS${c.retired_on})`);

  const stages = sim?.rally.stages ?? [];
  const shownStages = showAllStages
    ? stages
    : stages.filter((s) => s.events.length > 0 || s.power_stage || s.number === 1);

  return (
    <section className="bg-[#1A1A1A] rounded-lg border border-gray-800 p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-white text-lg font-bold">Simulate {rallyName}</h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Play the rally stage by stage with random pace, punctures, mistakes and crashes. Every run is different,
            and nothing is saved.
          </p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={simulation.isPending}
          className={sim ? secondaryButtonClass : primaryButtonClass}
        >
          {simulation.isPending ? 'Simulating...' : sim ? 'Run again' : 'Simulate'}
        </button>
      </div>

      {simulation.isError && <ErrorMessage message={simulation.error.message} />}

      {sim && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 rounded-lg border border-gray-700 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-gray-400 text-sm">Your team this run</span>
                <span className="text-3xl font-bold text-white">{sim.team.total} pts</span>
              </div>
              <ul className="mt-3 divide-y divide-gray-800">
                {sim.team.drivers.map((c) => (
                  <li key={c.driver_id} className="flex items-center gap-3 py-2 text-sm">
                    <RallyCar livery={liveryFor(byId.get(c.driver_id)?.team)} team={byId.get(c.driver_id)?.team} className="w-10 shrink-0" />
                    <span className="flex-1 min-w-0 flex items-center gap-2">
                      <span className="text-white truncate">{name(c.driver_id)}</span>
                      {c.driver_id === sim.team.captain_id && (
                        <span className="shrink-0 rounded-full bg-yellow-400 text-[#0A0E17] text-[10px] font-bold px-1.5 py-0.5">
                          C ×2
                        </span>
                      )}
                    </span>
                    <span className={c.position > 0 ? 'text-gray-300' : 'text-red-400'}>{result(c)}</span>
                    <span className="w-14 text-right font-semibold text-white">
                      {c.points.total * (c.driver_id === sim.team.captain_id ? 2 : 1)} pts
                    </span>
                  </li>
                ))}
                <li className="flex items-center gap-3 py-2 text-sm">
                  <RallyCar livery={liveryFor(manufacturerName)} team={manufacturerName} className="w-10 shrink-0" />
                  <span className="flex-1 text-white truncate">{manufacturerName}</span>
                  <span className="text-gray-400">constructor</span>
                  <span className="w-14 text-right font-semibold text-white">{sim.team.manufacturer_points} pts</span>
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-gray-700 p-4 text-sm">
              <div className="text-gray-400">Over {sim.summary.runs.toLocaleString()} runs</div>
              <div className="text-2xl font-bold text-white mt-1">{sim.summary.avg_points} pts avg</div>
              <div className="text-gray-400 mt-1">
                Best {sim.summary.best} · Worst {sim.summary.worst}
              </div>
              <div className="text-gray-400 mt-4 mb-2">Chance to win the rally</div>
              <ul className="space-y-1.5">
                {sim.summary.drivers.slice(0, 6).map((o) => (
                  <li key={o.driver_id}>
                    <div className="flex justify-between text-xs">
                      <span className={inTeam(o.driver_id) ? 'text-green-400 font-semibold' : 'text-gray-300'}>
                        {name(o.driver_id)}
                      </span>
                      <span className="text-gray-400">{o.win_pct}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#FF3A2F]" style={{ width: `${Math.min(o.win_pct, 100)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div>
              <h3 className="text-white font-semibold mb-2">Final classification</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-500 text-xs uppercase text-left">
                      <th className="py-1 pr-2">#</th>
                      <th className="py-1 pr-2">Driver</th>
                      <th className="py-1 pr-2 text-right">Time</th>
                      <th className="py-1 pr-2 text-right" title="Super Sunday">SS</th>
                      <th className="py-1 pr-2 text-right" title="Power Stage">PS</th>
                      <th className="py-1 text-right">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sim.rally.classification.map((c) => (
                      <tr
                        key={c.driver_id}
                        className={`border-t border-gray-800 ${inTeam(c.driver_id) ? 'bg-green-500/10' : ''}`}
                      >
                        <td className="py-1.5 pr-2 text-gray-400">{c.position || 'DNF'}</td>
                        <td className="py-1.5 pr-2 text-white whitespace-nowrap">
                          {name(c.driver_id)}
                          {c.stage_wins > 0 && (
                            <span className="text-gray-500 text-xs"> · {c.stage_wins} stage win{c.stage_wins > 1 ? 's' : ''}</span>
                          )}
                        </td>
                        <td className="py-1.5 pr-2 text-right text-gray-300 whitespace-nowrap">
                          {c.position === 0 ? `SS${c.retired_on}` : c.position === 1 ? formatTime(c.total_time) : formatGap(c.gap)}
                        </td>
                        <td className="py-1.5 pr-2 text-right text-gray-400">{place(c.super_sunday_pos)}</td>
                        <td className="py-1.5 pr-2 text-right text-gray-400">{place(c.power_stage_pos)}</td>
                        <td className="py-1.5 text-right font-semibold text-white">{c.points.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-white font-semibold">Stage by stage</h3>
                <button
                  type="button"
                  onClick={() => setShowAllStages((v) => !v)}
                  className="text-xs text-gray-400 underline hover:text-white"
                >
                  {showAllStages ? 'Key moments only' : `All ${stages.length} stages`}
                </button>
              </div>
              <ol className="space-y-2 max-h-[28rem] overflow-y-auto pr-1">
                {shownStages.map((s) => (
                  <li key={s.number} className="rounded-md border border-gray-800 p-2.5 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="text-white font-semibold">
                        SS{s.number}
                        {s.power_stage ? ' · Power Stage' : s.super_sunday ? ' · Super Sunday' : ''}
                        <span className="text-gray-500 font-normal"> · {s.km} km</span>
                      </span>
                      <span className="text-gray-400 text-xs">
                        Fastest: <span className="text-gray-200">{name(s.winner_id)}</span>
                        {s.leader_id > 0 && (
                          <>
                            {' '}
                            · Leader: <span className="text-gray-200">{name(s.leader_id)}</span>
                          </>
                        )}
                      </span>
                    </div>
                    {s.events.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5">
                        {s.events.map((e, i) => (
                          <li
                            key={i}
                            className={`text-xs ${inTeam(e.driver_id) ? 'text-yellow-300' : 'text-gray-400'}`}
                          >
                            {eventIcon[e.kind]} {eventText(e, name(e.driver_id))}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default SimulationPanel;
