import { EyeOutlined, PictureOutlined, UploadOutlined } from "@ant-design/icons";
import { Button, Card, DatePicker, Form, Input, Select } from "antd";
import { Link, useParams } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import TextEditor from "../../../../shared/components/TextEditor/TextEditor";
import usePermission from "../../../../shared/hooks/usePermission";
import "./index.scss";

function ContentForm() {
  const { id } = useParams();
  const { can } = usePermission();
  const isEdit = Boolean(id);

  return (
    <div className="admin-content-form">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/contents">Trang nội dung</Link> / {isEdit ? "Sửa" : "Thêm"}
          </>
        }
        title={isEdit ? "Sửa bài viết" : "Viết bài mới"}
        description="Lưu tự động lúc —"
        actions={
          <>
            <Button icon={<EyeOutlined />}>Xem trước</Button>
            {can(isEdit ? "content.update" : "content.create") && <Button type="primary">Cập nhật</Button>}
          </>
        }
      />

      <Form layout="vertical" component="div">
        <div className="admin-grid-2-1 admin-content-form__grid">
          <Card>
            <Form.Item label="Tiêu đề" required>
              <Input placeholder="—" />
            </Form.Item>
            <Form.Item label="Tóm tắt">
              <Input.TextArea placeholder="—" style={{ height: 96 }} />
            </Form.Item>
            <Form.Item label="Nội dung" className="admin-content-form__last">
              <TextEditor label="Nội dung" placeholder="—" />
            </Form.Item>
          </Card>

          <div className="admin-stack">
            <Card title={<h2>Xuất bản</h2>}>
              <Form.Item label="Trạng thái">
                <Select placeholder="—" />
              </Form.Item>
              <Form.Item label="Ngày đăng">
                <DatePicker className="admin-content-form__date" format="DD/MM/YYYY" placeholder="dd/mm/yyyy" />
              </Form.Item>
              <Form.Item label="Danh mục blog" className="admin-content-form__last">
                <Select placeholder="—" />
              </Form.Item>
            </Card>

            <Card title={<h2>Ảnh bìa</h2>}>
              <div className="admin-content-form__cover">
                <PictureOutlined />
              </div>
              <Button block icon={<UploadOutlined />}>
                Thay ảnh
              </Button>
            </Card>

            <Card title={<h2>Hiển thị trên Google</h2>}>
              <Form.Item label="Tiêu đề SEO">
                <Input placeholder="—" />
              </Form.Item>
              <Form.Item label="Mô tả SEO" className="admin-content-form__last">
                <Input.TextArea placeholder="Tối đa 160 ký tự" style={{ height: 96 }} />
              </Form.Item>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default ContentForm;
