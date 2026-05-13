// // // src/stores/tour.store.ts

// // import { create } from "zustand";

// // interface TourEvent {
// //   id: number;
// //   title: string;
// //   date: string;
// //   lat: number;
// //   lng: number;
// // }

// // interface TourStore {
// //   tour: TourEvent[];

// //   addToTour: (
// //     event: TourEvent
// //   ) => void;

// //   updateCoordinates: (
// //     id: number,
// //     lat: number,
// //     lng: number
// //   ) => void;
// // }

// // export const useTourStore =
// //   create<TourStore>()(
// //     (set) => ({
// //       tour: [],

// //       addToTour: (event) => {
// //         set((state) => ({
// //           tour: [
// //             ...state.tour,
// //             event,
// //           ],
// //         }));
// //       },

// //       updateCoordinates: (
// //         id,
// //         lat,
// //         lng
// //       ) => {
// //         set((state) => ({
// //           tour: state.tour.map(
// //             (item) =>
// //               item.id === id
// //                 ? {
// //                     ...item,
// //                     lat,
// //                     lng,
// //                   }
// //                 : item
// //           ),
// //         }));
// //       },
// //     })
// //   );




// // src/stores/tour.store.ts

// import { create } from "zustand";

// export interface TourEvent {
//   id: number;

//   title: string;

//   date: string;

//   time: string;

//   city: string;

//   lat: number;

//   lng: number;
// }

// interface TourStore {
//   tour: TourEvent[];

//   addToTour: (
//     event: TourEvent
//   ) => void;




// src/stores/tour.store.ts

import { create } from "zustand";

export interface TourEvent {
  id: number;

  title: string;

  date: string;

  time: string;

  city: string;

  lat: number;

  lng: number;
}

interface TourStore {
  tour: TourEvent[];

  addToTour: (
    event: TourEvent
  ) => void;

  updateCoordinates: (
    id: number,
    lat: number,
    lng: number
  ) => void;
}

export const useTourStore =
  create<TourStore>()(
    (set) => ({
      tour: [],

      // ADD EVENT
      addToTour: (
        event
      ) => {
        set((state) => ({
          tour: [
            ...state.tour,
            event,
          ],
        }));
      },

      // UPDATE MARKER POSITION
      updateCoordinates: (
        id,
        lat,
        lng
      ) => {
        set((state) => ({
          tour:
            state.tour.map(
              (item) =>
                item.id ===
                id
                  ? {
                      ...item,
                      lat,
                      lng,
                    }
                  : item
            ),
        }));
      },
    })
  );