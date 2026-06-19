import { useEffect, useState } from 'react';
import { dashboardApi, salesApi } from '../services/api';
import MonthlySalesChart from '../charts/MonthlySalesChart';
import CategoryPieChart from '../charts/CategoryPieChart';
import AlertMessage from '../components/AlertMessage';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [monthlySales, setMonthlySales] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [statsRes, monthlyRes, categoryRes] = await Promise.all([
        dashboardApi.getStats(),
        salesApi.getMonthlySummary(),
        salesApi.getCategoryDistribution(),
      ]);
      setStats(statsRes.data);
      setMonthlySales(monthlyRes.data);
      setCategoryData(categoryRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data.');
    }
  };

  const statCards = stats
    ? [
        { title: 'Total Products', value: stats.totalProducts, color: 'primary' },
        { title: 'Total Stock Quantity', value: stats.totalStockQuantity, color: 'success' },
        { title: 'Total Suppliers', value: stats.totalSuppliers, color: 'warning' },
        { title: 'Total Sales', value: `$${stats.totalSales.toFixed(2)}`, color: 'info' },
      ]
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p className="text-muted">Overview of your inventory system</p>
      </div>

      <AlertMessage message={error} onClose={() => setError('')} />

      <div className="row g-4 mb-4">
        {statCards.map((card) => (
          <div key={card.title} className="col-md-6 col-lg-3">
            <div className={`card stat-card border-start border-4 border-${card.color}`}>
              <div className="card-body">
                <h6 className="text-muted">{card.title}</h6>
                <h3 className="mb-0">{card.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="chart-container">
            <h5 className="mb-3">Monthly Sales</h5>
            <MonthlySalesChart data={monthlySales} />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="chart-container">
            <h5 className="mb-3">Product Category Distribution</h5>
            <CategoryPieChart data={categoryData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
