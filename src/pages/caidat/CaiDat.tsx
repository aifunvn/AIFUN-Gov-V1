import { useState } from 'react';
import Layout from '../../components/layout/Layout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useToDanPho } from '../../hooks/useToDanPho';
import { useProfiles, updateProfile } from '../../hooks/useProfiles';
import type { VaiTro } from '../../types';

const vaiTroLabel: Record<string, string> = {
  truong_thon: 'Truong thon',
  pho_thon: 'Pho thon',
  can_bo_xa: 'Can bo xa',
  nguoi_dan: 'Nguoi dan',
};

export default function CaiDat() {
  const { profile, signOut } = useAuth();
  const { data: toList, refetch: refetchTo } = useToDanPho();
  const { data: profiles, refetch: refetchProfiles } = useProfiles();
  const [tenTo, setTenTo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isAdmin = profile?.vai_tro === 'truong_thon';

  const handleAddTo = async () => {
    if (!tenTo.trim()) return;
    setSubmitting(true);
    await supabase.from('to_dan_pho').insert({ ten_to: tenTo });
    setTenTo('');
    await refetchTo();
    setSubmitting(false);
  };

  const handleChangeRole = async (id: string, vaiTro: string) => {
    await updateProfile(id, { vai_tro: vaiTro as VaiTro });
    refetchProfiles();
  };

  const handleChangeTo = async (id: string, toId: string) => {
    await updateProfile(id, { to_id: toId || null });
    refetchProfiles();
  };

  return (
    <Layout title="Cai dat" showBack>
      <Card className="mb-4">
        <p className="font-bold text-gray-900">{profile?.ho_ten}</p>
        <p className="text-sm text-gray-500">{vaiTroLabel[profile?.vai_tro ?? ''] ?? '—'}</p>
        <p className="text-sm text-gray-500">{profile?.so_dien_thoai}</p>
      </Card>

      <Card className="mb-4">
        <h3 className="font-bold text-gray-900 mb-3">Danh sach to / xom</h3>
        <div className="space-y-1 mb-3">
          {toList.map((t) => (
            <p key={t.id} className="text-sm text-gray-700">
              - {t.ten_to}
            </p>
          ))}
        </div>
        <Input placeholder="Ten to moi, vd: To 5" value={tenTo} onChange={(e) => setTenTo(e.target.value)} />
        <Button fullWidth onClick={handleAddTo} disabled={submitting}>
          Them to
        </Button>
      </Card>

      {isAdmin && (
        <Card className="mb-4">
          <h3 className="font-bold text-gray-900 mb-3">Tai khoan trong thon</h3>
          <p className="text-xs text-gray-400 mb-3">
            Tao tai khoan moi qua Supabase Authentication, sau do phan quyen tai day.
          </p>
          <div className="space-y-3">
            {profiles.map((p) => (
              <div key={p.id} className="border border-gray-100 rounded-xl p-3">
                <p className="font-semibold text-gray-900">{p.ho_ten}</p>
                <div className="flex gap-2 mt-2">
                  <Select value={p.vai_tro} onChange={(e) => handleChangeRole(p.id, e.target.value)} className="flex-1">
                    <option value="truong_thon">Truong thon</option>
                    <option value="pho_thon">Pho thon</option>
                    <option value="can_bo_xa">Can bo xa</option>
                    <option value="nguoi_dan">Nguoi dan</option>
                  </Select>
                  <Select value={p.to_id ?? ''} onChange={(e) => handleChangeTo(p.id, e.target.value)} className="flex-1">
                    <option value="">-- To --</option>
                    {toList.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.ten_to}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Button variant="danger" fullWidth onClick={signOut}>
        Dang xuat
      </Button>
    </Layout>
  );
}
