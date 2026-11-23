# Wedding Webapp Example

Thiệp cưới online dạng web tĩnh (HTML/CSS/JS thuần, không cần cài đặt hay build).

- Có 2 thiệp: **nhà trai** và **nhà gái**.
- Toàn bộ nội dung chỉnh sửa trong **một trang Setting**.
- Mở trực tiếp bằng trình duyệt, hoặc publish miễn phí bằng GitHub Pages.

## Bắt đầu nhanh

1. Mở `Setting/index.html` bằng **Chrome hoặc Edge**.
2. Sửa nội dung, rồi bấm **Lưu & cập nhật 2 thiệp**.
3. Lần đầu lưu: chọn **thư mục gốc của project** và cho phép Chrome sửa file.
4. Mở `index.html`, chọn thiệp để xem kết quả.

## Cấu trúc

```text
index.html                    Trang chọn thiệp (nhà trai / nhà gái)
Groom/index.html              Thiệp nhà trai
Bride/index.html              Thiệp nhà gái
Setting/index.html            Trang cài đặt
assets/
  js/config-setting.js        Dữ liệu gốc (trang Setting đọc/ghi)
  js/config-groom.js          Thiệp nhà trai: tự lấy thông tin từ config-setting.js (không sửa)
  js/config-bride.js          Thiệp nhà gái: tự lấy thông tin từ config-setting.js (không sửa)
  js/app.js                   Logic hiển thị thiệp
  js/setting.js               Logic trang Setting
  js/setting-model.js         Tạo dữ liệu 2 thiệp từ dữ liệu gốc
  css/style.css               Giao diện thiệp
  images/                     Ảnh (album thêm từ Setting nằm ở images/album/)
  audio/                      Nhạc nền
scripts/build-site.js         Tạo bản deploy (_site) từ Setting
tests/setting-model.test.js   Test
```

## Trang Setting

### Luồng dữ liệu

```text
Setting/index.html ──đọc / bấm Lưu ghi──> config-setting.js   (1 file Setting chung, duy nhất)
                                              │
              Groom/index.html <── config-groom.js ──┤  mỗi lần mở thiệp, tự tạo thông tin từ config-setting.js
              Bride/index.html <── config-bride.js ──┘
```

Bấm Lưu chỉ ghi **1 file** `config-setting.js`. Cả 2 thiệp đọc chung file này khi mở, nên luôn cập nhật cùng lúc và không bao giờ lệch nhau. `config-groom.js` / `config-bride.js` chỉ là 1 dòng code, không chứa dữ liệu.

Khi deploy, `scripts/build-site.js` tạo sẵn dữ liệu riêng cho từng thiệp vào 2 file này, và để rỗng `config-setting.js`, nên web không lộ thông tin cả 2 nhà trong một file.

### Lưu

- **Thư mục cần chọn** là thư mục gốc chứa `index.html`, `Groom`, `Bride`, `Setting`, `assets`, ví dụ `D:\QGithub\WebAppTest\wedding-webapp-example`. Không chọn `assets` hay `assets/js`; nếu chọn sai, trang sẽ báo.
- **Trước khi ghi**, trang hỏi *"Lưu trực tiếp vào thư mục project?"* và hiện file sẽ ghi. Bấm OK để lưu.
- **Thư mục được nhớ lại theo từng project**. Lần sau chỉ cần xác nhận; khi mở lại trình duyệt, Chrome có thể hỏi lại quyền một lần. Muốn đổi thư mục, bấm **Chọn thư mục project**.
- **Chỉ nhận đúng thư mục của project** chứa trang Setting đang mở (so theo tên thư mục), để Setting của project này không ghi nhầm sang project khác. Đổi tên thư mục project thì chọn lại thư mục.
- **Lưu lỗi**: trang hiện hộp thông báo lỗi; khi đó cả 2 thiệp giữ nguyên bản cũ (không có chuyện thiệp này đổi, thiệp kia không).
- **Firefox / Safari** không ghi file trực tiếp được. Bấm Lưu sẽ tải `config-setting.js` về, bạn chép đè vào `assets/js/`.

### Các phần trong Setting

