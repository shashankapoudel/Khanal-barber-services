// const { randomUUID } = require("crypto");
// const { DateTime } = require("luxon");

// const squareRequest = require("../utils/squareApi");
// const findOrCreateCustomer = require("../services/squareCustomer");
// const SERVICES = require("../config/squareServices");

// const SHOP_TIMEZONE = process.env.SHOP_TIMEZONE || "Australia/Hobart";

// function getTeamMemberIds() {
//   const ids = (process.env.SQUARE_TEAM_MEMBER_IDS || "")
//     .split(",")
//     .map((id) => id.trim())
//     .filter(Boolean);

//   return [...new Set(ids)];
// }

// function getService(serviceId) {
//   const service = SERVICES[serviceId];

//   if (!service) {
//     const error = new Error("Invalid service selected.");
//     error.statusCode = 400;
//     throw error;
//   }

//   if (
//     !service.variationId ||
//     service.variationId.startsWith("REPLACE_") ||
//     !Number.isSafeInteger(service.version) ||
//     service.version <= 0 ||
//     !Number.isSafeInteger(service.duration) ||
//     service.duration <= 0
//   ) {
//     throw new Error("Square service configuration is incomplete.");
//   }

//   return service;
// }

// function validateConfiguration() {
//   if (!process.env.SQUARE_LOCATION_ID) {
//     throw new Error("Square location ID is missing.");
//   }

//   const teamMemberIds = getTeamMemberIds();

//   if (teamMemberIds.length === 0) {
//     throw new Error("No Square team member IDs are configured.");
//   }

//   return teamMemberIds;
// }

// function parseDate(date) {
//   const parsed = DateTime.fromFormat(date, "yyyy-MM-dd", {
//     zone: SHOP_TIMEZONE,
//   });

//   if (!parsed.isValid || parsed.toFormat("yyyy-MM-dd") !== date) {
//     const error = new Error("Invalid appointment date.");
//     error.statusCode = 400;
//     throw error;
//   }

//   return parsed;
// }

// function parseAppointment(date, time) {
//   const appointment = DateTime.fromFormat(
//     `${date} ${time}`,
//     "yyyy-MM-dd h:mm a",
//     {
//       zone: SHOP_TIMEZONE,
//     },
//   );

//   if (!appointment.isValid) {
//     const error = new Error("Invalid appointment date or time.");
//     error.statusCode = 400;
//     throw error;
//   }

//   return appointment;
// }

// // Ask Square for availability across ALL configured barbers.
// async function searchSquareAvailability(service, date, teamMemberIds) {
//   const appointmentDay = parseDate(date);

//   // Square availability search uses a full-day range here.
//   const rangeStart = appointmentDay.startOf("day");
//   const rangeEnd = rangeStart.plus({ days: 1 });

//   const result = await squareRequest(
//     "/v2/bookings/availability/search",
//     "POST",
//     {
//       query: {
//         filter: {
//           start_at_range: {
//             start_at: rangeStart.toUTC().toISO({
//               suppressMilliseconds: true,
//             }),
//             end_at: rangeEnd.toUTC().toISO({
//               suppressMilliseconds: true,
//             }),
//           },

//           location_id: process.env.SQUARE_LOCATION_ID,

//           segment_filters: [
//             {
//               service_variation_id: service.variationId,

//               team_member_id_filter: {
//                 any: teamMemberIds,
//               },
//             },
//           ],
//         },
//       },
//     },
//   );

//   return result.availabilities || [];
// }

// function getCandidatesForTime(availabilities, appointmentDate) {
//   const requestedMillis = appointmentDate.toUTC().toMillis();

//   const candidates = availabilities
//     .filter((slot) => {
//       return DateTime.fromISO(slot.start_at).toMillis() === requestedMillis;
//     })
//     .map((slot) => slot.appointment_segments?.[0]?.team_member_id)
//     .filter(Boolean);

//   // Remove duplicate team member IDs.
//   return [...new Set(candidates)];
// }

// function isBookingConflict(error) {
//   const errors = error.squareErrors || error.errors || [];

