---
name: react-antd-scss
description: Quy chuẩn viết code Frontend bằng ReactJS (JavaScript), Ant Design và SASS/SCSS. Dùng skill này mỗi khi viết, sửa, tổ chức hoặc review component, hook, form, bảng, style của dự án React, kể cả khi người hỏi chỉ nói "làm trang", "sửa giao diện" mà không nhắc đến quy tắc.
---

# Quy chuẩn Frontend: React, Ant Design, SASS/SCSS

## Phạm vi

- Dùng: ReactJS thuần (tạo bằng Vite), JavaScript, Ant Design, SASS/SCSS.
- Không dùng: Next.js, TypeScript, Tailwind hoặc thư viện giao diện khác.
- Yêu cầu nằm ngoài phạm vi thì nói rõ và hỏi trước khi làm, vì cả nhóm dùng chung một chuẩn.
- Muốn thêm thư viện thì hỏi trước, rồi đọc tài liệu chính thức của đúng phiên bản cài trong `package.json`.

## 1. Đặt tên và file

| Đối tượng | Quy ước | Ví dụ |
|---|---|---|
| Component, file component | PascalCase, `.jsx` | `ProductCard.jsx` |
| File hàm, hằng số | camelCase, `.js` | `formatPrice.js` |
| Biến, hàm, props | camelCase | `cartItems` |
| Hằng số dùng chung | UPPER_SNAKE_CASE | `ORDER_STATUS` |
| Custom hook | `use` + chữ hoa | `useCountdown, useState, useEffect` |
| Xử lý sự kiện | hàm `handleX`, prop `onX` | `handleSubmit`, `onSubmit` |
| Giá trị đúng/sai | `is`, `has`, `can` | `isLoading` |
| Class SCSS | BEM | `.product-card__title` |

- Mỗi file một component chính.
- Tên file phân biệt hoa thường khi import, vì máy chủ Linux phân biệt còn Windows thì không.

## 2. JavaScript

- `const` trước, `let` khi phải gán lại, không `var`.
- So sánh bằng `===`, `!==`.
- Mọi lời gọi bất đồng bộ phải xử lý lỗi.
- Không để `console.log`, code bị comment, import thừa.

## 3. Component

- Chỉ dùng function component.
- Cùng props và state phải ra cùng giao diện. Không gây tác dụng phụ khi render.
- Không sửa trực tiếp props, state; tạo bản mới (`[...items]`, `{ ...user }`).
- Dùng `<Card />`, không gọi `Card()`.
- Không khai báo component bên trong component khác, vì state sẽ mất sau mỗi lần render.
- Dựng giao diện tĩnh bằng props trước, sau đó mới thêm state.

## 4. State

- Chỉ lưu thứ không tính ra được; giá trị suy ra thì tính khi render.
- Gộp các state luôn đổi cùng nhau; tránh hai biến đúng/sai mâu thuẫn, dùng một biến trạng thái.
- Lưu `id` đang chọn thay vì sao chép cả object.
- Đặt state ở component cha gần nhất của những nơi cần dùng.

## 5. Hooks và Effect

- Chỉ gọi hook ở đầu component hoặc custom hook: không trong `if`, vòng lặp, `try/catch`, sau `return`.
- `useEffect` chỉ để đồng bộ với bên ngoài (mạng, hẹn giờ, sự kiện, DOM).
- Thao tác của người dùng xử lý trong event handler.
- Khai báo đủ dependency; không tắt cảnh báo của linter.
- Effect có đăng ký, hẹn giờ phải dọn dẹp. Effect lấy dữ liệu phải bỏ qua kết quả cũ:

```jsx
useEffect(() => {
  let ignore = false;
  loadItems()
    .then((data) => {
      if (!ignore) setItems(data);
    })
    .catch(() => {
      if (!ignore) setError("Không tải được dữ liệu");
    });
  return () => {
    ignore = true;
  };
}, [reload]);
```

- Logic lặp lại thì tách thành custom hook.

## 6. JSX

- Danh sách có `key` ổn định (`id`), không dùng `Math.random()`; chỉ dùng chỉ số cho danh sách không đổi.
- JSX nhiều dòng bọc trong ngoặc tròn; thẻ rỗng tự đóng.
- Prop đúng/sai viết gọn: `<Modal open />`.
- Ảnh có `alt`; dùng đúng thẻ `button`, `a`, `h1`.
- Màn hình lấy dữ liệu có đủ bốn trạng thái: đang tải, lỗi, trống, có dữ liệu.