| Phần | Nội dung |
|---|---|
| Thông tin chung | Tên chú rể, cô dâu; nhạc nền; tự cuộn trang |
| Nhà trai & nhà gái | Bật/tắt thiệp từng nhà; tiệc cưới (tiêu đề, giờ, địa chỉ nơi tổ chức tiệc, link Google Maps, ảnh bản đồ/QR); lễ cưới (tiêu đề, giờ, địa chỉ nhà, link Google Maps, ảnh bản đồ/QR); ô vuông trước link / ảnh để hiện trên thiệp; ngày đếm ngược, ngày hiển thị, tiêu đề lời mời |
| Bìa | Dòng chữ, nút mở thiệp, ảnh bìa |
| Ảnh nền | Ảnh nền nội dung thiệp, ảnh trang trí khung trang chủ (wave). Để trống = ảnh mặc định. Ô *Phủ lớp kem lên ảnh nền*: bỏ chọn để ảnh nền hiện đúng màu (dùng cho nền có màu riêng, ví dụ nền xanh sage) |
| Trang chủ & đếm ngược | Lời giới thiệu, mô tả, bật/tắt đồng hồ |
| Ảnh cặp đôi & lời mời | Ảnh cặp đôi, khung lời mời |
| Buổi lễ | Tiêu đề phần lễ của 2 nhà |
| Album | Thêm/xóa/sắp xếp ảnh, hướng ảnh Dọc/Ngang/Vuông, số ảnh hiển thị (0 = tất cả) |
| Mừng cưới | Mô tả, ảnh, thông tin ngân hàng |
| RSVP | Bật/tắt form xác nhận tham dự |
| Lời cảm ơn | Tiêu đề, nội dung |

Mỗi phần có checkbox **Hiển thị phần này**, áp dụng cho cả 2 thiệp.

### Xuất / nhập dữ liệu (sao lưu đầy đủ)

- **Xuất dữ liệu**: tải 1 file `wedding-backup-YYYYMMDD.json` gồm toàn bộ nội dung Setting **và mọi ảnh/nhạc đang dùng** (ảnh bìa, ảnh nền, wave, ảnh cặp đôi, ảnh mừng cưới, bản đồ, album, nhạc nền). File có thể nặng vài chục MB vì chứa cả nhạc. Link `https://...` không được xuất kèm. File nào không tìm thấy sẽ được báo tên.
- **Nhập dữ liệu…**: chọn file sao lưu, trang chép lại ảnh/nhạc vào đúng đường dẫn cũ trong project (ghi đè file trùng tên, có hỏi xác nhận) rồi nạp dữ liệu. Bấm **Lưu** để cập nhật 2 thiệp.
- Nhập cũng nhận file `config-setting.js` của project khác (kể cả bản code cũ); khi đó chỉ có dữ liệu, ảnh/nhạc phải chép tay. Trường mới chưa có trong dữ liệu cũ sẽ lấy giá trị mặc định.
- Xuất/nhập kèm ảnh/nhạc cần Chrome/Edge và chọn thư mục gốc của project.

**Cập nhật code mới cho một bản copy cũ** (giữ nguyên nội dung thiệp của bản copy):

1. Chép code mới đè lên bản copy, **trừ** file `assets/js/config-setting.js` và các ảnh/nhạc của bản copy.
2. Mở `Setting/index.html` của bản copy, kiểm tra rồi bấm **Lưu** (để bổ sung trường mới vào dữ liệu nếu có).

Nếu lỡ ghi đè `config-setting.js`, dùng **Nhập dữ liệu…** với file `config-setting.js` cũ (lấy từ git hoặc bản sao lưu) rồi bấm Lưu.

### Dọn file thừa

Bấm **Dọn file thừa…** để xóa ảnh/nhạc trong `assets/images/` và `assets/audio/` (kể cả thư mục con như `album/`) không còn dùng, ví dụ ảnh đã bỏ khỏi album hay ảnh tải lên rồi đổi ảnh khác. Bản deploy nhẹ hơn vì không mang theo các file này.

- Một file được coi là **đang dùng** nếu dữ liệu Setting có đường dẫn tới nó (kể cả phần đang ẩn, nhà đã tắt thiệp), hoặc code (`index.html`, trang thiệp, `assets/css`, `assets/js`) có nhắc tới tên file (ảnh nền / wave mặc định, icon).
- Trang liệt kê các file sẽ xóa kèm dung lượng và hỏi xác nhận. File bị xóa **không vào Thùng rác**, chỉ lấy lại được từ git hoặc file sao lưu (**Xuất dữ liệu** trước nếu chưa chắc).
- Đang có thay đổi chưa lưu thì trang yêu cầu bấm Lưu trước, để không xóa nhầm file thiệp đang dùng.
- Cần Chrome/Edge và chọn thư mục gốc của project.

### Tắt thiệp một nhà