//   return (
//     error.statusCode === 409 ||
//     error.status === 409 ||
//     errors.some((item) =>
//       ["BOOKING_ALREADY_EXISTS", "CONFLICT", "BOOKING_NOT_AVAILABLE"].includes(
//         item.code,
//       ),
//     )
//   );
// }

// // ------------------------------------------------------------------
// // GET AVAILABLE TIMES
// // POST /booking/availability
// // Body: { serviceId, date }
// // ------------------------------------------------------------------

// exports.getAvailability = async (req, res) => {
//   try {
//     const { serviceId, date } = req.body;

//     if (!serviceId || !date) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select a service and date.",
//       });
//     }

//     const teamMemberIds = validateConfiguration();
//     const service = getService(serviceId);

//     const availabilities = await searchSquareAvailability(
//       service,
//       date,
//       teamMemberIds,
//     );

//     // One time should appear only once, even if both barbers are free.
//     const availableTimes = [
//       ...new Set(
//         availabilities
//           .map((slot) => {
//             if (!slot.start_at) return null;

//             return DateTime.fromISO(slot.start_at)
//               .setZone(SHOP_TIMEZONE)
//               .toFormat("h:mm a");
//           })
//           .filter(Boolean),
//       ),
//     ].sort((a, b) => {
//       const first = DateTime.fromFormat(a, "h:mm a", {
//         zone: SHOP_TIMEZONE,
//       });
//       const second = DateTime.fromFormat(b, "h:mm a", {
//         zone: SHOP_TIMEZONE,
//       });

//       return first.toMillis() - second.toMillis();
//     });

//     return res.status(200).json({
//       success: true,
//       availableTimes,
//       message:
//         availableTimes.length > 0
//           ? "Available appointment times retrieved."
//           : "No one is available on this date.",
//     });
//   } catch (error) {
//     console.error("Availability search error:", error);

//     return res.status(error.statusCode || 502).json({
//       success: false,
//       message:
//         error.statusCode === 400
//           ? error.message
//           : "We could not check appointment availability. Please try again.",
//     });
//   }
// };

// // ------------------------------------------------------------------
// // CREATE BOOKING
// // POST /booking/create
// // Body: { name, phone, serviceId, date, time }
// // ------------------------------------------------------------------

// exports.createBooking = async (req, res) => {
//   try {
//     const { name, phone, serviceId, date, time } = req.body;

//     // 1. Validate booking information.
//     if (!name?.trim() || !phone?.trim() || !serviceId || !date || !time) {
//       return res.status(400).json({
//         success: false,
//         message: "Please complete all booking fields.",
//       });
//     }

//     // 2. Validate Square configuration.
//     const teamMemberIds = validateConfiguration();

//     // 3. Validate service.
//     const service = getService(serviceId);

//     // 4. Parse the requested date and time in the shop timezone.
//     const appointmentDate = parseAppointment(date, time);

//     if (
//       appointmentDate.toMillis() <=
//       DateTime.now().setZone(SHOP_TIMEZONE).toMillis()
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select a future appointment.",
//       });
//     }

//     const startAt = appointmentDate.toUTC().toISO({
//       suppressMilliseconds: true,
//     });

//     // 5. Recheck availability immediately before creating the booking.
//     const availabilities = await searchSquareAvailability(
//       service,
//       date,
//       teamMemberIds,
//     );

//     const availableTeamMembers = getCandidatesForTime(
//       availabilities,
//       appointmentDate,
//     );

//     if (availableTeamMembers.length === 0) {
//       return res.status(409).json({
//         success: false,
//         message:
//           "Sorry, no one is available at this time. Please choose another time.",
//       });
//     }

//     // 6. Find or create customer in Square.
//     const customerId = await findOrCreateCustomer(name.trim(), phone.trim());

//     if (!customerId) {
//       throw new Error("Could not find or create Square customer.");
//     }

//     // 7. Try available barbers one by one.
//     // If one becomes unavailable, try the next available barber.
//     let result = null;
//     let assignedTeamMemberId = null;

