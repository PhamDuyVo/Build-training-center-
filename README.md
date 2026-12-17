# Backend API - Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin về trung tâm đào tạo tin học và danh sách các khóa học.

## Danh sách API

| Chức năng | Phương thức | Endpoint | Mô tả |
| :--- | :--- | :--- | :--- |
| Kiểm tra trạng thái Server | `GET` | `/health` | Trả về trạng thái hoạt động của Server |
| Lấy thông tin trung tâm | `GET` | `/api/center` | Trả về tên, địa chỉ, số điện thoại, email trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Trả về toàn bộ khóa học (`?status=true` để lọc khóa đang mở) |
| Xem chi tiết khóa học | `GET` | `/api/courses/:id` | Trả về chi tiết khóa học theo `id`, trả về `404` nếu không tồn tại |
| Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm kiếm khóa học theo tên (không phân biệt hoa/thường) |

## Cài đặt và chạy local

```bash
npm install
npm start
```

Server chạy mặc định tại: `http://localhost:3000`

## Triển khai trên Render

- **Build Command:** `npm install`
- **Start Command:** `npm start`
