import { useEffect, useState } from 'react';
import { salesApi, productApi } from '../services/api';
import MonthlySalesChart from '../charts/MonthlySalesChart';
import AlertMessage from '../components/AlertMessage';

const emptySaleForm = { productId: '', quantitySold: '', saleDate: '' };

function SalesReport() {
  const [monthlySales, setMonthlySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [saleForm, setSaleForm] = useState(emptySaleForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadReports();
    loadProducts();
  }, []);

  const loadReports = async () => {
    try {
      const [monthlyRes, topRes] = await Promise.all([
        salesApi.getMonthlySummary(),
        salesApi.getTopProducts(),
      ]);
      setMonthlySales(monthlyRes.data);
      setTopProducts(topRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load sales reports.');
    }
  };

  const loadProducts = async () => {
    try {
      const response = await productApi.getAll();
      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products.');
    }
  };

  const handleSaleChange = (e) => {
    setSaleForm({ ...saleForm, [e.target.name]: e.target.value });
  };

  const handleRecordSale = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const payload = {
      productId: parseInt(saleForm.productId, 10),
      quantitySold: parseInt(saleForm.quantitySold, 10),
    };

    if (saleForm.saleDate) {
      payload.saleDate = saleForm.saleDate;
    }

    try {
      await salesApi.record(payload);
      setSuccess('Sale recorded successfully.');
      setSaleForm(emptySaleForm);
      loadReports();
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record sale.');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Sales Report</h2>
        <p className="text-muted">Record sales and view reports</p>
      </div>

      <AlertMessage message={error} type="danger" onClose={() => setError('')} />
      <AlertMessage message={success} type="success" onClose={() => setSuccess('')} />

      <div className="row g-4 mb-4">
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Record a Sale</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleRecordSale}>
                <div className="mb-3">
                  <label className="form-label">Product</label>
                  <select
                    name="productId"
                    className="form-select"
                    value={saleForm.productId}
                    onChange={handleSaleChange}
                    required
                  >
                    <option value="">Select Product</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.productName} (Stock: {p.quantity}, ${p.price})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Quantity Sold</label>
                  <input
                    type="number"
                    name="quantitySold"
                    className="form-control"
                    value={saleForm.quantitySold}
                    onChange={handleSaleChange}
                    min="1"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Sale Date (optional)</label>
                  <input
                    type="date"
                    name="saleDate"
                    className="form-control"
                    value={saleForm.saleDate}
                    onChange={handleSaleChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Record Sale
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="chart-container">
            <h5 className="mb-3">Monthly Sales Summary</h5>
            <MonthlySalesChart data={monthlySales} />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Top Selling Products</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product Name</th>
                  <th>Total Quantity Sold</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center text-muted">
                      No sales data available.
                    </td>
                  </tr>
                ) : (
                  topProducts.map((product, index) => (
                    <tr key={product.productName}>
                      <td>{index + 1}</td>
                      <td>{product.productName}</td>
                      <td>{product.totalQuantitySold}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SalesReport;