Bỏ chọn **Bật thiệp của nhà này** trong phần Nhà trai & nhà gái (ví dụ chỉ dùng thiệp nhà gái):

- Link thiệp nhà đó (`Groom/` hoặc `Bride/`) chỉ hiện *"Thiệp chưa sẵn sàng"*; file `config-<nhà>.js` không còn dữ liệu.
- Trang chọn thiệp ẩn thiệp đó. Chỉ còn 1 thiệp thì tự chuyển thẳng tới thiệp còn lại.
- Thiệp nhà còn lại ẩn mọi thông tin của nhà đã tắt (lễ, địa chỉ, bản đồ).
- Thông tin nhà đã tắt vẫn nằm trong `config-setting.js` trên máy/trong git, nhưng **không được publish**: bản deploy để rỗng `config-setting.js`, không có trang Setting và ảnh bản đồ của nhà đã tắt. Lưu ý repo GitHub công khai thì ai cũng đọc được file trong repo.

### Tiệc cưới và lễ cưới

- Mỗi nhà có 2 địa chỉ: **địa chỉ tiệc cưới** (nơi tổ chức tiệc) và **địa chỉ nhà** (nơi làm lễ). Tiệc tổ chức ở nơi khác thì ghi đúng địa chỉ nơi đó vào ô tiệc cưới; tiệc ở nhà thì ghi địa chỉ nhà vào cả 2 ô.
- **Tiệc cưới** hiện ở khung lời mời (cạnh ảnh cặp đôi) của thiệp nhà đó: giờ, địa điểm, ảnh bản đồ/QR và nút *Xem bản đồ* của tiệc.
- **Lễ cưới** hiện ở phần *Thông tin buổi lễ* như trước (thẻ mỗi nhà: ảnh bản đồ/QR, tiêu đề, thời gian, địa chỉ nhà, nút *Xem bản đồ* của lễ).
- Link Google Maps chưa chọn hiện (hoặc để trống) thì không có nút bản đồ; ảnh chưa chọn hiện thì không có ảnh.
- Tiệc cưới và lễ cưới mỗi cái có link Google Maps và ảnh bản đồ/QR riêng. Link và ảnh **mặc định không hiện**; mỗi cái có 1 ô vuông riêng ngay trước tên ô trong Setting, chọn để hiện. Link / ảnh đang ẩn không có trong thiệp, ảnh đang ẩn không được publish.
- Dữ liệu bản cũ (1 địa chỉ, 1 link, 1 ảnh bản đồ cho mỗi nhà) tự chép sang cả tiệc cưới lẫn lễ cưới khi mở Setting / thiệp; bấm Lưu để ghi theo dạng mới.

### Chỉ hiện lễ của nhà mình

Bỏ chọn **Hiện cả thông tin lễ của nhà kia** ở nhà nào thì thiệp nhà đó chỉ có lễ, địa chỉ, bản đồ của nhà mình; file thiệp không chứa thông tin nhà kia. Thiệp nhà kia vẫn được publish ở link riêng (`Groom/` hoặc `Bride/`), ai biết link vẫn mở được.

### Album: ảnh dọc / ngang / vuông

- Mỗi ảnh có ô chọn **Dọc** (2:3), **Ngang** (3:2), **Vuông** (1:1) hoặc **Tự động** (thiệp tự đo theo ảnh thật).
- Khi tải ảnh lên hoặc đổi đường dẫn, hướng được tự nhận diện; có thể sửa lại bằng tay.
- Thiệp đặt ảnh trong một khung, xếp thành từng hàng cao bằng nhau. Cách chia hàng được chọn sao cho ít khoảng trống thừa nhất; album ít ảnh thì khung co lại và nằm giữa. Bấm vào ảnh để xem ảnh đầy đủ, không bị cắt.
- Ảnh bản đồ (khi bật hiện) hiển thị trong khung vuông, hiện đủ cả ảnh (dùng được cho ảnh QR).

### Thứ tự theo thiệp

| | Thiệp nhà trai | Thiệp nhà gái |
|---|---|---|
| Tên đứng trước | Chú rể | Cô dâu |
| Khung "Tiệc cưới" | Thông tin nhà trai | Thông tin nhà gái |
| Phần buổi lễ | Nhà trai trước, nhà gái sau | Nhà gái trước, nhà trai sau |

## Ảnh & nhạc

