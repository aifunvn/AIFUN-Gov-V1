import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import More from './pages/More';
import NotFound from './pages/NotFound';
import HoDanList from './pages/hodan/HoDanList';
import HoDanForm from './pages/hodan/HoDanForm';
import HoDanDetail from './pages/hodan/HoDanDetail';
import PhanAnhList from './pages/phananh/PhanAnhList';
import PhanAnhForm from './pages/phananh/PhanAnhForm';
import PhanAnhDetail from './pages/phananh/PhanAnhDetail';
import ThongBaoList from './pages/thongbao/ThongBaoList';
import ThongBaoForm from './pages/thongbao/ThongBaoForm';
import KhoanThuList from './pages/khoanthu/KhoanThuList';
import KhoanThuForm from './pages/khoanthu/KhoanThuForm';
import KhoanThuDetail from './pages/khoanthu/KhoanThuDetail';
import BaoCao from './pages/baocao/BaoCao';
import CaiDat from './pages/caidat/CaiDat';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/them"
            element={
              <ProtectedRoute>
                <More />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ho-dan"
            element={
              <ProtectedRoute>
                <HoDanList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ho-dan/moi"
            element={
              <ProtectedRoute>
                <HoDanForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ho-dan/:id"
            element={
              <ProtectedRoute>
                <HoDanDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ho-dan/:id/sua"
            element={
              <ProtectedRoute>
                <HoDanForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/phan-anh"
            element={
              <ProtectedRoute>
                <PhanAnhList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/phan-anh/moi"
            element={
              <ProtectedRoute>
                <PhanAnhForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/phan-anh/:id"
            element={
              <ProtectedRoute>
                <PhanAnhDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/thong-bao"
            element={
              <ProtectedRoute>
                <ThongBaoList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/thong-bao/moi"
            element={
              <ProtectedRoute>
                <ThongBaoForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/khoan-thu"
            element={
              <ProtectedRoute>
                <KhoanThuList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/khoan-thu/moi"
            element={
              <ProtectedRoute>
                <KhoanThuForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/khoan-thu/:id"
            element={
              <ProtectedRoute>
                <KhoanThuDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bao-cao"
            element={
              <ProtectedRoute>
                <BaoCao />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cai-dat"
            element={
              <ProtectedRoute>
                <CaiDat />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
