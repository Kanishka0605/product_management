import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

function App() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  // Load data ONCE when app starts
  useEffect(() => {
    const storedProducts = JSON.parse(
      localStorage.getItem("products")
    );
    if (storedProducts) {
      setProducts(storedProducts);
    }
  }, []);

  // Save data whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map((p) =>
        p.id === updatedProduct.id ? updatedProduct : p
      )
    );
    setEditProduct(null);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="container">
      <h1>Product Entry System</h1>

      <ProductForm
        onAdd={addProduct}
        onUpdate={updateProduct}
        editProduct={editProduct}
      />

      <h3>Total Products: {products.length}</h3>

      <ProductTable
        products={products}
        onDelete={deleteProduct}
        onEdit={setEditProduct}
      />
    </div>
  );
}

export default App;