- Mỗi ô ảnh trong Setting có ảnh xem trước. Ô viền đỏ nghĩa là file không tồn tại.
- Có 2 cách chọn ảnh:
  - Gõ đường dẫn; trang có gợi ý danh sách ảnh trong `assets/images/`.
  - Bấm **Tải ảnh lên…** để chép ảnh từ máy vào project. Trùng tên thì tự thêm hậu tố `-1`, `-2`.
- **Đường dẫn luôn tính từ thư mục gốc**, ví dụ `assets/images/cover.jpg`. Không dùng `../`. Link `https://...` vẫn dùng được.
- Nên nén ảnh (rộng khoảng 1600px, JPG/WebP) và nhạc (128 kbps) để khách mở bằng 4G không phải chờ lâu. File nhạc hiện tại khoảng 9,5 MB.

## Chạy local

Mở `index.html` bằng trình duyệt là đủ. Nếu muốn môi trường giống GitHub Pages hơn:

```powershell
python -m http.server 8000
# mở http://localhost:8000
```

## Test

```powershell
node tests/setting-model.test.js
```

Test kiểm tra:

- Bản deploy tạo 2 thiệp đúng theo `config-setting.js` và không chứa dữ liệu gốc / trang Setting.
- Thứ tự tên và thứ tự nhà đúng theo từng thiệp.
- Sửa Setting thì cả 2 thiệp đổi theo.
- Không còn đường dẫn `../`.
- Ảnh nền / wave mặc định mà code dùng có trong project; dữ liệu cũ vẫn phủ lớp kem lên ảnh nền.
- Dọn file thừa chỉ chọn file mà dữ liệu Setting và code đều không dùng.

## Publish bằng GitHub Pages

Project deploy tự động bằng GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)).

1. **Một lần duy nhất**: trên GitHub, vào `Settings` → `Pages` → `Build and deployment` → `Source`, chọn **GitHub Actions**.
2. Mỗi lần cập nhật: lưu trong Setting, rồi commit và push lên `main`. Workflow sẽ:
   - chạy test code;
   - chạy `node scripts/build-site.js` tạo thư mục `_site`: 2 thiệp được tạo lại theo `config-setting.js`, nên mọi lựa chọn trong Setting (tắt thiệp, chỉ hiện lễ nhà mình...) tự áp dụng, không cần sửa tay file nào;
   - deploy `_site` lên GitHub Pages. `_site` có `config-setting.js` rỗng (không chứa dữ liệu) và **không có** trang `Setting/`, `tests/`, `scripts/` và ảnh bản đồ của nhà đã tắt thiệp hoặc đang ẩn.

   Muốn xem trước đúng bản sẽ deploy: `node scripts/build-site.js` rồi mở `_site/index.html`.

   Có thể chạy tay ở tab `Actions` → `Deploy Website` → `Run workflow`.
3. Thiệp sẽ có địa chỉ:
   - `https://<username>.github.io/<repository-name>/` (trang chọn thiệp)
   - `.../Groom/` (thiệp nhà trai)
   - `.../Bride/` (thiệp nhà gái)

GitHub Pages cache file khoảng 10 phút. Muốn khách thấy thay đổi ngay, hãy tăng số `?v=...` ở các thẻ `<script>`/`<link>` trong `Groom/index.html` và `Bride/index.html`.

## Khắc phục sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Bấm Lưu nhưng không thấy hộp chọn thư mục | Dùng Chrome/Edge bản mới |
| Báo "Thư mục chưa đúng" | Chọn thư mục gốc (chứa `index.html`), không chọn thư mục con |
| Lưu xong nhưng thiệp không đổi | Reload bằng `Ctrl + F5`. Trên GitHub Pages thì đợi vài phút hoặc tăng số `?v=` |
| Workflow Actions báo lỗi ở bước Test | Lỗi code, không phải do nội dung Setting. Chạy `node tests/setting-model.test.js` để xem chi tiết |
| Ảnh không hiện | Kiểm tra ô ảnh trong Setting có viền đỏ không. Tên file có phân biệt hoa/thường trên GitHub Pages |
| Nhạc không phát | Trình duyệt chặn tự phát; khách bấm nút ♫. iPhone để chế độ im lặng cũng không phát |

## Ghi chú

- **Trang `Setting/`** chỉ dùng trên máy, không được publish.
- **RSVP** chỉ lưu trên trình duyệt của từng khách (localStorage), nên bạn không nhận được danh sách. Nếu cần tập trung, hãy dùng Google Forms, Formspree, Supabase hoặc Firebase.
- **Số tài khoản** nhập trong phần Mừng cưới sẽ công khai trên thiệp và nằm trong lịch sử git.
