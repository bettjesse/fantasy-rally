import { useState, type FormEvent } from 'react';
import { useDrivers, useManufacturers } from '../../hooks/useTeam';
import { useCreateDriver, useUpdateDriver } from '../../hooks/useAdmin';
import type { Driver } from '../../services/teamService';
import { inputClass, primaryButtonClass, secondaryButtonClass } from '../../utils/styles';
import ErrorMessage from '../common/ErrorMessage';
import Spinner from '../common/Spinner';

const DriverRow = ({ driver }: { driver: Driver }) => {
  const { data: manufacturers = [] } = useManufacturers();
  const update = useUpdateDriver();
  const [price, setPrice] = useState(driver.price);
  const [manufacturerId, setManufacturerId] = useState(driver.manufacturer_id ?? 0);
  const [confirmed, setConfirmed] = useState(driver.confirmed);
  const dirty = price !== driver.price || manufacturerId !== (driver.manufacturer_id ?? 0) || confirmed !== driver.confirmed;

  const onSave = () =>
    update.mutate({
      id: driver.id,
      input: { price, confirmed, ...(manufacturerId ? { manufacturer_id: manufacturerId } : {}) },
    });

  return (
    <tr className="border-b border-gray-800">
      <td className="px-2 py-2 text-white">
        {driver.name} <span className="text-gray-500 text-xs">{driver.nationality}</span>
        {update.isError && <div className="text-red-400 text-xs">{update.error.message}</div>}
      </td>
      <td className="px-2 py-2">
        <select className={inputClass} value={manufacturerId} onChange={(e) => setManufacturerId(Number(e.target.value))}>
          <option value={0} disabled>Choose…</option>
          {manufacturers.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </td>
      <td className="px-2 py-2">
        <input type="number" min={1} className={`${inputClass} w-20`} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      </td>
      <td className="px-2 py-2 text-center">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} aria-label="Confirmed" />
      </td>
      <td className="px-2 py-2 text-right">
        <button type="button" disabled={!dirty || update.isPending} onClick={onSave} className={secondaryButtonClass}>
          {update.isPending ? 'Saving…' : 'Save'}
        </button>
      </td>
    </tr>
  );
};

const DriversAdmin = () => {
  const drivers = useDrivers();
  const { data: manufacturers = [] } = useManufacturers();
  const create = useCreateDriver();
  const [form, setForm] = useState({ name: '', nationality: '', manufacturer_id: 0, price: 10, confirmed: true });

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    create.mutate(
      { ...form, manufacturer_id: form.manufacturer_id || null },
      { onSuccess: () => setForm({ name: '', nationality: '', manufacturer_id: 0, price: 10, confirmed: true }) },
    );
  };

  if (drivers.isLoading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
              <th className="px-2 py-2">Driver</th>
              <th className="px-2 py-2">Team</th>
              <th className="px-2 py-2">Price</th>
              <th className="px-2 py-2 text-center">Confirmed</th>
              <th className="px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {(drivers.data ?? []).map((d) => (
              <DriverRow key={`${d.id}-${d.updated_at}`} driver={d} />
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={onCreate} className="flex flex-wrap items-end gap-3 border-t border-gray-800 pt-4">
        <input className={inputClass} placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={`${inputClass} w-24`} placeholder="NAT" value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })} />
        <select className={inputClass} value={form.manufacturer_id} onChange={(e) => setForm({ ...form, manufacturer_id: Number(e.target.value) })}>
          <option value={0}>No team yet</option>
          {manufacturers.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
        <input type="number" min={1} className={`${inputClass} w-20`} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        <label className="text-gray-300 text-sm flex items-center gap-2">
          <input type="checkbox" checked={form.confirmed} onChange={(e) => setForm({ ...form, confirmed: e.target.checked })} /> Confirmed
        </label>
        <button type="submit" disabled={create.isPending} className={primaryButtonClass}>Add driver</button>
      </form>
      {create.isError && <ErrorMessage message={create.error.message} />}
    </div>
  );
};

export default DriversAdmin;
