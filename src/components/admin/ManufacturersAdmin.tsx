import { useState, type FormEvent } from 'react';
import { useManufacturers } from '../../hooks/useTeam';
import { useCreateManufacturer, useUpdateManufacturer } from '../../hooks/useAdmin';
import type { Manufacturer } from '../../services/teamService';
import { inputClass, primaryButtonClass, secondaryButtonClass } from '../../utils/styles';
import ErrorMessage from '../common/ErrorMessage';
import Spinner from '../common/Spinner';

const ManufacturerRow = ({ manufacturer }: { manufacturer: Manufacturer }) => {
  const update = useUpdateManufacturer();
  const [car, setCar] = useState(manufacturer.car);
  const [price, setPrice] = useState(manufacturer.price);
  const [confirmed, setConfirmed] = useState(manufacturer.confirmed);
  const dirty = car !== manufacturer.car || price !== manufacturer.price || confirmed !== manufacturer.confirmed;

  return (
    <tr className="border-b border-gray-800">
      <td className="px-2 py-2 text-white">
        {manufacturer.name}
        {update.isError && <div className="text-red-400 text-xs">{update.error.message}</div>}
      </td>
      <td className="px-2 py-2">
        <input className={`${inputClass} w-64`} value={car} onChange={(e) => setCar(e.target.value)} />
      </td>
      <td className="px-2 py-2">
        <input type="number" min={1} className={`${inputClass} w-20`} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      </td>
      <td className="px-2 py-2 text-center">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} aria-label="Confirmed" />
      </td>
      <td className="px-2 py-2 text-right">
        <button
          type="button"
          disabled={!dirty || update.isPending}
          onClick={() => update.mutate({ id: manufacturer.id, input: { car, price, confirmed } })}
          className={secondaryButtonClass}
        >
          {update.isPending ? 'Saving…' : 'Save'}
        </button>
      </td>
    </tr>
  );
};

const ManufacturersAdmin = () => {
  const manufacturers = useManufacturers();
  const create = useCreateManufacturer();
  const [form, setForm] = useState({ name: '', car: '', price: 10, confirmed: true });

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    create.mutate(form, { onSuccess: () => setForm({ name: '', car: '', price: 10, confirmed: true }) });
  };

  if (manufacturers.isLoading) return <Spinner />;

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs">
              <th className="px-2 py-2">Constructor</th>
              <th className="px-2 py-2">Car</th>
              <th className="px-2 py-2">Price</th>
              <th className="px-2 py-2 text-center">Confirmed</th>
              <th className="px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {(manufacturers.data ?? []).map((m) => (
              <ManufacturerRow key={`${m.id}-${m.updated_at}`} manufacturer={m} />
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={onCreate} className="flex flex-wrap items-end gap-3 border-t border-gray-800 pt-4">
        <input className={inputClass} placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} placeholder="Car" value={form.car} onChange={(e) => setForm({ ...form, car: e.target.value })} />
        <input type="number" min={1} className={`${inputClass} w-20`} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        <label className="text-gray-300 text-sm flex items-center gap-2">
          <input type="checkbox" checked={form.confirmed} onChange={(e) => setForm({ ...form, confirmed: e.target.checked })} /> Confirmed
        </label>
        <button type="submit" disabled={create.isPending} className={primaryButtonClass}>Add constructor</button>
      </form>
      {create.isError && <ErrorMessage message={create.error.message} />}
    </div>
  );
};

export default ManufacturersAdmin;
