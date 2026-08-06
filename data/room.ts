import { Room } from "../types/room";

export const rooms: Room[] = [
  {
    id: 1,
    room: "101",
    floor: "1st Floor",
    beds: 2,
    occupied: 1,
    rent: 8000,
    status: "Available",
  },
  {
    id: 2,
    room: "102",
    floor: "1st Floor",
    beds: 3,
    occupied: 3,
    rent: 7500,
    status: "Full",
  },
  {
    id: 3,
    room: "201",
    floor: "2nd Floor",
    beds: 2,
    occupied: 0,
    rent: 8500,
    status: "Available",
  },
  {
    id: 4,
    room: "202",
    floor: "2nd Floor",
    beds: 4,
    occupied: 2,
    rent: 7000,
    status: "Available",
  },
];