import { useApplyPrices, usePricePreview } from '../../hooks/useAdmin';
import { formatPrice } from '../../utils/team';
import { primaryButtonClass, secondaryButtonClass } from '../../utils/styles';
import ErrorMessage from '../common/ErrorMessage';
import Spinner from '../common/Spinner';

interface PricePanelProps {
  rallyId: number;
  hasResults: boolean;
}

const changeText = (n: number) => (n > 0 ? `▲ +${n}` : n < 0 ? `▼ ${n}` : '–');
const changeClass = (n: number) => (n > 0 ? 'text-green-400' : n < 0 ? 'text-red-400' : 'text-gray-500');

const PricePanel = ({ rallyId, hasResults }: PricePanelProps) => {
  const preview = usePricePreview(rallyId, hasResults);
  const apply = useApplyPrices();
  const report = preview.data;

  return (
    <section className="rounded-lg border border-gray-800 p-4 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-white font-semibold">Price changes</h3>
        {report && (
          <span className={`text-xs font-semibold ${report.applied ? 'text-green-400' : 'text-yellow-300'}`}>
            {report.applied ? 'Applied to driver prices' : 'Not applied yet'}
          </span>
        )}
      </div>
      <p className="text-gray-400 text-sm">
        Each driver is expected to score the WRC1 points for their price rank (most expensive 25, then 17, 15…). Every 8
        points above or below that moves their price by {formatPrice(1)}, at most {formatPrice(2)} per rally. Apply once
        the results are final; applying again after a correction replaces the earlier change. On a shortened rally points
        are reduced but expectations aren't, so you may want to skip it.
      </p>

      {!hasResults && <p className="text-gray-500 text-sm">Save this rally's results to see the price changes.</p>}
      {hasResults && preview.isLoading && <Spinner />}
      {preview.isError && <ErrorMessage message={preview.error.message} />}

      {report && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
                  <th className="px-2 py-2">Driver</th>
                  <th className="px-2 py-2 text-right">Points</th>
                  <th className="px-2 py-2 text-right">Expected</th>
                  <th className="px-2 py-2 text-right">Price</th>
                  <th className="px-2 py-2 text-right">Change</th>
                </tr>
              </thead>
              <tbody>
                {report.moves.map((m) => (
                  <tr key={m.driver_id} className="border-b border-gray-800">
                    <td className="px-2 py-2">
                      <div className="text-white">{m.name}</div>
                      <div className="text-gray-500 text-xs">{m.team}</div>
                    </td>
                    <td className="px-2 py-2 text-right text-white">{m.points}</td>
                    <td className="px-2 py-2 text-right text-gray-400">{m.expected}</td>
                    <td className="px-2 py-2 text-right text-gray-300 whitespace-nowrap">
                      {formatPrice(m.old_price)} → <span className="text-white font-semibold">{formatPrice(m.new_price)}</span>
                    </td>
                    <td className={`px-2 py-2 text-right font-semibold ${changeClass(m.change)}`}>{changeText(m.change)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {apply.isError && <ErrorMessage message={apply.error.message} />}
          <button
            type="button"
            onClick={() => apply.mutate(rallyId)}
            disabled={apply.isPending}
            className={report.applied ? secondaryButtonClass : primaryButtonClass}
          >
            {apply.isPending ? 'Applying...' : report.applied ? 'Re-apply price changes' : 'Apply price changes'}
          </button>
        </>
      )}
    </section>
  );
};

export default PricePanel;
