const axios = require("axios");
exports.confirmReservation = async ({
  reservationId,
  paymentRef,
}) => {
  try {
    await axios.post(
      "http://eziapi-prodp/api/public/confirmPayment",
      {
        reservationId,
        paymentRef,
        reservationStatus: 1,
      },
      { timeout: 5000 }
    );

    console.log("Reservation confirmed:", reservationId);
  } catch (error) {
    console.error(
      "Reservation confirmation failed:",
      error.message
    );
  }
};