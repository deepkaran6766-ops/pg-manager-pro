"use client";

import { useState } from "react";

type Room = {
  room: string;
  floor: string;
  beds: number;
  occupied: number;
  rent: number;
  status: "Available" | "Full";
};

type AddRoomModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (room: Room) => void;
};

export default function AddRoomModal({
  isOpen,
  onClose,
  onSave,
}: AddRoomModalProps) {
  const [room, setRoom] = useState("");
  const [floor, setFloor] = useState("");
  const [beds, setBeds] = useState(1);
  const [rent, setRent] = useState(0);
  const [status, setStatus] = useState<"Available" | "Full">("Available");

  if (!isOpen) return null;

  const handleSave = () => {
    if (!room || !floor || rent <= 0) {
      alert("Please fill all fields.");
      return;
    }

    onSave({
      room,
      floor,
      beds,
      occupied: 0,
      rent,
      status,
    });

    setRoom("");
    setFloor("");
    setBeds(1);
    setRent(0);
    setStatus("Available");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Add New Room
        </h2>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Room Number"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            placeholder="Floor"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Beds"
            value={beds}
            onChange={(e) => setBeds(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="number"
            placeholder="Rent"
            value={rent}
            onChange={(e) => setRent(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "Available" | "Full")
            }
            className="w-full border rounded-lg p-3"
          >
            <option value="Available">Available</option>
            <option value="Full">Full</option>
          </select>

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="px-5 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Save Room
          </button>

        </div>

      </div>
    </div>
  );
}