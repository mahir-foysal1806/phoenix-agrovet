import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { getProducts, saveProduct } from "../lib/data";

const initial = {
  name: "",
  category: "Veterinary Medicines",
  price: "",
  stock: "",
  unit: "pack",
  shortDescription: "",
  description: "",
  species: "",
  packSize: "",
  sku: "",
  imageUrl: "",
  imagePath: "",
  active: true,
};

export default function AdminProductForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      getProducts()
        .then((ps) => {
          const p = ps.find((x) => x.id === id);
          if (p) setForm({ ...initial, ...p });
        })
        .catch(() => setError("Could not load product."));
    }
  }, [id]);

  const change = (e) =>
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const { id: ignore, ...payload } = form;
      await saveProduct(payload, null, id);
      nav("/admin");
    } catch (e) {
      setError("Save failed. Check Firestore Rules and product details.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-form-page">
      <div className="admin-form-top">
        <Link to="/admin" className="back-link">
          <ArrowLeft size={16} /> Dashboard
        </Link>
        <span className="eyebrow">PRODUCT CATALOGUE</span>
        <h1>
          {id ? "Edit" : "Add"} <em>product.</em>
        </h1>
        <p>
          Enter accurate product details. Only publish verified product
          information.
        </p>
      </div>

      <form className="admin-product-form" onSubmit={submit}>
        <div className="form-grid">
          <label className="span-two">
            Product name *
            <input
              name="name"
              required
              value={form.name}
              onChange={change}
              placeholder="e.g. Poultry Vitamin Premix"
            />
          </label>

          <label>
            Category *
            <select name="category" value={form.category} onChange={change}>
              {[
                "Veterinary Medicines",
                "Poultry Healthcare",
                "Livestock Healthcare",
                "Feed Supplements",
                "Nutritional Products",
                "Veterinary Pre-mix",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <label>
            SKU / Product code
            <input name="sku" value={form.sku} onChange={change} />
          </label>

          <label>
            Price (BDT)
            <input
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={change}
              placeholder="Leave blank for inquiry"
            />
          </label>

          <label>
            Stock quantity
            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={change}
            />
          </label>

          <label>
            Unit
            <input
              name="unit"
              value={form.unit}
              onChange={change}
              placeholder="pack, bottle, kg"
            />
          </label>

          <label>
            Pack size
            <input name="packSize" value={form.packSize} onChange={change} />
          </label>

          <label>
            Target species
            <input
              name="species"
              value={form.species}
              onChange={change}
              placeholder="Poultry, cattle, etc."
            />
          </label>

          <label className="span-two">
            Short description
            <input
              name="shortDescription"
              value={form.shortDescription}
              onChange={change}
            />
          </label>

          <label className="span-two">
            Full description
            <textarea
              name="description"
              rows="5"
              value={form.description}
              onChange={change}
            />
          </label>

          <label className="span-two upload-field">
            <ImagePlus /> Product image URL
            <input
              type="url"
              name="imageUrl"
              value={form.imageUrl}
              onChange={change}
              placeholder="https://example.com/product-image.jpg"
            />
            {form.imageUrl && (
              <img
                src={form.imageUrl}
                alt="Product preview"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "contain",
                }}
              />
            )}
            <small>Paste a publicly accessible image URL.</small>
          </label>

          <label className="checkbox-label span-two">
            <input
              type="checkbox"
              name="active"
              checked={form.active !== false}
              onChange={change}
            />{" "}
            Product is active and visible to customers
          </label>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <Link className="button button-outline" to="/admin">
            Cancel
          </Link>
          <button className="button" disabled={busy}>
            {busy ? "Saving..." : "Save product"}
          </button>
        </div>
      </form>
    </main>
  );
}
