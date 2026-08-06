"use client";

import { useMemo, useState } from "react";
import { rooms as initialRooms } from "../../data/room";
import AddRoomModal from "../../components/rooms/AddRoomModal";
import RoomStats from "../../components/rooms/RoomStats";

type Room = {
  id: number;
  room: string;
  floor: string;
  beds: number;
  occupied: number;
  rent: number;
  status: "Available" | "Full";
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleAddRoom = (newRoom: Omit<Room, "id">) => {
    const room: Room = {
      id: Date.now(),
      ...newRoom,
    };

    setRooms((prev) => [...prev, room]);
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter(
      (room) =>
        room.room.toLowerCase().includes(search.toLowerCase()) ||
        room.floor.toLowerCase().includes(search.toLowerCase())
    );
  }, [rooms, search]);

  const totalRooms = rooms.length;
  const availableRooms = rooms.filter(
    (r) => r.status === "Available"
  ).length;
  const fullRooms = rooms.filter((r) => r.status === "Full").length;
  const totalRevenue = rooms.reduce((sum, room) => sum + room.rent, 0);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-blue-700">
            Room Management
          </h1>
          <p className="text-gray-500 mt-1">
            Manage all your PG rooms
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg transition"
        >
          + Add Room
        </button>
      </div>

      {/* Stats */}
      <RoomStats
        totalRooms={totalRooms}
        availableRooms={availableRooms}
        fullRooms={fullRooms}
        totalRevenue={totalRevenue}
      />

      {/* Search */}
      <div className="bg-white rounded-xl shadow p-5 mb-6">
        <input
          type="text"
          placeholder="Search by room number or floor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-4 text-left">Room</th>
              <th className="p-4 text-left">Floor</th>
              <th className="p-4 text-left">Beds</th>
              <th className="p-4 text-left">Occupied</th>
              <th className="p-4 text-left">Rent</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredRooms.map((room) => (
              <tr
                key={room.id}
                className="border-b hover:bg-blue-50 transition"
              >
                <td className="p-4 font-medium">{room.room}</td>
                <td className="p-4">{room.floor}</td>
                <td className="p-4">{room.beds}</td>
                <td className="p-4">
                  {room.occupied} / {room.beds}
                </td>
                <td className="p-4 font-semibold">
                  ₹{room.rent.toLocaleString()}
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      room.status === "Available"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {room.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredRooms.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No rooms found.
          </div>
        )}
      </div>

      <AddRoomModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddRoom}
      />
    </div>
  );
}