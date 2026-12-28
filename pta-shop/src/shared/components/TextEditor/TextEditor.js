import {
  BoldOutlined,
  FontSizeOutlined,
  ItalicOutlined,
  LinkOutlined,
  OrderedListOutlined,
  PictureOutlined,
  RedoOutlined,
  UnderlineOutlined,
  UndoOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Button, Input } from "antd";
import "./TextEditor.scss";

const tools = [
  { label: "Hoàn tác", icon: <UndoOutlined /> },
  { label: "Làm lại", icon: <RedoOutlined /> },
  { label: "Tiêu đề", icon: <FontSizeOutlined /> },
  { label: "In đậm", icon: <BoldOutlined /> },
  { label: "In nghiêng", icon: <ItalicOutlined /> },
  { label: "Gạch chân", icon: <UnderlineOutlined /> },
  { label: "Danh sách", icon: <UnorderedListOutlined /> },
  { label: "Danh sách số", icon: <OrderedListOutlined /> },
  { label: "Chèn liên kết", icon: <LinkOutlined /> },
  { label: "Chèn ảnh", icon: <PictureOutlined /> },
];

// Khung soạn thảo: thanh công cụ và vùng nhập, chưa có định dạng chữ
function TextEditor({ label, placeholder, height = 240 }) {
  return (
    <div className="text-editor">
      <div className="text-editor__toolbar">
        {tools.map((tool) => (
          <Button
            key={tool.label}
            className="text-editor__tool"
            type="text"
            icon={tool.icon}
            aria-label={tool.label}
          />
        ))}
      </div>
      <Input.TextArea
        variant="borderless"
        aria-label={label}
        placeholder={placeholder}
        className="text-editor__input"
        style={{ height, resize: "none" }}
      />
    </div>
  );
}

export default TextEditor;
