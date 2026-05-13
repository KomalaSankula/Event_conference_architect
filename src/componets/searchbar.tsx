// src/pages/SearchEvents.tsx

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import { getEvents } from "../services/event.services";

import "../assets/style.css";

type EventType = {
  id: number;
  title: string;
  body: string;
  venueId: number;
};

const SearchEvents = () => {
  const navigate =
    useNavigate();

  const [search, setSearch] =
    useState("");

  const [events, setEvents] =
    useState<EventType[]>([]);

  const [
    filteredEvents,
    setFilteredEvents,
  ] = useState<EventType[]>(
    []
  );

  // GET EVENTS
  const fetchEvents =
    async () => {
      try {
        const res =
          await getEvents();

        const data =
          res?.data || res;

        setEvents(data);

        setFilteredEvents(
          data
        );
      } catch (err) {
        console.log(
          "API error:",
          err
        );
      }
    };

  useEffect(() => {
    fetchEvents();
  }, []);

  // SEARCH FILTER
  useEffect(() => {
    const filtered =
      events.filter(
        (event) =>
          event.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    setFilteredEvents(
      filtered
    );
  }, [search, events]);

  // ADD TO TOUR
  const handleAddToTour = (
    event: EventType
  ) => {
    console.log(
      "CLICKED EVENT:",
      event
    );

    // DIRECT NAVIGATION
    navigate("/tour", {
      state: {
        venueId:
          event.venueId,

        eventData: event,
      },
    });
  };

  return (
    <div className="page">
      <div className="container">
        <h1>
          Search Events
        </h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        {/* EVENTS */}
        <div className="grid">
          {filteredEvents.map(
            (event) => (
              <div
                key={event.id}
                className="card"
              >
                <h2>
                  {
                    event.title
                  }
                </h2>

                <p>
                  {event.body}
                </p>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    handleAddToTour(
                      event
                    )
                  }
                >
                  Add To Tour
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchEvents;