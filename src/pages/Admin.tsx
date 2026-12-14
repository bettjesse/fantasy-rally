import { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import PageContainer from '../components/common/PageContainer';
import Card from '../components/common/Card';
import ResultsAdmin from '../components/admin/ResultsAdmin';
import DriversAdmin from '../components/admin/DriversAdmin';
import ManufacturersAdmin from '../components/admin/ManufacturersAdmin';
import RalliesAdmin from '../components/admin/RalliesAdmin';

const tabs = {
  results: { label: 'Results', component: ResultsAdmin },
  drivers: { label: 'Drivers', component: DriversAdmin },
  manufacturers: { label: 'Constructors', component: ManufacturersAdmin },
  rallies: { label: 'Rallies', component: RalliesAdmin },
} as const;

type Tab = keyof typeof tabs;

const Admin = () => {
  const isAdmin = useAppSelector((s) => s.auth.user?.is_admin ?? false);
  const [tab, setTab] = useState<Tab>('results');

  if (!isAdmin) {
    return (
      <PageContainer title="Not authorized">
        <p className="text-gray-400">This page is only for game admins.</p>
      </PageContainer>
    );
  }

  const Active = tabs[tab].component;
  return (
    <PageContainer title="Admin" subtitle="Enter results and manage game data">
      <div className="flex gap-2 mb-6 border-b border-gray-800">
        {(Object.keys(tabs) as Tab[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-4 py-2 font-medium ${tab === key ? 'text-white border-b-2 border-[#FF3A2F]' : 'text-gray-500 hover:text-gray-300'}`}
          >
            {tabs[key].label}
          </button>
        ))}
      </div>
      <Card>
        <Active />
      </Card>
    </PageContainer>
  );
};

export default Admin;
