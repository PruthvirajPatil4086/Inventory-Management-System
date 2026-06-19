import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function MonthlySalesChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-muted text-center">No sales data available.</p>;
  }

  const chartData = data.map((item) => ({
    name: item.month,
    sales: item.totalAmount,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Sales']} />
        <Bar dataKey="sales" fill="#0d6efd" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default MonthlySalesChart;
