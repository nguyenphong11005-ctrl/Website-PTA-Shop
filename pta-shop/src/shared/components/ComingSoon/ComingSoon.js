import { ToolOutlined } from "@ant-design/icons";
import EmptyState from "../EmptyState/EmptyState";
import PageHeader from "../PageHeader/PageHeader";

// Trang tạm cho mục menu chưa làm xong
function ComingSoon({ title }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState
        icon={<ToolOutlined />}
        title="Đang phát triển"
        description="Trang này chưa làm xong."
      />
    </>
  );
}

export default ComingSoon;
