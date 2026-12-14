import PageContainer from '../components/common/PageContainer';
import Card from '../components/common/Card';

const overall = [25, 17, 15, 12, 10, 8, 6, 4, 2, 1];
const bonus = [5, 4, 3, 2, 1];

const PointsTable = ({ title, points }: { title: string; points: number[] }) => (
  <div>
    <h3 className="text-white font-semibold mb-2">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {points.map((p, i) => (
        <div key={i} className="bg-[#0A0E17] border border-gray-700 rounded px-3 py-2 text-center min-w-14">
          <div className="text-gray-400 text-xs">P{i + 1}</div>
          <div className="text-white font-bold">{p}</div>
        </div>
      ))}
    </div>
  </div>
);

const Rules = () => (
  <PageContainer title="Rules & scoring" subtitle="How the game works in the 2027 season">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Build your team">
        <ul className="list-disc pl-5 space-y-2 text-gray-300">
          <li>For every rally, pick <strong className="text-white">5 drivers</strong> and <strong className="text-white">1 constructor</strong>.</li>
          <li>You have a budget of <strong className="text-white">$100M</strong>. Each driver and constructor has a price.</li>
          <li>You can edit your team as often as you like until the rally starts. Then it's locked.</li>
          <li>Drivers marked <em>Unconfirmed</em> are expected to race in 2027 but haven't been officially announced.</li>
          <li>Create a private league and share its code to compete with friends.</li>
        </ul>
      </Card>

      <Card title="How you score">
        <p className="text-gray-300 mb-4">
          Points follow the official WRC 2027 system. Your team scores the points of each of your 5 drivers, plus your
          constructor's points: the total of that constructor's <strong className="text-white">best two drivers</strong> on the rally.
        </p>
        <div className="space-y-4">
          <PointsTable title="Overall classification" points={overall} />
          <PointsTable title="Super Sunday (final day)" points={bonus} />
          <PointsTable title="Power Stage" points={bonus} />
        </div>
      </Card>

      <Card title="Example" className="lg:col-span-2">
        <p className="text-gray-300">
          Your driver wins the rally (25), is fastest on Super Sunday (5) and wins the Power Stage (5): <strong className="text-white">35 points</strong>.
          If his teammate finishes 2nd overall (17) and you picked their constructor, the constructor adds 35 + 17 ={' '}
          <strong className="text-white">52 points</strong>.
        </p>
      </Card>
    </div>
  </PageContainer>
);

export default Rules;
