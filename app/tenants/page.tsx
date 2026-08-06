export default function Tenants() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">
        👥 Tenants Management
      </h1>

      <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 mb-6">
        + Add New Tenant
      </button>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Room</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Monthly Rent</th>
              <th className="p-3 text-left">Deposit</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="p-3">Aman Sharma</td>
              <td className="p-3">101</td>
              <td className="p-3">9876543210</td>
              <td className="p-3">₹8,500</td>
              <td className="p-3">₹5,000</td>
              <td className="p-3 text-green-600">Active</td>
            </tr>

            <tr className="border-t">
              <td className="p-3">Riya Verma</td>
              <td className="p-3">102</td>
              <td className="p-3">9876501234</td>
              <td className="p-3">₹9,000</td>
              <td className="p-3">₹5,000</td>
              <td className="p-3 text-green-600">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}