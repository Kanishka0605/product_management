import { useEffect, useState } from "react";

function ProductForm({ onAdd, onUpdate, editProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (editProduct) {
      setName(editProduct.name);
      setPrice(editProduct.price);
    }
  }, [editProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price) {
      alert("Please enter all fields");
      return;
    }

    if (editProduct) {
      onUpdate({
        id: editProduct.id,
        name,
        price,
      });
    } else {
      onAdd({
        id: Date.now(),
        name,
        price,
      });
    }

    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">
        {editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;
