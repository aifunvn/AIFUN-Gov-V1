import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import EmptyState from '../../components/ui/EmptyState';
import Spinner from '../../components/ui/Spinner';
import { useHoDan } from '../../hooks/useHoDan';

export default function HoDanList() {
  const [search, setSearch] = useState('');
  const { data, loading } = useHoDan(search);

  return (
    <Layout title="Ho dan">
      <Input placeholder="Tim theo ten chu ho..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <Link to="/ho-dan/moi" className="block mb-4">
        <div className="bg-green-600 text-white text-center rounded-xl py-3 font-semibold">+ Them ho dan</div>
      </Link>
      {loading ? (
        <Spinner />
      ) : data.length === 0 ? (
        <EmptyState message="Chua co ho dan nao." />
      ) : (
        <div className="space-y-3">
          {data.map((h) => (
            <Link key={h.id} to={`/ho-dan/${h.id}`}>
              <Card>
                <p className="font-bold text-gray-900">{h.ten_chu_ho}</p>
                <p className="text-sm text-gray-500">
                  {h.dia_chi} {h.so_nha ? `- So nha ${h.so_nha}` : ''}
                </p>
                {h.to_dan_pho && <p className="text-sm text-gray-400">To: {h.to_dan_pho.ten_to}</p>}
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
