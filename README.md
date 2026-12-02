# Khám phá Du lịch và Ẩm thực Ninh Bình

Ứng dụng web tương tác giới thiệu danh thắng di sản, mô hình địa hình 3D, tinh hoa ẩm thực và trò chơi đố vui tỉnh Ninh Bình dành cho học sinh và du khách.

## Hướng dẫn đưa lên GitHub Pages không bị lỗi

Vì dự án sử dụng React + TypeScript + Vite (không chạy trực tiếp file `.tsx` thô trên trình duyệt), bạn cần để GitHub tự động build ra thư mục `dist`:

1. Đẩy toàn bộ mã nguồn (bao gồm thư mục `.github/workflows/deploy.yml`) lên kho lưu trữ GitHub của bạn.
2. Trên GitHub, vào **Settings** → **Pages**.
3. Tại mục **Build and deployment → Source**, chọn **GitHub Actions** (không chọn `Deploy from a branch`).
4. Vào tab **Actions** chờ workflow `Deploy to GitHub Pages` chạy xong (~1 phút) rồi mở đường dẫn trang web được cấp.

## Chạy thử trên máy cá nhân

```bash
npm install
npm run dev
```

Để đóng gói bản hoàn chỉnh (`dist/`):

```bash
npm run build
```