//     for (const teamMemberId of availableTeamMembers) {
//       try {
//         result = await squareRequest("/v2/bookings", "POST", {
//           idempotency_key: randomUUID(),

//           booking: {
//             location_id: process.env.SQUARE_LOCATION_ID,
//             customer_id: customerId,
//             start_at: startAt,

//             appointment_segments: [
//               {
//                 duration_minutes: service.duration,
//                 team_member_id: teamMemberId,
//                 service_variation_id: service.variationId,
//                 service_variation_version: service.version,
//               },
//             ],
//           },
//         });

//         if (!result.booking?.id) {
//           throw new Error("Square did not return a booking ID.");
//         }

//         assignedTeamMemberId = teamMemberId;
//         break;
//       } catch (bookingError) {
//         if (isBookingConflict(bookingError)) {
//           console.warn(
//             `Barber ${teamMemberId} became unavailable. Trying another barber.`,
//           );

//           continue;
//         }

//         throw bookingError;
//       }
//     }

//     // 8. No barber could accept the booking.
//     if (!result?.booking?.id) {
//       return res.status(409).json({
//         success: false,
//         message:
//           "Sorry, this appointment was just taken. No one else is available at this time. Please choose another time.",
//       });
//     }

//     // 9. Return successful confirmation.
//     return res.status(201).json({
//       success: true,

//       message: "Your appointment has been booked successfully!",

//       booking: {
//         id: result.booking.id,
//         status: result.booking.status,
//         customerId,
//         serviceId,
//         date,
//         time,
//         price: service.price,
//         teamMemberId: assignedTeamMemberId,
//       },
//     });
//   } catch (error) {
//     console.error("Booking integration error:", error);

//     if (isBookingConflict(error)) {
//       return res.status(409).json({
//         success: false,
//         message:
//           "Sorry, this appointment time has just been booked. Please choose another time.",
//       });
//     }

//     return res.status(error.statusCode || 502).json({
//       success: false,
//       message:
//         error.statusCode === 400
//           ? error.message
//           : "We could not complete your booking. Please try again or contact the shop.",
//     });
//   }
// };

// controllers/bookingController.js

const { randomUUID } = require("crypto");
const { DateTime } = require("luxon");

const squareRequest = require("../utils/squareApi");
const findOrCreateCustomer = require("../services/squareCustomer");
const {
  getLiveService,
  getPublicServices,
} = require("../services/squareCatalog");

const SHOP_TIMEZONE = process.env.SHOP_TIMEZONE || "Australia/Hobart";

