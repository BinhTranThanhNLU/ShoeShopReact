
import type React from "react";
import { Link } from "react-router-dom";
import type { ProductTopRatedModel } from "../../models/ProductTopRatedModel";

const ListProductHome: React.FC<{ products: ProductTopRatedModel[] }> = ({
  products,
}) => {
  return (
    <section id="best-sellers" className="best-sellers section">
      {/* Section Title  */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Sản phẩm được đánh giá tốt</h2>
        <p>
          Những mẫu giày thể thao và thời trang được khách hàng yêu thích nhất
          tại cửa hàng
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5">
          {products.slice(0, 8).map((product) => {
            const hasDiscount = (product.discountPercent ?? 0) > 0;
            const finalPrice = hasDiscount
              ? Math.round(
                  product.price * (1 - (product.discountPercent ?? 0) / 100),
                )
              : product.price;
            const positiveCount = product.positiveCount ?? 0;

            return (
              <div className="col-lg-3 col-md-6" key={product.id}>
                <div className="product-item">
                  <div className="product-image">
                    <img
                      src={product.image || "/placeholder.jpg"}
                      alt={product.name}
                      className="img-fluid"
                      loading="lazy"
                    />

                    <div className="product-actions">
                      <button className="action-btn wishlist-btn">
                        <i className="bi bi-heart"></i>
                      </button>
                      <button className="action-btn compare-btn">
                        <i className="bi bi-arrow-left-right"></i>
                      </button>
                      <button className="action-btn quickview-btn">
                        <i className="bi bi-zoom-in"></i>
                      </button>
                    </div>
                    <Link
                      className="cart-btn"
                      to={`/product-detail/${product.id}`}
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                  <div className="product-info">
                    <h4 className="product-name">
                      <Link to={`/product-detail/${product.id}`}>
                        {product.name}
                      </Link>
                    </h4>
                    <div className="product-rating">
                      <div className="stars">
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                      </div>
                      {positiveCount > 0 && (
                        <span className="ms-2 text-muted small">
                          {positiveCount} lượt đánh giá tốt
                        </span>
                      )}
                    </div>
                    <div className="product-price">
                      <span className="current-price">
                        {finalPrice.toLocaleString()}đ
                      </span>
                      {hasDiscount && (
                        <>
                          <span className="old-price">
                            {product.price.toLocaleString()}đ
                          </span>
                          <span className="badge bg-danger ms-2">
                            -{product.discountPercent}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <a href="#more-info" className="btn btn-dark btn-lg">
            Xem thêm
          </a>
        </div>
      </div>
    </section>
  );
};

export default ListProductHome;
