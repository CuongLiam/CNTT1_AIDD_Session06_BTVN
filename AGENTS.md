# Quy ước dự án đặt phòng họp

1. **Màu chủ đạo:** Nút chính (`.btn-primary`) và tab/mục đang chọn dùng màu đỏ `#b3121b`.
2. **Định dạng ngày:** Hiển thị ngày cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); trong cơ sở dữ liệu `bookings` vẫn lưu `YYYY-MM-DD`.
3. **Trình bày dạng thẻ:** Danh sách phòng họp và danh sách lịch đặt đều trình bày bằng thẻ (`.room-card`, `.booking-card`), không dùng `<table>`.
4. **Hủy lịch không xóa dữ liệu:** Bảng `bookings` có cột `cancelled_at TEXT`. API hủy là `PATCH /api/bookings/:id/cancel` ghi thời điểm hủy vào `cancelled_at`, không dùng `DELETE`.
5. **Ẩn lịch đã hủy & cho đặt lại:** `GET /api/bookings` chỉ trả các lịch có `cancelled_at IS NULL`; `POST /api/bookings` chỉ kiểm tra trùng giờ với các lịch có `cancelled_at IS NULL`.
6. **Xác nhận trước khi hủy:** Bấm hủy lịch phải hiện xác nhận ngay trên thẻ (`Chắc chắn hủy` / `Giữ lại`), không dùng `window.confirm()`.
7. **Ngôn ngữ tiếng Việt:** Mọi nhãn giao diện, nút bấm và thông báo lỗi đều dùng tiếng Việt.
8. **Quản lý phòng:** Không có chức năng thêm, sửa, xóa phòng họp trên giao diện hay API.
9. **Người dùng thử & dữ liệu thật:** Chỉ có một người dùng thử là `Nam`, chưa làm đăng nhập; không chép tên, ảnh hay dữ liệu giả từ mockup vào app.
