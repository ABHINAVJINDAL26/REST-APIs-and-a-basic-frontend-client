import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

const initialForm = { name: "", description: "", price: "" };

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((item) => item._id === selectedProductId),
    [products, selectedProductId]
  );

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/products");
      setProducts(res.data.data.products);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setSelectedProductId("");
  };

  const onCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/products", { ...form, price: Number(form.price) });
      setMessage("Product created successfully.");
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create product.");
    }
  };

  const onEditClick = (product) => {
    setSelectedProductId(product._id);
    setForm({
      name: product.name,
      description: product.description || "",
      price: product.price,
    });
  };

  const onUpdate = async () => {
    if (!selectedProductId) return;

    setMessage("");
    setError("");

    try {
      await api.patch(`/products/${selectedProductId}`, {
        ...form,
        price: Number(form.price),
      });
      setMessage("Product updated successfully.");
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update product.");
    }
  };

  const onDelete = async (id) => {
    setMessage("");
    setError("");
    try {
      await api.delete(`/products/${id}`);
      setMessage("Product deleted successfully.");
      if (selectedProductId === id) resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product.");
    }
  };

  return (
    <section className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Protected Dashboard</h1>
          <p>
            Welcome {user?.name} ({user?.role})
          </p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="grid-two">
        <article className="panel">
          <h2>{selectedProduct ? "Edit Product" : "Create Product"}</h2>
          <form onSubmit={onCreate} className="form-grid">
            <input name="name" value={form.name} placeholder="Name" onChange={onChange} required />
            <textarea
              name="description"
              value={form.description}
              placeholder="Description"
              onChange={onChange}
            />
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              placeholder="Price"
              onChange={onChange}
              required
            />
            <button type="submit" disabled={Boolean(selectedProduct)}>
              Create
            </button>
            <button type="button" onClick={onUpdate} disabled={!selectedProduct}>
              Update
            </button>
            <button type="button" onClick={resetForm}>
              Reset
            </button>
          </form>
          {message ? <p className="success">{message}</p> : null}
          {error ? <p className="error">{error}</p> : null}
        </article>

        <article className="panel">
          <h2>Products</h2>
          {loading ? <p className="status">Loading...</p> : null}
          {!loading && products.length === 0 ? <p className="status">No products found.</p> : null}
          <ul className="list">
            {products.map((product) => (
              <li key={product._id} className={selectedProductId === product._id ? "active" : ""}>
                <div>
                  <strong>{product.name}</strong>
                  <p>{product.description || "No description"}</p>
                  <span>${Number(product.price).toFixed(2)}</span>
                </div>
                <div className="actions">
                  <button type="button" onClick={() => onEditClick(product)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => onDelete(product._id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
