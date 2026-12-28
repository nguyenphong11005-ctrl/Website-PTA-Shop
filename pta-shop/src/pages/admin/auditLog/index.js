import { DownloadOutlined } from "@ant-design/icons";
import { Button } from "antd";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";

const columns = [
  { title: "Thời gian", dataIndex: "time", key: "time" },
  { title: "Người thực hiện", dataIndex: "user", key: "user" },
  { title: "Thao tác", dataIndex: "action", key: "action" },
  { title: "Chức năng", dataIndex: "feature", key: "feature" },
  { title: "Chi tiết", dataIndex: "detail", key: "detail" },
];

function AuditLog() {
  const { can } = usePermission();

  return (
    <div className="admin-audit-log">
      <PageHeader
        title="Nhật ký hoạt động"
        description="Ai đã làm gì, lúc nào. Nhật ký không thể sửa hoặc xóa."
        actions={can("audit_log.export") && <Button icon={<DownloadOutlined />}>Xuất file</Button>}
      />

      <ListCard
        searchPlaceholder="Tìm theo người, mã đơn, nội dung"
        filters={
          <>
            <FilterSelect width={138} label="Mọi tài khoản" />
            <FilterSelect width={133} label="Mọi thao tác" />
            <FilterSelect width={166} label="30 ngày gần nhất" />
          </>
        }
        columns={columns}
        unit="hoạt động"
      />
    </div>
  );
}

export default AuditLog;
