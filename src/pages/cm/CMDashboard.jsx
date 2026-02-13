import { Link } from "react-router-dom";

export default function CMDashboard() {
  return (
   
    <div className="max-w-5xl mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-3xl font-bold text-purple-600 mb-6">CM Panel</h1>
      <p className="mb-4">Welcome, CM! Here are some quick links:</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <Link to="/cm/commodities" className="text-purple-600 hover:underline">
            Manage Commodities
          </Link>
        </li>
        <li>
          <Link to="/cm/orders" className="text-purple-600 hover:underline">
            View Orders
          </Link>
        </li>
        <li>
          <Link to="/cm/reports" className="text-purple-600 hover:underline">
            Generate Reports
          </Link>
        </li>
      </ul>
    </div>
   
  );
}
