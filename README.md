# checkin.neocosmo

Trang đăng ký sự kiện DenEast Year-End Party 2026 của NeoCosmo, chạy tại https://checkin.neocosmo.vn qua Cloudflare Pages.

## Cấu trúc

| File | Nội dung |
| --- | --- |
| `index.html` | Trang đăng ký (form, trang cảm ơn). HTML tĩnh, không cần build. |
| `banner.jpg` | Banner sự kiện. |
| `apps-script/Code.gs` | Code Google Apps Script nhận đăng ký và ghi vào Google Sheets. Không được Cloudflare dùng; chỉ lưu để tham khảo. |

## Luồng dữ liệu

Khách gửi form → `SCRIPT_URL` (Apps Script web app) → ghi 1 dòng vào Google Sheets "DenEast YEP 2026 - Dang ky" (cột Thời gian, Họ tên, Bộ phận, Mã NV). Mỗi mã NV chỉ ghi một lần; gửi lại sẽ nhận thông báo "đã đăng ký".

## Cập nhật

- Đẩy code lên nhánh `main`: Cloudflare Pages tự cập nhật trang trong khoảng 1 phút.
- Cloudflare Pages: Framework preset None, build command để trống, output directory `/`.
- Đổi link Apps Script: sửa dòng `const SCRIPT_URL = "..."` trong `index.html`.