function getTeamMemberIds() {
  const ids = (process.env.SQUARE_TEAM_MEMBER_IDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  return [...new Set(ids)];
}

// CHANGED: services now come live from Square (price, version, duration),
// with config/squareServices.js as the fallback.
async function getService(serviceId, { fresh = false } = {}) {
  const service = await getLiveService(serviceId, { fresh });

  if (!service) {
    const error = new Error("Invalid service selected.");
    error.statusCode = 400;
    throw error;
  }

  if (
    !service.variationId ||
    service.variationId.startsWith("REPLACE_") ||
    !Number.isSafeInteger(service.version) ||
    service.version <= 0 ||
    !Number.isSafeInteger(service.duration) ||
    service.duration <= 0
  ) {
    throw new Error("Square service configuration is incomplete.");
  }

  return service;
}

function validateConfiguration() {
  if (!process.env.SQUARE_LOCATION_ID) {
    throw new Error("Square location ID is missing.");
  }

  const teamMemberIds = getTeamMemberIds();

  if (teamMemberIds.length === 0) {
    throw new Error("No Square team member IDs are configured.");
  }

  return teamMemberIds;
}

function parseDate(date) {
  const parsed = DateTime.fromFormat(date, "yyyy-MM-dd", {
    zone: SHOP_TIMEZONE,
  });

  if (!parsed.isValid || parsed.toFormat("yyyy-MM-dd") !== date) {
    const error = new Error("Invalid appointment date.");
    error.statusCode = 400;
    throw error;
  }

  return parsed;
}

function parseAppointment(date, time) {
  const appointment = DateTime.fromFormat(
    `${date} ${time}`,
    "yyyy-MM-dd h:mm a",
    {
      zone: SHOP_TIMEZONE,
    },
  );

  if (!appointment.isValid) {
    const error = new Error("Invalid appointment date or time.");
    error.statusCode = 400;
    throw error;
  }

  return appointment;
}

// Ask Square for availability across ALL configured barbers.
async function searchSquareAvailability(service, date, teamMemberIds) {
  const appointmentDay = parseDate(date);

  // Square availability search uses a full-day range here.
  const rangeStart = appointmentDay.startOf("day");
  const rangeEnd = rangeStart.plus({ days: 1 });

  const result = await squareRequest(
    "/v2/bookings/availability/search",
    "POST",
    {
      query: {
        filter: {
          start_at_range: {
            start_at: rangeStart.toUTC().toISO({
              suppressMilliseconds: true,
            }),
            end_at: rangeEnd.toUTC().toISO({
              suppressMilliseconds: true,
            }),
          },

          location_id: process.env.SQUARE_LOCATION_ID,

          segment_filters: [
            {
              service_variation_id: service.variationId,

              team_member_id_filter: {
                any: teamMemberIds,
              },
            },
          ],
        },
      },
    },
  );

  return result.availabilities || [];
}

function getCandidatesForTime(availabilities, appointmentDate) {
  const requestedMillis = appointmentDate.toUTC().toMillis();

  const candidates = availabilities
    .filter((slot) => {
      return DateTime.fromISO(slot.start_at).toMillis() === requestedMillis;
    })
    .map((slot) => slot.appointment_segments?.[0]?.team_member_id)
    .filter(Boolean);

  // Remove duplicate team member IDs.
  return [...new Set(candidates)];
}

function isBookingConflict(error) {
  const errors = error.squareErrors || error.errors || [];

  return (
    error.statusCode === 409 ||
    error.status === 409 ||
    errors.some((item) =>
      ["BOOKING_ALREADY_EXISTS", "CONFLICT", "BOOKING_NOT_AVAILABLE"].includes(
        item.code,
      ),
    )
  );
}

// ------------------------------------------------------------------
// NEW: GET SERVICES (prices come live from Square)
// GET /booking/services
// ------------------------------------------------------------------

exports.getServices = async (req, res) => {
  try {
    const { services, categories } = await getPublicServices();

    // Let browsers / CDNs reuse the answer briefly
    res.set("Cache-Control", "public, max-age=60");

    return res.status(200).json({
      success: true,
      categories,
      services,
    });
  } catch (error) {
    console.error("Get services error:", error);

    return res.status(502).json({
      success: false,
      message: "We could not load the service prices. Please try again.",
    });
  }
};

// ------------------------------------------------------------------
// GET AVAILABLE TIMES
// POST /booking/availability
// Body: { serviceId, date }
// ------------------------------------------------------------------

exports.getAvailability = async (req, res) => {
  try {
    const { serviceId, date } = req.body;

    if (!serviceId || !date) {
      return res.status(400).json({
        success: false,
        message: "Please select a service and date.",
      });
    }

    const teamMemberIds = validateConfiguration();
    const service = await getService(serviceId);

    const availabilities = await searchSquareAvailability(
      service,
      date,
      teamMemberIds,
    );

    // One time should appear only once, even if both barbers are free.
    const availableTimes = [
      ...new Set(
        availabilities
          .map((slot) => {
            if (!slot.start_at) return null;

            return DateTime.fromISO(slot.start_at)
              .setZone(SHOP_TIMEZONE)
              .toFormat("h:mm a");
          })
          .filter(Boolean),
      ),
    ].sort((a, b) => {
      const first = DateTime.fromFormat(a, "h:mm a", {
        zone: SHOP_TIMEZONE,
      });
      const second = DateTime.fromFormat(b, "h:mm a", {
        zone: SHOP_TIMEZONE,
      });

      return first.toMillis() - second.toMillis();
    });

    return res.status(200).json({
      success: true,
      availableTimes,
      message:
        availableTimes.length > 0
          ? "Available appointment times retrieved."
          : "No one is available on this date.",
    });
  } catch (error) {
    console.error("Availability search error:", error);

    return res.status(error.statusCode || 502).json({
      success: false,
      message:
        error.statusCode === 400
          ? error.message
          : "We could not check appointment availability. Please try again.",
    });
  }
};

// ------------------------------------------------------------------
// CREATE BOOKING
// POST /booking/create
// Body: { name, phone, serviceId, date, time }
// ------------------------------------------------------------------

exports.createBooking = async (req, res) => {
  try {
    const { name, phone, serviceId, date, time } = req.body;

    // 1. Validate booking information.
    if (!name?.trim() || !phone?.trim() || !serviceId || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "Please complete all booking fields.",
      });
    }

    // 2. Validate Square configuration.
    const teamMemberIds = validateConfiguration();

    // 3. Validate service. CHANGED: { fresh: true } skips the cache so the
    //    booking always uses the current Square version, price and duration.
    const service = await getService(serviceId, { fresh: true });

    // 4. Parse the requested date and time in the shop timezone.
    const appointmentDate = parseAppointment(date, time);

    if (
      appointmentDate.toMillis() <=
      DateTime.now().setZone(SHOP_TIMEZONE).toMillis()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a future appointment.",
      });
    }

    const startAt = appointmentDate.toUTC().toISO({
      suppressMilliseconds: true,
    });

    // 5. Recheck availability immediately before creating the booking.
    const availabilities = await searchSquareAvailability(
      service,
      date,
      teamMemberIds,
    );

    const availableTeamMembers = getCandidatesForTime(
      availabilities,
      appointmentDate,
    );

    if (availableTeamMembers.length === 0) {
      return res.status(409).json({
        success: false,
        message:
          "Sorry, no one is available at this time. Please choose another time.",
      });
    }

    // 6. Find or create customer in Square.
    const customerId = await findOrCreateCustomer(name.trim(), phone.trim());

    if (!customerId) {
      throw new Error("Could not find or create Square customer.");
    }

    // 7. Try available barbers one by one.
    // If one becomes unavailable, try the next available barber.
    let result = null;
    let assignedTeamMemberId = null;

    for (const teamMemberId of availableTeamMembers) {
      try {
        result = await squareRequest("/v2/bookings", "POST", {
          idempotency_key: randomUUID(),

          booking: {
            location_id: process.env.SQUARE_LOCATION_ID,
            customer_id: customerId,
            start_at: startAt,

            appointment_segments: [
              {
                duration_minutes: service.duration,
                team_member_id: teamMemberId,
                service_variation_id: service.variationId,
                service_variation_version: service.version,
              },
            ],
          },
        });

        if (!result.booking?.id) {
          throw new Error("Square did not return a booking ID.");
        }

        assignedTeamMemberId = teamMemberId;
        break;
      } catch (bookingError) {
        if (isBookingConflict(bookingError)) {
          console.warn(
            `Barber ${teamMemberId} became unavailable. Trying another barber.`,
          );

          continue;
        }

        throw bookingError;
      }
    }

    // 8. No barber could accept the booking.
    if (!result?.booking?.id) {
      return res.status(409).json({
        success: false,
        message:
          "Sorry, this appointment was just taken. No one else is available at this time. Please choose another time.",
      });
    }

    // 9. Return successful confirmation.
    return res.status(201).json({
      success: true,

      message: "Your appointment has been booked successfully!",

      booking: {
        id: result.booking.id,
        status: result.booking.status,
        customerId,
        serviceId,
        date,
        time,
        price: service.price,
        teamMemberId: assignedTeamMemberId,
      },
    });
  } catch (error) {
    console.error("Booking integration error:", error);

    if (isBookingConflict(error)) {
      return res.status(409).json({
        success: false,
        message:
          "Sorry, this appointment time has just been booked. Please choose another time.",
      });
    }

    return res.status(error.statusCode || 502).json({
      success: false,
      message:
        error.statusCode === 400
          ? error.message
          : "We could not complete your booking. Please try again or contact the shop.",
    });
  }
};