## 7. Ant Design 6

- Import theo tên: `import { Button, Table } from "antd";`. Icon lấy từ `@ant-design/icons` bản 6.
- Dùng component có sẵn trước khi tự viết.
- Form dùng `Form`, `Form.Item` và `rules`; không tự quản từng ô bằng `useState`.
- `Table` luôn có `rowKey`.
- Thông báo dùng `message.useMessage()`, `Modal.useModal()`.
- Thao tác xóa, hủy phải xác nhận (`Popconfirm`, `Modal`); nút gửi có `loading` để không gửi hai lần.
- Không ghi đè class nội bộ `.ant-`; dùng prop `className`, `classNames`, `styles`.
- Không dùng prop đã bị thay thế: `Space direction` (dùng `orientation`), `destroyOnClose` (dùng `destroyOnHidden`), `Tabs.TabPane` (dùng `items`), `Button.Group` (dùng `Space.Compact`).
- Theme của Ant Design (màu, font, bo góc, chiều cao) nằm trong `src/shared/styles/theme.js`, đã gắn bằng `ConfigProvider` ở hai layout. Không thêm `ConfigProvider` hay đổi màu riêng ở từng trang.

## 8. SASS/SCSS

- Cài `sass`; Vite đọc `.scss` không cần plugin.
- Style của component dùng CSS Modules: `ProductCard.module.scss`. Style nền đặt một file `globals.scss`.
- Biến màu, khoảng cách, điểm ngắt đặt trong `_variables.scss`; nạp bằng `@use`, không dùng `@import`.
- Lồng tối đa 3 cấp. Không chọn theo id, hạn chế `!important` và `@extend`.
- Viết cho điện thoại trước, mở rộng bằng `min-width`.

```scss
@use "../../styles/variables" as v;

.card {
  padding: v.$space;

  @media (min-width: v.$breakpoint-tablet) {
    padding: v.$space * 2;
  }
}
```

## 9. Quy chuẩn giao diện PTA

Chỉ đổi màu và font trong `src/shared/styles/_variables.scss`; `theme.js` tự lấy từ đó qua `theme.module.scss`. Không gõ mã màu trực tiếp ở nơi khác. Hai khu vực dùng chung: màu chính, đỏ, xanh lá, các nền nhạt, chữ nội dung `$color-text`, chữ tiêu đề `$color-heading`, viền ô nhập `$color-input-border`, font Be Vietnam Pro, bo góc 8px, thẻ và hộp thoại 12px.

| Khác nhau | Khách hàng | Quản trị |
|---|---|---|
| Khung thiết kế | 1440px, điện thoại 390px, đổi bố cục ở 768px | 1440px, thanh bên 252px, thanh trên 64px, lề nội dung 28px |
| Chữ nội dung | 15px, giãn dòng 1.6 | 14px, giãn dòng 1.55 |
| h1 | `$font-heading` (Lora), 40px, điện thoại 29px | Be Vietnam Pro, 24px |
| h2 | 26px in hoa, điện thoại 21px | 17px |
| h3 | 19px | 15px |
| Nút, nút nhỏ | 46px, 38px (chữ 13.5px) | 40px, 34px (chữ 13px) |
| Ô nhập | Cao 48px, bo góc 6px | Cao 42px, bo góc 8px |
| Viền, chữ phụ | `$color-border`, `$color-muted` | `$admin-color-border`, `$admin-color-muted` |
| Màu cảnh báo, thông tin | `$color-warning`, `$color-info` | `$admin-color-warning`, `$admin-color-info` |
| Nền trang | Trắng | `$admin-color-background` |
| Thông báo chung | Nền xám `$color-soft` | Nền xanh `$color-info-soft` |

- Nút chính: `<Button type="primary">`; nút xóa, hủy: `<Button type="primary" danger>`; nút nhỏ: `size="small"`.
- Thông báo: `<Alert type="success|warning|error|info" title="..." />`; nút bị khóa dùng prop `disabled`. Màu đã đặt sẵn, không tự đổi.
- Cỡ chữ tiêu đề đã đặt sẵn trong hai layout, chỉ cần dùng đúng thẻ `h1`, `h2`, `h3`.
- Trạng thái đơn hàng: `<OrderStatusTag status="SHIPPING" />` trong `src/shared/components/OrderStatusTag`, không tự viết chữ hay màu.

## Trước khi báo xong

Chạy `npm run lint` và `npm run build`. Báo đúng kết quả; chưa chạy được thì nói chưa chạy.
