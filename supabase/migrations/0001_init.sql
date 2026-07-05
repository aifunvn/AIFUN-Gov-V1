-- ============================================================
-- QUAN LY THON THONG MINH - MVP V1
-- Schema khoi tao Supabase (Postgres)
-- ============================================================

create extension if not exists "uuid-ossp";

create type vai_tro_enum as enum ('truong_thon','pho_thon','can_bo_xa','nguoi_dan');
create type gioi_tinh_enum as enum ('nam','nu','khac');
create type cu_tru_enum as enum ('thuong_tru','tam_tru','tam_vang');
create type trang_thai_phan_anh_enum as enum ('moi','dang_xu_ly','da_xu_ly');
create type trang_thai_thu_enum as enum ('chua_dong','da_dong');

-- To dan pho
create table to_dan_pho (
  id uuid primary key default uuid_generate_v4(),
  ten_to text not null,
  ghi_chu text
);

-- Ho so nguoi dung (mo rong tu auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  ho_ten text not null,
  so_dien_thoai text,
  vai_tro vai_tro_enum not null default 'pho_thon',
  to_id uuid references to_dan_pho(id) on delete set null,
  trang_thai text not null default 'active'
);

-- Ho dan
create table ho_dan (
  id uuid primary key default uuid_generate_v4(),
  ten_chu_ho text not null,
  dia_chi text not null,
  so_nha text,
  to_id uuid references to_dan_pho(id) on delete set null,
  so_dien_thoai text,
  ghi_chu text,
  created_at timestamptz not null default now()
);

-- Nhan khau
create table nhan_khau (
  id uuid primary key default uuid_generate_v4(),
  ho_dan_id uuid not null references ho_dan(id) on delete cascade,
  ho_ten text not null,
  ngay_sinh date,
  gioi_tinh gioi_tinh_enum,
  quan_he_voi_chu_ho text,
  tinh_trang_cu_tru cu_tru_enum not null default 'thuong_tru',
  ngay_cap_nhat timestamptz not null default now()
);

-- Phan anh - kien nghi
create table phan_anh (
  id uuid primary key default uuid_generate_v4(),
  ho_dan_id uuid references ho_dan(id) on delete set null,
  nguoi_gui text,
  loai_phan_anh text not null,
  noi_dung text not null,
  hinh_anh_url text,
  trang_thai trang_thai_phan_anh_enum not null default 'moi',
  ghi_chu_xu_ly text,
  ngay_tao timestamptz not null default now(),
  ngay_xu_ly timestamptz
);

-- Thong bao thon
create table thong_bao (
  id uuid primary key default uuid_generate_v4(),
  tieu_de text not null,
  noi_dung text not null,
  doi_tuong_nhan text not null default 'toan_thon',
  nguoi_tao uuid references profiles(id) on delete set null,
  ngay_gui timestamptz not null default now()
);

-- Dot thu quy
create table khoan_thu (
  id uuid primary key default uuid_generate_v4(),
  ten_quy text not null,
  so_tien_moi_ho numeric(14,0) not null default 0,
  han_thu date,
  ngay_tao timestamptz not null default now()
);

-- Chi tiet thu theo tung ho
create table chi_tiet_thu (
  id uuid primary key default uuid_generate_v4(),
  khoan_thu_id uuid not null references khoan_thu(id) on delete cascade,
  ho_dan_id uuid not null references ho_dan(id) on delete cascade,
  so_tien_da_dong numeric(14,0) not null default 0,
  trang_thai trang_thai_thu_enum not null default 'chua_dong',
  ngay_dong timestamptz
);

-- Bao cao da xuat
create table bao_cao (
  id uuid primary key default uuid_generate_v4(),
  ky_bao_cao text not null,
  tong_ho int not null default 0,
  tong_nhan_khau int not null default 0,
  tong_phan_anh_xu_ly int not null default 0,
  tong_thu_quy numeric(14,0) not null default 0,
  ngay_xuat timestamptz not null default now(),
  file_url text
);

-- Trigger tu dong tao profile khi co user moi dang ky qua Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, ho_ten, vai_tro)
  values (new.id, coalesce(new.raw_user_meta_data->>'ho_ten', new.email), 'truong_thon');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Bat Row Level Security
alter table to_dan_pho enable row level security;
alter table profiles enable row level security;
alter table ho_dan enable row level security;
alter table nhan_khau enable row level security;
alter table phan_anh enable row level security;
alter table thong_bao enable row level security;
alter table khoan_thu enable row level security;
alter table chi_tiet_thu enable row level security;
alter table bao_cao enable row level security;

-- Chinh sach: nguoi dung da dang nhap duoc thao tac (MVP noi bo 1 thon)
create policy "authenticated full access" on to_dan_pho for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "profiles select all" on profiles for select using (auth.role() = 'authenticated');
create policy "profiles update by authenticated" on profiles for update using (auth.role() = 'authenticated');
create policy "authenticated full access" on ho_dan for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on nhan_khau for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on phan_anh for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on thong_bao for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on khoan_thu for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on chi_tiet_thu for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "authenticated full access" on bao_cao for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Du lieu mau ban dau
insert into to_dan_pho (ten_to) values ('To 1'), ('To 2'), ('To 3');
