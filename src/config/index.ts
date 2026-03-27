import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  services: {
    patients: process.env.PATIENT_SERVICE_URL,
    clinic: process.env.CLINIC_PROVIDER_SERVICE_URL,
    appointments: process.env.APPOINTMENTS_RECORDS_SERVICE_URL,
    auth: process.env.AUTH_SERVICE_SERVICE_URL,
    // Where the Next.js UI server is running (e.g. http://localhost:3005).
    // When set, the gateway will serve UI on the same public port by proxying
    // every request that is NOT under /api/gateway/*.
    ui: process.env.UI_SERVICE_URL,
  },
};
