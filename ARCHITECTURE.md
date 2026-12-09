# Cấu trúc giao diện Square One Nails and Spa

## Chạy dự án

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
npm run preview
```

Nên chạy bằng `npm run dev` để có đầy đủ animation Morphicons. Nếu mở trực tiếp `index.html` hoặc dùng server tĩnh không hỗ trợ ES module, menu vẫn hoạt động qua đoạn fallback nhỏ trong HTML nhưng icon dùng chuyển trạng thái SVG cơ bản.

## Cấu trúc dùng chung

Website sử dụng cấu trúc multi-page: `index.html`, `about.html`, `services.html`, `gallery.html`, `reviews.html` và `contact.html`. Header/footer được render từ `assets/js/layout.js`; CSS và hành vi component tiếp tục dùng chung giữa các trang.

```text
assets/
├── css/
│   ├── common.css
│   └── components/
│       ├── about.css
│       ├── contact.css
│       ├── footer.css
│       ├── gallery.css
│       ├── header.css
│       ├── hero.css
│       ├── reviews.css
│       └── services.css
└── js/
    ├── common.js
    ├── main.js
    └── components/
        ├── about.js
        ├── contact.js
        ├── header.js
        ├── reviews.js
        └── services.js
```

- `common.css`: design tokens, reset, typography và các quy tắc toàn website.
- Typography: `Jost` dùng cho nội dung, điều hướng và control; `Forum` dùng cho tiêu đề/display.
- `components/*.css`: style độc lập theo component, dùng lại được ở trang khác.
- `common.js`: các hàm DOM nhỏ dùng chung.
- `components/*.js`: hành vi riêng của từng component.
- Video About Us dùng bản MP4 đã tối ưu trong `images/video/` và tự dừng khi người dùng bật chế độ giảm chuyển động.
- `main.js`: điểm khởi tạo duy nhất của website.
- Đoạn fallback trong `index.html`: chỉ chạy khi module chính không khởi tạo được, giúp menu vẫn dùng được trong trình xem trước đơn giản.

Khi thêm trang mới, dùng lại `common.css`, component cần thiết và `main.js`. Không chép lại CSS hoặc JavaScript trực tiếp vào HTML.

## Quy tắc icon

### Icon có chuyển động

Dùng package [`morphicons`](https://www.morphicons.com/docs). Header hiện dùng Morphicons để biến icon menu thành icon đóng, có hỗ trợ `prefers-reduced-motion` qua `reducedMotion = "user"`.

### Logo và biểu tượng thương hiệu

- Logo riêng của Square One dùng file chính thức trong `images/logo/`.
- Logo của nền tảng, đối tác hoặc thương hiệu bên thứ ba lấy từ [`thesvg.org`](https://thesvg.org/), lưu thành file SVG cục bộ trước khi dùng.
- Section Reviews dùng Google SVG lưu tại `images/icons/google.svg`, nguồn từ [`thesvg.org/icon/google`](https://thesvg.org/icon/google).
- Footer dùng Facebook và Instagram SVG từ thesvg.org, lưu cục bộ trong `images/icons/`.
- Không dùng thesvg.org cho icon chức năng như menu, điện thoại hoặc mũi tên vì đây là thư viện logo thương hiệu, không phải bộ UI icon.
- Mỗi SVG bên thứ ba cần giữ thông tin nguồn và giấy phép trong phần ghi chú của component hoặc tài liệu dự án.

## Quy ước component

1. Dùng class theo tên component, tránh selector phụ thuộc sâu vào cấu trúc trang.
2. Màu sắc và khoảng cách chung lấy từ biến trong `:root`.
3. JavaScript phải kiểm tra phần tử tồn tại trước khi khởi tạo.
4. Control tương tác phải có nhãn ARIA và thao tác được bằng bàn phím.
5. Animation phải tôn trọng lựa chọn giảm chuyển động của người dùng.
