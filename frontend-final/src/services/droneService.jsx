export const getAvailableDrones = async () => {
  const res = await fetch("/api/drones/available");
  return res.json();
};

export const getBookedDates = async (droneId) => {
  const res = await fetch(`/api/drones/${droneId}/booked-dates`);
  return res.json();
};
