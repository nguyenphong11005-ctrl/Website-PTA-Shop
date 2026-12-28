import "./PageHeader.scss";

function PageHeader({ breadcrumb, title, description, actions }) {
  return (
    <div className="page-header">
      <div>
        {breadcrumb && <div className="page-header__breadcrumb">{breadcrumb}</div>}
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__desc">{description}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </div>
  );
}

export default PageHeader;
