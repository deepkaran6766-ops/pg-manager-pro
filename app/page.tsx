import Sidebar from "../components/sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold text-blue-700">
          Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Welcome to PG Manager Pro
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold">🏠 Total Rooms</h2>
            <p className="text-4xl font-bold mt-3">12</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold">👩 Total Tenants</h2>
            <p className="text-4xl font-bold mt-3">28</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold">💰 Rent Collected</h2>
            <p className="text-4xl font-bold mt-3">₹0</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold">⚡ Pending Bills</h2>
            <p className="text-4xl font-bold mt-3">0</p>
          </div>
        </div>
      </main>
    </div>
  );
}