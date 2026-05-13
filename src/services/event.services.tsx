// src/services/event.service.ts

import api from "../lib/api";

export const getEvents = async () => {
  const response = await api.get(
    "/posts"
  );

  return response.data;
};