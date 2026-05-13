import api from "../lib/api";

export const getVenueById = async (venueId: number) => {
  return await api.get(`/venues/${venueId}`);
};