import { useEffect, useState } from 'react';
import { purchaseOrderApi, productApi, supplierApi } from '../services/api';
import AlertMessage from '../components/AlertMessage';

const emptyForm = { productId: '', supplierId: '', quantity: '', orderDate: '' };

function PurchaseOrders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ordersRes, productsRes, suppliersRes] = await Promise.all([
        purchaseOrderApi.getAll(),
        productApi.getAll(),
        supplierApi.getAll(),
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
      setSuppliers(suppliersRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data.');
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
      productId: parseInt(form.productId, 10),
      supplierId: parseInt(form.supplierId, 10),
      quantity: parseInt(form.quantity, 10),
    };

    if (form.orderDate) {
      payload.orderDate = form.orderDate;
    }

    try {
      await purchaseOrderApi.create(payload);
      setSuccess('Purchase order created successfully.');
      setForm(emptyForm);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create purchase order.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Purchase Orders</h2>
        <p className="text-muted">Create purchase orders and view history</p>
      </div>

      <AlertMessage message={error} type="danger" onClose={() => setError('')} />
      <AlertMessage message={success} type="success" onClose={() => setSuccess('')} />

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Create Purchase Order</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Product</label>
                  <select
                    name="productId"
                    className="form-select"
                    value={form.productId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Product</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.productName} (Stock: {p.quantity})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Supplier</label>
                  <select
                    name="supplierId"
                    className="form-select"
                    value={form.supplierId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Supplier</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.supplierName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    value={form.quantity}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Order Date (optional)</label>
                  <input
                    type="date"
                    name="orderDate"
                    className="form-control"
                    value={form.orderDate}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Create Order
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Purchase History</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product</th>
                      <th>Supplier</th>
                      <th>Quantity</th>
                      <th>Order Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-muted">
                          No purchase orders found.
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.productName}</td>
                          <td>{order.supplierName}</td>
                          <td>{order.quantity}</td>
                          <td>{order.orderDate}</td>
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

export default PurchaseOrders;
