# Hướng dẫn cho agent

Đọc trước khi làm: `D:\QGithub\WebAppTest\ImageWedding\README.md`. File đó có hướng dẫn đầy đủ về các dự án thiệp cưới: source, cách hoạt động, triển khai, link repo/GitHub Pages, kho ảnh và template, quy ước làm việc.

Tóm tắt:

- Repo gốc là `D:\QGithub\WebAppTest\wedding-webapp-example`, tính năng mới làm ở đây. Thiệp của từng cặp đôi (`WeddingInvitation-<Tên>`) là bản copy của repo gốc. Đang làm ở repo cặp đôi mà đổi tính năng thì sửa cả repo gốc.
- Nội dung thiệp chỉ nằm trong `assets/js/config-setting.js` (sửa qua trang `Setting/`) và ảnh/nhạc trong `assets/`. Không sửa tay `config-groom.js` / `config-bride.js`.
- Test: `node tests/setting-model.test.js`. Xem trước bản deploy: `node scripts/build-site.js` rồi mở `_site/`. Push `main` thì GitHub Actions tự test và deploy GitHub Pages.
- Ảnh agent tự tạo (nền, hoạ tiết) lưu vào `D:\QGithub\WebAppTest\ImageWedding` trước, rồi chép bản cần dùng vào `assets/images/` của repo.
- Trả lời người dùng bằng tiếng Việt. Không commit/push khi chưa được yêu cầu.
