# THANH HUY — Ôn luyện Lịch sử 10

Ứng dụng ôn tập môn Lịch sử lớp 10 theo bộ sách **Kết nối tri thức với cuộc sống**.

## Tính năng

- **Ôn tập theo bài** — 14 bài, lý thuyết đầy đủ bám sát SGK, thẻ ghi nhớ
- **Bản đồ & sơ đồ tương tác** — bản đồ lịch sử (vẽ theo địa lý thực), dòng thời gian, sơ đồ kiến thức cho cả 14 bài
- **Đề kiểm tra định kì** — 4 kì thi, 3 mức độ (Trung bình / Khá / Giỏi), đổi câu hỏi ngẫu nhiên, chấm điểm tự động
- **Gia sư AI** — hỏi đáp kiến thức, 3 phong cách giảng

## Chạy tại máy

```bash
npm install
npm run dev
```

## Triển khai lên Vercel

1. Đẩy mã nguồn lên GitHub
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repository này
3. Vercel tự nhận diện Vite, bấm **Deploy**

## Cấu hình gia sư AI

Phần gia sư AI cần khóa API của Anthropic:

1. Lấy khóa tại [console.anthropic.com](https://console.anthropic.com)
2. Trên Vercel: **Settings → Environment Variables**
3. Thêm biến: tên `ANTHROPIC_API_KEY`, giá trị là khóa của bạn
4. Deploy lại

Khóa API được giữ ở phía máy chủ (`api/giasu.js`), không lộ ra trình duyệt.

Nếu chưa cấu hình khóa, các phần khác của app vẫn chạy bình thường; chỉ riêng gia sư AI sẽ báo lỗi.

## Cấu trúc

```
├── api/giasu.js          # Serverless function gọi API Claude
├── src/
│   ├── App.jsx           # Giao diện chính
│   ├── data_chu_de.js    # Lý thuyết 14 bài
│   ├── data_de_kiem_tra.js  # Ngân hàng câu hỏi
│   ├── data_ban_do.js    # Dữ liệu bản đồ
│   ├── data_dong_thoi_gian.js
│   └── data_so_do.js
└── index.html
```

## Lưu ý về nội dung

Nội dung lý thuyết được biên soạn bám sát SGK Lịch sử 10 (Kết nối tri thức). Bộ câu hỏi kiểm tra do soạn thêm dựa trên lý thuyết đó — **nên nhờ giáo viên rà lại đáp án trước khi dùng chính thức**.

Các bản đồ Việt Nam và Đông Nam Á là sơ đồ hóa để nhớ vùng phân bố, không dùng tra cứu địa lý.
