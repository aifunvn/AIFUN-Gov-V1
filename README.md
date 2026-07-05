# Quan ly thon thong minh - MVP V1

Web app quan ly ho dan, nhan khau, phan anh, thong bao, khoan thu va bao cao cho xa.
React + TypeScript + Vite + Tailwind CSS + Supabase. Uu tien giao dien dien thoai.

## Cai dat

1. Cai thu vien:
```
npm install
```

2. Tao file `.env` tu `.env.example`, dien thong tin project Supabase:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

3. Chay file `supabase/migrations/0001_init.sql` trong Supabase SQL Editor de tao bang du lieu.

4. Tao tai khoan dang nhap dau tien (Truong thon) qua Supabase Dashboard > Authentication > Add user.
   He thong se tu tao ho so trong bang `profiles` voi vai tro mac dinh la truong_thon.

5. Chay du an:
```
npm run dev
```

6. Build production:
```
npm run build
```
