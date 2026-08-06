export interface Room {
  id: number;
  room: string;
  floor: string;
  beds: number;
  occupied: number;
  rent: number;
  status: "Available" | "Full";
}