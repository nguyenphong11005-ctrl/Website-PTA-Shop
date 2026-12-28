// Form khu quản trị: nhãn 13px, dấu * nằm sau nhãn
const formConfig = {
  classNames: { label: "admin-label" },
  requiredMark: (label, { required }) => (
    <>
      {label}
      {required && <span className="admin-required">*</span>}
    </>
  ),
};

export default formConfig;
