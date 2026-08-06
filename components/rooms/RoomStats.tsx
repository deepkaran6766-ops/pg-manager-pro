type RoomStatsProps = {
  totalRooms: number;
  availableRooms: number;
  fullRooms: number;
  totalRevenue: number;
};

export default function RoomStats({
  totalRooms,
  availableRooms,
  fullRooms,
  totalRevenue,
}: RoomStatsProps) {
  const cards = [
    {
      title: "Total Rooms",
      value: totalRooms,
      color: "bg-blue-500",
    },
    {
      title: "Available",
      value: availableRooms,
      color: "bg-green-500",
    },
    {
      title: "Occupied",
      value: fullRooms,
      color: "bg-red-500",
    },
    {
      title: "Monthly Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-xl shadow-md p-5 border"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">{card.title}</p>
              <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
            </div>

            <div className={`${card.color} w-12 h-12 rounded-xl`} />
          </div>
        </div>
      ))}
    </div>
  );
}