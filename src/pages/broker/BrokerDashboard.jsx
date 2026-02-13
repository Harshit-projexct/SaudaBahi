import { Link } from "react-router-dom";

export default function BrokerDashboard() {
  return (
    
    <div className="max-w-5xl mx-auto mt-20 p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-3xl font-bold text-green-600 mb-6">Broker Panel</h1>
      <p className="mb-4">Welcome, Broker! Here are some quick links:</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <Link to="/broker/orders" className="text-green-600 hover:underline">
            View Orders
          </Link>
        </li>
        <li>
          <Link to="/broker/clients" className="text-green-600 hover:underline">
            Manage Clients
          </Link>
        </li>
        <li>
          <Link to="/broker/reports" className="text-green-600 hover:underline">
            View Reports
          </Link>
        </li>
      </ul>
    </div>
   
  );
  
}
