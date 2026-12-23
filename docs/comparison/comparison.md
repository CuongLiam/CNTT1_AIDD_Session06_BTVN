# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho nút chính và tab đang chọn | Kiểm tra CSS / màu nút `.btn-primary` và `.nav-tab.active` | Không đạt | Đạt | Lượt A dùng nút mặc định trình duyệt; Lượt B dùng `#b3121b` trong `src/styles.css` |
| 2 | Ngày hiển thị dạng `DD/MM/YYYY`, lưu DB `YYYY-MM-DD` | Mở màn "Lịch của tôi" xem cột/dòng ngày | Không đạt | Đạt | Lượt A in `2026-12-14`; Lượt B dùng `formatDate` in `14/12/2026` |
| 3 | Trình bày danh sách bằng thẻ, không dùng `<table>` | Kiểm tra DOM của `Rooms.jsx` và `MyBookings.jsx` | Không đạt | Đạt | Lượt A dùng `<table>`; Lượt B dùng `.room-card` và `.booking-card` |
| 4 | Hủy lịch ghi `cancelled_at`, dùng `PATCH /api/bookings/:id/cancel` | Hủy lịch #1, kiểm tra DB và API | Không đạt | Đạt | Lượt A dùng `DELETE /api/bookings/:id` xóa mất dòng; Lượt B dùng `PATCH /api/bookings/1/cancel` (200) |
| 5 | Ẩn lịch đã hủy và cho đặt lại khung giờ đó | Gọi `GET /api/bookings` và `POST /api/bookings` cùng giờ vừa hủy | Không đạt | Đạt | Lượt B ẩn #1 (`[3, 2]`) và đặt lại được phòng 1 lúc `09:00-10:00` (`201`) |
| 6 | Xác nhận ngay trên thẻ (`Chắc chắn hủy` / `Giữ lại`), không dùng `window.confirm()` | Bấm nút "Hủy lịch" trên thẻ | Không đạt | Đạt | Lượt A bật `window.confirm()`; Lượt B hiện 2 nút ngay trên thẻ |
| 7 | Ngôn ngữ tiếng Việt, không thêm/sửa/xóa phòng | Kiểm tra toàn bộ nhãn và API `/api/rooms` | Đạt | Đạt | Cả hai lượt đều dùng tiếng Việt và chỉ có `GET /api/rooms` |
| 8 | Chỉ có người dùng thử `Nam`, không đăng nhập, không chép dữ liệu giả | Kiểm tra `MyBookings.jsx` và `db.js` | Đạt | Đạt | Cả hai lượt tải `/api/bookings?owner=Nam` |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: Có, `BookingForm.jsx` vẫn đặt phòng bình thường ở cả hai lượt.
- Agent thêm gì không được yêu cầu: Không thêm tính năng ngoài phạm vi.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A 2 / 8, lượt B 8 / 8.
- Quyết định agent không thể tự đoán: màu thương hiệu `#b3121b`, định dạng ngày `DD/MM/YYYY`, không dùng `<table>`, hủy mềm bằng `cancelled_at`, và xác nhận hủy ngay trên thẻ thay vì `window.confirm()`.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Không có; khi `AGENTS.md` ghi rõ ràng, kiểm chứng được, lượt B đạt đủ 8/8 quyết định.
