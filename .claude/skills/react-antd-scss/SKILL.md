---
name: react-antd-scss
description: Quy chuẩn viết code Frontend bằng ReactJS (JavaScript), Ant Design và SASS/SCSS. Dùng skill này mỗi khi viết, sửa, tổ chức hoặc review component, hook, form, bảng, style của dự án React, kể cả khi người hỏi chỉ nói "làm trang", "sửa giao diện" mà không nhắc đến quy tắc.
---

# Quy chuẩn Frontend: React, Ant Design, SASS/SCSS

## Phạm vi

- Dùng: ReactJS thuần (create-react-app, `react-scripts` 5), JavaScript, React Router 8, Ant Design 6, SASS/SCSS, axios. Ứng dụng nằm trong thư mục `pta-shop/`.
- Không dùng: Next.js, TypeScript, Tailwind hoặc thư viện giao diện khác.
- Yêu cầu nằm ngoài phạm vi thì nói rõ và hỏi trước khi làm, vì cả nhóm dùng chung một chuẩn.
- Muốn thêm thư viện thì hỏi trước, rồi đọc tài liệu chính thức của đúng phiên bản cài trong `package.json`.

## 1. Đặt tên và file

| Đối tượng | Quy ước | Ví dụ |
|---|---|---|
| Component | PascalCase | `ProductCard` |
| File component | `.js`; trang và layout là `index.js` trong thư mục riêng, component dùng chung đặt theo tên component | `pages/admin/ops/login/index.js`, `OrderStatusTag.js` |
| File hàm, hằng số | camelCase, `.js` | `formatPrice.js` |
| Biến, hàm, props | camelCase | `cartItems` |
| Hằng số dùng chung | UPPER_SNAKE_CASE | `ORDER_STATUS` |
| Custom hook | `use` + chữ hoa | `useCountdown` |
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
- Không ghi đè class nội bộ `.ant-`. Cần chỉnh giao diện thì làm theo mục 8.
- Không dùng prop đã bị thay thế: `Space direction` (dùng `orientation`), `destroyOnClose` (dùng `destroyOnHidden`), `Tabs.TabPane` (dùng `items`), `Button.Group` (dùng `Space.Compact`).
- Theme của Ant Design (màu, font, bo góc, chiều cao) nằm trong `src/shared/styles/theme.js` (`clientTheme`, `adminTheme`). Gắn bằng `ConfigProvider` ở layout, không đổi màu riêng ở từng trang. Trang đứng riêng (không có layout, ví dụ đăng nhập) thì tự bọc `ConfigProvider`. Layout quản trị hiện mới bọc thanh bên, nên trang quản trị tạm bọc `adminTheme` cho đến khi layout được sửa.

## 8. SASS/SCSS

- `sass` đã cài; create-react-app đọc `.scss` không cần cấu hình.
- Trang mới dùng `index.scss` cạnh `index.js`, đặt class theo BEM (`.accounts__header`). Các file `.module.scss` đang có (layout, `OrderStatusTag`) giữ nguyên. Style toàn web đặt trong `globals.scss`.
- Biến màu, khoảng cách, điểm ngắt đặt trong `_variables.scss`; nạp bằng `@use`, không dùng `@import`.
- Lồng tối đa 3 cấp. Không chọn theo id, hạn chế `!important` và `@extend`.
- Viết cho điện thoại trước, mở rộng bằng `min-width`.
- Không viết selector `.ant-...` trong SCSS, kể cả lồng trong class của mình (`.accounts__tabs .ant-tabs-nav`) hoặc qua `:global`, vì tên class nội bộ có thể đổi khi nâng phiên bản.
- Cần chỉnh một phần của component thì tạo `className` riêng theo BEM khi cần thiết, gắn qua `className` hoặc `classNames` (cho phần tử con), rồi viết SCSS theo class đó. Không tạo class không dùng đến.
- Không có chỗ gắn class cho phần cần sửa thì dùng prop `styles` hoặc theme; vẫn không được thì nói rõ, không ghi đè `.ant-`.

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
- Dùng đúng thẻ `h1`, `h2`, `h3`. Cỡ chữ khách hàng đặt sẵn trong layout; cỡ chữ quản trị nằm ở `layouts/admin/index.module.scss` nhưng layout chưa nạp file này, nên kiểm tra lại trên trình duyệt.
- Trạng thái đơn hàng: `<OrderStatusTag status="SHIPPING" />` trong `src/shared/components/OrderStatusTag`, không tự viết chữ hay màu.

## 10. Khi được yêu cầu "chỉ tạo khung như ảnh"

Chỉ dựng bố cục và component nhìn thấy trong ảnh. Người dùng muốn tự làm dữ liệu và logic sau, nên thêm sẵn sẽ khiến họ phải xoá đi.

- Không tạo dữ liệu giả, file `mockData`, mảng dữ liệu mẫu, số đếm hay tên người chép từ ảnh.
- Không viết hàm xử lý logic (`handleX`), state, effect, gọi API, lọc, sắp xếp, phân trang.
- Bảng chỉ khai báo cột, `dataSource={[]}`. Ô chọn để `placeholder`, không tự thêm lựa chọn.
- Vẫn được khai báo phần mô tả khung, ví dụ `columns`, `items` của tab hoặc menu.
- Yêu cầu này ưu tiên hơn các quy tắc về xử lý lỗi, `loading`, bốn trạng thái dữ liệu ở trên.

## Trước khi báo xong

Trong `pta-shop/`, chạy `npx eslint <file đã sửa>` và `npm run build` (dự án không có lệnh `lint`). Báo đúng kết quả; chưa chạy được thì nói chưa chạy.
