import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Form, Input, Select } from "antd";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

function Categories() {
  const { can } = usePermission();
  const canSave = can("category.update") || can("category.create");

  return (
    <div className="admin-categories">
      <PageHeader
        title="Danh mục"
        description="Kéo để đổi thứ tự hiển thị trên menu và bộ lọc."
        actions={
          can("category.create") && (
            <Button type="primary" icon={<PlusOutlined />}>
              Thêm danh mục
            </Button>
          )
        }
      />

      <div className="admin-grid-2-1 admin-categories__grid">
        <Card title={<h2>Cây danh mục</h2>}>
          <div className="admin-categories__empty admin-muted">—</div>
        </Card>

        <Card title={<h2>Sửa danh mục</h2>}>
          <Form layout="vertical" component="div">
            <Form.Item label="Tên danh mục" required>
              <Input placeholder="—" />
            </Form.Item>
            <Form.Item label="Đường dẫn" required>
              <Input placeholder="—" />
            </Form.Item>
            <Form.Item label="Danh mục cha">
              <Select placeholder="—" />
            </Form.Item>
            <Form.Item label="Mô tả">
              <Input.TextArea placeholder="Hiện ở đầu trang danh mục" style={{ height: 96 }} />
            </Form.Item>
            <Form.Item>
              <Checkbox>Hiện trên menu</Checkbox>
            </Form.Item>
            {canSave && (
              <Button type="primary" block>
                Lưu danh mục
              </Button>
            )}
          </Form>
        </Card>
      </div>
    </div>
  );
}

export default Categories;
