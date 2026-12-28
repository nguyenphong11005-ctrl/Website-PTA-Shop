import { FileImageOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Form, Input, Select, Switch, Table } from "antd";
import { Link, useParams } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import TextEditor from "../../../../shared/components/TextEditor/TextEditor";
import usePermission from "../../../../shared/hooks/usePermission";
import "./index.scss";

const variantColumns = [
  { title: "Màu", dataIndex: "color", key: "color" },
  { title: "Size", dataIndex: "size", key: "size" },
  { title: "Mã SKU", dataIndex: "sku", key: "sku" },
  {
    title: "Giá bán",
    key: "price",
    align: "right",
    render: () => <Input className="admin-product-form__price" placeholder="—" aria-label="Giá bán" />,
  },
  { title: "Tồn kho", dataIndex: "stock", key: "stock", align: "right" },
  { title: "Đang bán", key: "selling", align: "right", render: () => <Switch aria-label="Đang bán" /> },
];

function ProductForm() {
  const { id } = useParams();
  const { can } = usePermission();
  const isEdit = Boolean(id);
  const canSave = can(isEdit ? "product.update" : "product.create");

  return (
    <div className="admin-product-form">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/products">Sản phẩm</Link> / {isEdit ? "Sửa" : "Thêm"}
          </>
        }
        title={isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}
        description="—"
        actions={
          <>
            <Button href="/" target="_blank">
              Xem trên website
            </Button>
            {canSave && <Button type="primary">Lưu sản phẩm</Button>}
          </>
        }
      />

      <Form layout="vertical" component="div">
        <div className="admin-grid-2-1">
          <div className="admin-stack">
            <Card title={<h2>Thông tin chung</h2>}>
              <Form.Item label="Tên sản phẩm" required>
                <Input placeholder="—" />
              </Form.Item>
              <Form.Item label="Mô tả" className="admin-product-form__last">
                <TextEditor label="Mô tả" placeholder="—" />
              </Form.Item>
            </Card>

            <Card title={<h2>Hình ảnh</h2>}>
              <button type="button" className="admin-product-form__upload" disabled={!canSave}>
                <FileImageOutlined />
                Thêm ảnh
              </button>
              <p className="admin-muted admin-xs admin-product-form__hint">
                Kéo để đổi thứ tự. Tỷ lệ 3:4, tối thiểu 900 × 1200px, tối đa 5MB.
              </p>
            </Card>

            <Card title={<h2>Màu sắc và size</h2>}>
              <div className="admin-product-form__options">
                <div>
                  <span className="admin-product-form__label">Màu sắc</span>
                  <button type="button" className="admin-link" disabled={!canSave}>
                    Thêm màu
                  </button>
                </div>
                <div>
                  <span className="admin-product-form__label">Size</span>
                  <button type="button" className="admin-link" disabled={!canSave}>
                    Thêm size
                  </button>
                </div>
              </div>
            </Card>

            <Card
              styles={{ body: { padding: 0 } }}
              title={<h2>Phân loại hàng (—)</h2>}
              extra={<span className="admin-muted admin-xs">Tồn kho sửa ở mục Tồn kho</span>}
            >
              <Table columns={variantColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 640 }} />
            </Card>
          </div>

          <div className="admin-stack">
            <Card title={<h2>Hiển thị</h2>}>
              <Form.Item label="Trạng thái">
                <Select placeholder="—" />
              </Form.Item>
              <div className="admin-product-form__checks">
                <Checkbox>Gắn nhãn Mới</Checkbox>
                <Checkbox>Hiện ở trang chủ</Checkbox>
              </div>
            </Card>

            <Card title={<h2>Giá</h2>}>
              <Form.Item label="Giá bán" required>
                <Input placeholder="—" />
              </Form.Item>
              <Form.Item
                label="Giá gốc"
                className="admin-product-form__last"
                extra={<span className="admin-xs">Nhãn trên website: Giảm —, hệ thống tự tính.</span>}
              >
                <Input placeholder="—" />
              </Form.Item>
            </Card>

            <Card title={<h2>Phân nhóm</h2>}>
              <Form.Item label="Danh mục" required>
                <Select placeholder="—" />
              </Form.Item>
              <Form.Item label="Bộ sưu tập">
                <Select placeholder="—" />
              </Form.Item>
              <Form.Item label="Phối cùng" className="admin-product-form__last">
                <Input placeholder="—" />
              </Form.Item>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default ProductForm;
