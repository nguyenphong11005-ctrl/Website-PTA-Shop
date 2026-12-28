import { PictureOutlined } from "@ant-design/icons";
import "./ProductCell.scss";

// Ô sản phẩm trong bảng. note là mã sản phẩm hoặc màu, size.
function ProductCell({ image, name, note }) {
  return (
    <div className="product-cell">
      {image ? (
        <img className="product-cell__image" src={image} alt={name} />
      ) : (
        <span className="product-cell__image product-cell__image--empty">
          <PictureOutlined />
        </span>
      )}
      <div>
        <span className="product-cell__name">{name}</span>
        {note && <span className="product-cell__note">{note}</span>}
      </div>
    </div>
  );
}

export default ProductCell;
