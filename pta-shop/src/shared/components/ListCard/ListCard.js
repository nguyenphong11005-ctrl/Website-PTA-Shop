import { SearchOutlined } from "@ant-design/icons";
import { Input, Pagination, Table, Tabs } from "antd";
import "./ListCard.scss";

const PAGE_SIZE = 10;

const getTotalText = (page, pageSize, total, unit) => {
  if (total === 0) return `Hiển thị 0 ${unit}`;
  const from = (page - 1) * pageSize + 1;
  return `Hiển thị ${from}–${Math.min(page * pageSize, total)} trong ${total} ${unit}`;
};

/*
 * Khung danh sách: tab, tìm kiếm, bộ lọc, bảng, phân trang. Phần nào không truyền thì không hiện.
 * tabs: [{ key, label, count }]      filters: các ô Select, DatePicker
 * pagination: { page, pageSize, total, onChange }, dữ liệu mỗi trang do API trả về
 */
function ListCard({
  tabs,
  activeTab,
  onTabChange,
  searchPlaceholder,
  keyword,
  onSearch,
  filters,
  columns,
  dataSource = [],
  rowKey = "id",
  rowSelection,
  loading = false,
  emptyText = "Chưa có dữ liệu",
  unit = "dòng",
  pagination,
  minWidth = 900,
}) {
  const { page = 1, pageSize = PAGE_SIZE, total = dataSource.length, onChange } = pagination ?? {};

  return (
    <div className="list-card">
      {tabs && (
        <Tabs
          activeKey={activeTab}
          onChange={onTabChange}
          styles={{ header: { margin: 0, paddingInline: 20 } }}
          items={tabs.map((tab) => ({
            key: tab.key,
            label: (
              <>
                {tab.label}
                {tab.count !== undefined && (
                  <span className="list-card__count">{tab.count}</span>
                )}
              </>
            ),
          }))}
        />
      )}

      {(searchPlaceholder || filters) && (
        <div className="list-card__toolbar">
          {searchPlaceholder && (
            <Input
              className="list-card__search"
              prefix={<SearchOutlined />}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              allowClear
              value={keyword}
              onChange={(event) => onSearch?.(event.target.value)}
            />
          )}
          {filters}
        </div>
      )}

      <Table
        columns={columns}
        dataSource={dataSource}
        rowKey={rowKey}
        rowSelection={rowSelection}
        loading={loading}
        locale={{ emptyText }}
        pagination={false}
        scroll={{ x: minWidth }}
      />

      <div className="list-card__footer">
        <span>{getTotalText(page, pageSize, total, unit)}</span>
        {total > pageSize && (
          <Pagination
            current={page}
            pageSize={pageSize}
            total={total}
            showSizeChanger={false}
            onChange={onChange}
          />
        )}
      </div>
    </div>
  );
}

export default ListCard;
