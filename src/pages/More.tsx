import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';

const items = [
  { to: '/thong-bao', label: 'Thong bao thon', icon: '📢' },
  { to: '/bao-cao', label: 'Bao cao gui xa', icon: '📊' },
  { to: '/cai-dat', label: 'Cai dat', icon: '⚙️' },
];

export default function More() {
  return (
    <Layout title="Them">
      <div className="space-y-3">
        {items.map((i) => (
          <Link key={i.to} to={i.to}>
            <Card className="flex items-center gap-3">
              <span className="text-2xl">{i.icon}</span>
              <span className="font-semibold text-gray-900">{i.label}</span>
            </Card>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
