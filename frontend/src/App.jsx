import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ProductManagement from './pages/ProductManagement';
import SupplierManagement from './pages/SupplierManagement';
import PurchaseOrders from './pages/PurchaseOrders';
import SalesReport from './pages/SalesReport';

function App() {
  return (
    <div className="container-fluid">
      <div className="row">
        <Navbar />
        <main className="col-md-10 col-lg-10 p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<ProductManagement />} />
            <Route path="/suppliers" element={<SupplierManagement />} />
            <Route path="/purchase-orders" element={<PurchaseOrders />} />
            <Route path="/sales-report" element={<SalesReport />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
