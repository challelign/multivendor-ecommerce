import net from "net";

/**
 * Checks if the SMTP server is reachable.
 * This is used to ensure email verification links can be sent before completing registration/login.
 */
export async function checkEmailConnectivity(): Promise<boolean> {
  return new Promise((resolve) => {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT) || 587;

    console.log(`[Email Connectivity Check] Checking ${host}:${port}...`);

    const socket = new net.Socket();
    socket.setTimeout(5000); // 5 second timeout

    socket.connect(port, host, () => {
      console.log(`[Email Connectivity Check] Successfully connected to ${host}:${port}`);
      socket.end();
      resolve(true);
    });

    socket.on("error", (err) => {
      console.error(`[Email Connectivity Check] Failed to connect to ${host}:${port}:`, err.message);
      socket.destroy();
      resolve(false);
    });

    socket.on("timeout", () => {
      console.error(`[Email Connectivity Check] Timeout connecting to ${host}:${port}`);
      socket.destroy();
      resolve(false);
    });
  });
}
