// src/services/hotel.service.ts



// HOTEL API
export const getHotels =
  async (
    lat: number,
    lng: number
  ): Promise<Hotel[]> => {
    // MOCK HOTEL API

    return [
      {
        id: 1,
        name: "Blue Hotel",
        lat: lat + 0.5,
        lng: lng + 0.5,
      },

      {
        id: 2,
        name: "Grand Stay",
        lat: lat + 0.8,
        lng: lng + 0.8,
      },
    ];
  };