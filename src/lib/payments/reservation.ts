import axios from "axios";

/**
 * Confirms a reservation via an external API after a successful payment.
 */
export async function confirmReservation({
  reservationId,
  paymentRef,
}: {
  reservationId: string;
  paymentRef: string;
}) {
  try {
    // Note: In a production environment, this URL should be in an environment variable.
    const apiUrl =
      process.env.RESERVATION_CONFIRM_URL ||
      "http://eziapi-prodp/api/public/confirmPayment";

    await axios.post(
      apiUrl,
      {
        reservationId,
        paymentRef,
        reservationStatus: 1, // 1 typically means confirmed/paid
      },
      { timeout: 5000 },
    );

    console.log(
      `[Reservation] Confirmed reservationId: ${reservationId} with paymentRef: ${paymentRef}`,
    );
    return { success: true };
  } catch (error: any) {
    console.error(
      `[Reservation] Confirmation failed for reservationId: ${reservationId}. Error: ${error.message}`,
    );
    // We don't necessarily want to fail the whole payment process if the reservation API is down,
    // but we should log it for manual retry.
    return { success: false, error: error.message };
  }
}

// Children's Waterproof Boots (EU 28)
// Merchant order number:1774554749199
