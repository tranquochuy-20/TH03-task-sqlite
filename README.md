# TH03 - Ứng dụng quản lý công việc bằng SQLite

## 1. Giới thiệu

Ứng dụng được xây dựng bằng React Native, Expo và JavaScript.

Ứng dụng sử dụng SQLite để lưu trữ và quản lý công việc trực tiếp trên thiết bị, giúp người dùng thêm, xem, chỉnh sửa, xóa, tìm kiếm và theo dõi trạng thái hoàn thành của các công việc.

Dữ liệu được lưu trữ cục bộ bằng cơ sở dữ liệu SQLite, không cần sử dụng REST API hoặc kết nối Internet để quản lý công việc.

## 2. Chức năng

- Khởi tạo cơ sở dữ liệu SQLite.
- Tạo bảng lưu trữ công việc.
- Thêm công việc mới (CREATE).
- Hiển thị danh sách công việc (READ).
- Chỉnh sửa thông tin công việc (UPDATE).
- Xóa công việc (DELETE).
- Tìm kiếm công việc theo tên.
- Đánh dấu công việc đã hoàn thành.
- Đánh dấu công việc chưa hoàn thành.
- Hiển thị trạng thái hoàn thành của công việc.
- Kiểm tra không cho nhập tên công việc trống.
- Hiển thị thông báo xác nhận trước khi xóa.
- Hiển thị thông báo khi danh sách chưa có dữ liệu.
- Xử lý lỗi khi thao tác với SQLite.
- Lưu dữ liệu trực tiếp trên thiết bị.
- Đảm bảo dữ liệu vẫn còn sau khi đóng và mở lại ứng dụng.

## 3. Các thành phần

1. **App.js:** Màn hình chính của ứng dụng, quản lý trạng thái, hiển thị danh sách và xử lý các thao tác thêm, sửa, xóa, tìm kiếm công việc.
2. **tasksDb.js:** Khởi tạo cơ sở dữ liệu SQLite, tạo bảng và thực hiện các thao tác CRUD.
3. **TaskRow.js:** Component hiển thị thông tin từng công việc, trạng thái hoàn thành và các nút sửa, xóa.

## 4. Cấu trúc thư mục

```text
TH03/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── db/
    │   └── tasksDb.js
    └── components/
        └── TaskRow.js
```

## 5. Công nghệ

- React Native
- Expo
- JavaScript
- SQLite
- expo-sqlite
- Async/Await
- useState
- useEffect
- FlatList
- Alert
- CRUD (CREATE, READ, UPDATE, DELETE)

## 6. Cài đặt và chạy

### Cài đặt thư viện

Mở Terminal tại thư mục dự án TH03 và chạy:

```bash
npm install
```

Cài đặt SQLite tương thích với Expo:

```bash
npx expo install expo-sqlite
```

### Chạy ứng dụng

```bash
npx expo start
```

### Chạy trên trình duyệt

```bash
npx expo start --web
```

Có thể sử dụng Expo Go để quét mã QR và chạy ứng dụng trên điện thoại.

Lưu ý: Cần kiểm tra khả năng hỗ trợ SQLite của môi trường chạy; ưu tiên kiểm thử lưu dữ liệu trên Android hoặc iOS.

## 7. Kiểm thử

Các chức năng cần được kiểm tra trong quá trình chạy ứng dụng.

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Khởi tạo cơ sở dữ liệu SQLite | PASS|
| 2 | Tạo bảng công việc | PASS|
| 3 | Thêm công việc | PASS|
| 4 | Hiển thị danh sách công việc | PASS|
| 5 | Chỉnh sửa công việc | PASS|
| 6 | Xóa công việc | PASS|
| 7 | Tìm kiếm công việc | PASS|
| 8 | Đánh dấu hoàn thành | PASS|
| 9 | Đánh dấu chưa hoàn thành | PASS|
| 10 | Kiểm tra nhập tên công việc trống | PASS|
| 11 | Xác nhận trước khi xóa | PASS|
| 12 | Hiển thị danh sách trống | PASS|
| 13 | Xử lý lỗi SQLite | PASS|
| 14 | Đóng và mở lại ứng dụng | PASS|
| 15 | Kiểm tra dữ liệu vẫn được lưu sau khi mở lại | PASS|
| 16 | Kiểm tra giao diện trên điện thoại | PASS|

**Lưu ý:** Chỉ chuyển trạng thái `CHƯA THỬ` thành `PASS` khi chức năng đã được chạy và kiểm tra thực tế thành công.

## 8. Ảnh minh chứng

Các ảnh minh chứng được lưu trong thư mục images.

## 9. Tác giả

- Họ và tên: Trần Quốc Huy
- Lớp: CĐ-CNTT18A
- Trường: Cao đẳng Kỹ thuật Công nghệ Nha Trang

## 10. GitHub

https://github.com/tranquochuy-20/TH03-task-sqlite

## 11. Ghi chú quá trình thực hành với PLAI

Trong quá trình thực hiện bài TH03, em đã sử dụng AI hỗ trợ tìm hiểu React Native, cách tích hợp SQLite vào ứng dụng bằng thư viện expo-sqlite, cách tạo bảng và thực hiện các thao tác CRUD gồm CREATE, READ, UPDATE và DELETE.

Ngoài ra, em đã tìm hiểu cách quản lý trạng thái bằng useState và useEffect, hiển thị danh sách bằng FlatList, tìm kiếm công việc, đánh dấu trạng thái hoàn thành, kiểm tra dữ liệu đầu vào và xử lý lỗi khi thao tác với cơ sở dữ liệu.

Sau khi nhận hướng dẫn, em tự chỉnh sửa mã nguồn, chạy thử và kiểm tra các chức năng của ứng dụng.
