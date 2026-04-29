import { Link } from "react-router-dom";
import { useState } from "react";

function ItemCard({ item, onDelete }) {
  const [imageError, setImageError] = useState(false);

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const getAvailabilityClass = (status) => {
    switch (status) {
      case "Available":
        return "status-available";
      case "Out of Stock":
        return "status-out-of-stock";
      case "Discontinued":
        return "status-discontinued";
      case "Pre-order":
        return "status-preorder";
      default:
        return "";
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="card">
      <div className="card-image-container">
        {!imageError && item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="card-image"
            onError={handleImageError}
          />
        ) : (
          <div className="card-image-placeholder">
            <span>No Image Available</span>
          </div>
        )}
      </div>
      <h3>{item.name}</h3>

      {/* Basic Info */}
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Price:</strong> ${item.price}</p>
      {item.discountPercentage > 0 && (
        <p><strong>Discount:</strong> {item.discountPercentage}% OFF</p>
      )}
      {item.freeShippingEligibility && (
        <p><strong>Free Shipping:</strong> ✓ Eligible</p>
      )}

      {/* Product Details */}
      {item.brandName && <p><strong>Brand:</strong> {item.brandName}</p>}
      {item.color && <p><strong>Color:</strong> {item.color}</p>}
      {item.weightSize && <p><strong>Weight/Size:</strong> {item.weightSize}</p>}

      {/* Stock & Availability */}
      {item.stockQuantity !== undefined && (
        <p><strong>Stock:</strong> {item.stockQuantity} units</p>
      )}
      {item.availabilityStatus && (
        <p><strong>Status:</strong> <span className={getAvailabilityClass(item.availabilityStatus)}>{item.availabilityStatus}</span></p>
      )}

      {/* Additional Details */}
      {item.manufacturerName && <p><strong>Manufacturer:</strong> {item.manufacturerName}</p>}
      {item.warrantyPeriod && <p><strong>Warranty:</strong> {item.warrantyPeriod}</p>}
      {item.customerReviewCount > 0 && (
        <p><strong>Reviews:</strong> {item.customerReviewCount}</p>
      )}

      <p>{item.description}</p>

      <div className="card-actions">
        <Link className="btn secondary" to={`/edit-item/${item._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;