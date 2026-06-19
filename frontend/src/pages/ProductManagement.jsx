import { useEffect, useState } from 'react';
import { productApi } from '../services/api';
import AlertMessage from '../components/AlertMessage';

const emptyForm = { productName: '', category: '', quantity: '', price: '' };

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (keyword = '') => {
    try {
      const response = await productApi.getAll(keyword || undefined);
      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products.');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const payload = {
      productName: form.productName,
      category: form.category,
      quantity: parseInt(form.quantity, 10),
      price: parseFloat(form.price),
    };

    try {
      if (editId) {
        await productApi.update(editId, payload);
        setSuccess('Product updated successfully.');
      } else {
        await productApi.add(payload);
        setSuccess('Product added successfully.');
      }
      setForm(emptyForm);
      setEditId(null);
      loadProducts(search);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product.');
    }
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setForm({
      productName: product.productName,
      category: product.category,
      quantity: product.quantity.toString(),
      price: product.price.toString(),
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productApi.delete(id);
      setSuccess('Product deleted successfully.');
      loadProducts(search);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete product.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProducts(search);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
  };

  return (
    <div>
      <div className="page-header">
        <h2>Product Management</h2>
        <p className="text-muted">Add, edit, delete, and search products</p>
      </div>

      <AlertMessage message={error} type="danger" onClose={() => setError('')} />
      <AlertMessage message={success} type="success" onClose={() => setSuccess('')} />

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">{editId ? 'Edit Product' : 'Add Product'}</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    name="productName"
                    className="form-control"
                    value={form.productName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <input
                    type="text"
                    name="category"
                    className="form-control"
                    value={form.category}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    value={form.quantity}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    {editId ? 'Update' : 'Add'}
                  </button>
                  {editId && (
                    <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Products List</h5>
              <form className="d-flex" onSubmit={handleSearch}>
                <input
                  type="text"
                  className="form-control form-control-sm me-2"
                  placeholder="Search by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="btn btn-sm btn-outline-primary">
                  Search
                </button>
              </form>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center text-muted">
                          No products found.
                        </td>
                      </tr>
                    ) : (
                      products.map((product) => (
                        <tr key={product.id}>
                          <td>{product.id}</td>
                          <td>{product.productName}</td>
                          <td>{product.category}</td>
                          <td>{product.quantity}</td>
                          <td>${product.price.toFixed(2)}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-1"
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(product.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductManagement;
