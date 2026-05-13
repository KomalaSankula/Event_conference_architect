// src/pages/TourPage.tsx

import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";

import { useTourStore } from "../stores/tour.store";

import "../assets/style.css";

type VenueType = {
  venueName: string;
  address: string;
  capacity: number;
};

const TourPage = () => {
  const location = useLocation();

  const { venueId } =
    location.state || {};

  const { addToTour, tour } =
    useTourStore();

  const [venue, setVenue] =
    useState<VenueType | null>(
      null
    );

  const [showModal, setShowModal] =
    useState(true);

  // FETCH VENUE DETAILS
  useEffect(() => {
    fetchVenue();
  }, []);

  const fetchVenue =
    async () => {
      // MOCK VENUE API
      const data = {
        venueName:
          "React Conf Hall",

        address:
          "Hyderabad, India",

        capacity: 5000,
      };

      setVenue(data);
    };

  // ADD TO TOUR
  const handleAdd = () => {
    addToTour({
      id: venueId,

      title: "React Conf",

      date: "12 Aug",

      lat: 17.385,

      lng: 78.486,
    });

    setShowModal(false);
  };

  return (
    <div className="tour-page">
      {/* MODAL */}
      {showModal && venue && (
        <div className="overlay">
          <div className="modal">
            <h2>
              Venue Details
            </h2>

            <div className="venue-box">
              <p>
                <strong>
                  Venue:
                </strong>{" "}
                {
                  venue.venueName
                }
              </p>

              <p>
                <strong>
                  Address:
                </strong>{" "}
                {venue.address}
              </p>

              <p>
                <strong>
                  Capacity:
                </strong>{" "}
                {
                  venue.capacity
                }
              </p>
            </div>

            <button
              onClick={
                handleAdd
              }
            >
              Add To Tour
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {tour.length > 0 && (
        <div className="map-section">
          <h1>
            🗺️ Tour Map
            Active
          </h1>

          {/* MAP */}
          <iframe
            title="map"
            width="100%"
            height="500"
            style={{
              border: 0,
              borderRadius:
                "20px",
            }}
            loading="lazy"
            src={`https://maps.google.com/maps?q=${tour[0].lat},${tour[0].lng}&z=5&output=embed`}
          />

          {/* MARKERS */}
          <div className="tour-list">
            {tour.map(
              (event) => (
                <div
                  key={
                    event.id
                  }
                  className="tour-card"
                >
                  <div>
                    <h2>
                      {
                        event.title
                      }
                    </h2>

                    <p>
                      📅{" "}
                      {
                        event.date
                      }
                    </p>
                  </div>

                  <div>
                    📍 Marker
                    Active
                  </div>
                </div>
              )
            )}
          </div>

          {/* HOTELS */}
          <div className="hotel-box">
            <h2>
              🏨 Nearby
              Hotels
            </h2>

            <div className="hotel-grid">
              <div className="hotel-card">
                Blue Hotel
              </div>

              <div className="hotel-card">
                Grand Stay
              </div>

              <div className="hotel-card">
                Palm Resort
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourPage;
