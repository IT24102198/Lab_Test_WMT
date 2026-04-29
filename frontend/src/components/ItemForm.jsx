import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: "",
      description: "",
      imageUrl: "",
      expiryDate: "",
      stockQuantity: "",
      brandName: "",
      supplierName: "",
      manufacturerCountry: "",
      discountPercentage: "",
      weightSize: "",
      availabilityStatus: "Available",
      manufacturerName: "",
      customerReviewCount: "",
      warrantyPeriod: "",
      temperatureRequirement: "",
      serialNumber: "",
      modelNumber: "",
      barcodeNumber: "",
      color: "",
      freeShippingEligibility: false,
      materialType: "",
      couponCode: "",
      warrantyTerms: "",
      countryOfOrigin: "",
      storageLocation: "",
    }
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      stockQuantity: Number(formData.stockQuantity),
      discountPercentage: Number(formData.discountPercentage),
      customerReviewCount: Number(formData.customerReviewCount),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      {/* Basic Information */}
      <fieldset>
        <legend>Basic Information</legend>
        <label>Item Name *</label>
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Category *</label>
        <input name="category" value={formData.category} onChange={handleChange} required />

        <label>Price *</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label>Description *</label>
        <textarea
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Image URL</label>
        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />
      </fieldset>

      {/* Product Details */}
      <fieldset>
        <legend>Product Details</legend>
        <label>Brand Name</label>
        <input name="brandName" value={formData.brandName} onChange={handleChange} />

        <label>Model Number</label>
        <input name="modelNumber" value={formData.modelNumber} onChange={handleChange} />

        <label>Serial Number</label>
        <input name="serialNumber" value={formData.serialNumber} onChange={handleChange} />

        <label>Barcode Number</label>
        <input name="barcodeNumber" value={formData.barcodeNumber} onChange={handleChange} />

        <label>Color</label>
        <input name="color" value={formData.color} onChange={handleChange} />

        <label>Material Type</label>
        <input name="materialType" value={formData.materialType} onChange={handleChange} />

        <label>Weight / Size</label>
        <input name="weightSize" value={formData.weightSize} onChange={handleChange} />
      </fieldset>

      {/* Manufacturer & Origin */}
      <fieldset>
        <legend>Manufacturer & Origin</legend>
        <label>Manufacturer Name</label>
        <input name="manufacturerName" value={formData.manufacturerName} onChange={handleChange} />

        <label>Country of Origin</label>
        <input name="countryOfOrigin" value={formData.countryOfOrigin} onChange={handleChange} />

        <label>Manufacturer Country</label>
        <input name="manufacturerCountry" value={formData.manufacturerCountry} onChange={handleChange} />
      </fieldset>

      {/* Supplier & Location */}
      <fieldset>
        <legend>Supplier & Storage</legend>
        <label>Supplier Name</label>
        <input name="supplierName" value={formData.supplierName} onChange={handleChange} />

        <label>Storage Location</label>
        <input name="storageLocation" value={formData.storageLocation} onChange={handleChange} />
      </fieldset>

      {/* Stock & Availability */}
      <fieldset>
        <legend>Stock & Availability</legend>
        <label>Stock Quantity</label>
        <input
          type="number"
          name="stockQuantity"
          value={formData.stockQuantity}
          onChange={handleChange}
        />

        <label>Availability Status</label>
        <select name="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange}>
          <option value="Available">Available</option>
          <option value="Out of Stock">Out of Stock</option>
          <option value="Discontinued">Discontinued</option>
          <option value="Pre-order">Pre-order</option>
        </select>

        <label>Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
        />
      </fieldset>

      {/* Pricing & Promotions */}
      <fieldset>
        <legend>Pricing & Promotions</legend>
        <label>Discount Percentage</label>
        <input
          type="number"
          name="discountPercentage"
          value={formData.discountPercentage}
          onChange={handleChange}
          min="0"
          max="100"
        />

        <label>Coupon Code</label>
        <input name="couponCode" value={formData.couponCode} onChange={handleChange} />

        <label>
          <input
            type="checkbox"
            name="freeShippingEligibility"
            checked={formData.freeShippingEligibility}
            onChange={handleChange}
          />
          Free Shipping Eligible
        </label>
      </fieldset>

      {/* Warranty & Support */}
      <fieldset>
        <legend>Warranty & Support</legend>
        <label>Warranty Period</label>
        <input name="warrantyPeriod" value={formData.warrantyPeriod} onChange={handleChange} />

        <label>Warranty Terms</label>
        <textarea
          name="warrantyTerms"
          rows="3"
          value={formData.warrantyTerms}
          onChange={handleChange}
        />

        <label>Temperature Requirement</label>
        <input name="temperatureRequirement" value={formData.temperatureRequirement} onChange={handleChange} />
      </fieldset>

      {/* Customer Reviews */}
      <fieldset>
        <legend>Customer Reviews</legend>
        <label>Customer Review Count</label>
        <input
          type="number"
          name="customerReviewCount"
          value={formData.customerReviewCount}
          onChange={handleChange}
        />
      </fieldset>

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;