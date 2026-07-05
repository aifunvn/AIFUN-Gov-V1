export type VaiTro = 'truong_thon' | 'pho_thon' | 'can_bo_xa' | 'nguoi_dan';

export interface Profile {
  id: string;
  ho_ten: string;
  so_dien_thoai: string | null;
  vai_tro: VaiTro;
  to_id: string | null;
  trang_thai: string;
}

export interface ToDanPho {
  id: string;
  ten_to: string;
  ghi_chu: string | null;
}

export interface HoDan {
  id: string;
  ten_chu_ho: string;
  dia_chi: string;
  so_nha: string | null;
  to_id: string | null;
  so_dien_thoai: string | null;
  ghi_chu: string | null;
  created_at: string;
  to_dan_pho?: ToDanPho;
}

export type GioiTinh = 'nam' | 'nu' | 'khac';
export type TinhTrangCuTru = 'thuong_tru' | 'tam_tru' | 'tam_vang';

export interface NhanKhau {
  id: string;
  ho_dan_id: string;
  ho_ten: string;
  ngay_sinh: string | null;
  gioi_tinh: GioiTinh | null;
  quan_he_voi_chu_ho: string | null;
  tinh_trang_cu_tru: TinhTrangCuTru;
  ngay_cap_nhat: string;
}

export type TrangThaiPhanAnh = 'moi' | 'dang_xu_ly' | 'da_xu_ly';

export interface PhanAnh {
  id: string;
  ho_dan_id: string | null;
  nguoi_gui: string | null;
  loai_phan_anh: string;
  noi_dung: string;
  hinh_anh_url: string | null;
  trang_thai: TrangThaiPhanAnh;
  ghi_chu_xu_ly: string | null;
  ngay_tao: string;
  ngay_xu_ly: string | null;
  ho_dan?: HoDan;
}

export interface ThongBao {
  id: string;
  tieu_de: string;
  noi_dung: string;
  doi_tuong_nhan: string;
  nguoi_tao: string | null;
  ngay_gui: string;
}

export interface KhoanThu {
  id: string;
  ten_quy: string;
  so_tien_moi_ho: number;
  han_thu: string | null;
  ngay_tao: string;
}

export type TrangThaiThu = 'chua_dong' | 'da_dong';

export interface ChiTietThu {
  id: string;
  khoan_thu_id: string;
  ho_dan_id: string;
  so_tien_da_dong: number;
  trang_thai: TrangThaiThu;
  ngay_dong: string | null;
  ho_dan?: HoDan;
}

export interface BaoCao {
  id: string;
  ky_bao_cao: string;
  tong_ho: number;
  tong_nhan_khau: number;
  tong_phan_anh_xu_ly: number;
  tong_thu_quy: number;
  ngay_xuat: string;
}
