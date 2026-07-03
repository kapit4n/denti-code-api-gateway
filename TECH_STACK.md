# Tech Stack

| Layer              | Technology                              |
|--------------------|-----------------------------------------|
| Runtime            | Node.js                                 |
| Language           | TypeScript (compiled via `tsc`)         |
| Web Framework      | Express v5.1.0                          |
| Reverse Proxy      | http-proxy-middleware v3.0.5            |
| HTTP Client        | axios v1.10.0                           |
| Security           | helmet v8.1.0                           |
| CORS               | cors v2.8.5                             |
| Logging            | morgan v1.10.0                          |
| Dev Runner         | nodemon + ts-node                       |
| Config             | dotenv                                  |

## Key Dependencies

| Package                    | Purpose                                 |
|----------------------------|-----------------------------------------|
| express v5.1.0             | Web framework                           |
| http-proxy-middleware v3   | Reverse proxy to downstream services    |
| axios v1.10.0              | HTTP client (auth introspection)        |
| helmet v8.1.0              | Security headers                        |
| cors v2.8.5                | Cross-Origin Resource Sharing           |
| morgan v1.10.0             | HTTP request logging                    |
| dotenv v16.5.0             | Environment variable loading            |

## Scripts

| Command               | Description                     |
|-----------------------|---------------------------------|
| `npm run dev`         | Start dev server with nodemon   |
| `npm run build`       | Compile TypeScript to dist/     |
| `npm start`           | Run compiled server             |

## Environment Variables

| Variable                            | Default                    | Description                              |
|-------------------------------------|----------------------------|------------------------------------------|
| `PORT`                              | `3000`                     | HTTP server port                         |
| `PATIENT_SERVICE_URL`               | `http://127.0.0.1:3001`    | Patient Service base URL                 |
| `CLINIC_PROVIDER_SERVICE_URL`       | `http://localhost:3002`    | Clinic & Provider Service base URL       |
| `APPOINTMENTS_RECORDS_SERVICE_URL`  | `http://localhost:3003`    | Appointments Service base URL            |
| `AUTH_SERVICE_SERVICE_URL`          | `http://localhost:3004`    | Auth Service base URL                    |
| `UI_SERVICE_URL`                    | `http://localhost:3005`    | Next.js UI server base URL               |

## Downstream Services

| Service              | Port | Purpose                              |
|----------------------|------|--------------------------------------|
| Patient Service      | 3001 | Patient CRUD, payments               |
| Clinic & Provider    | 3002 | Doctors, procedures, inventory       |
| Appointments Service | 3003 | Appointments, clinical records       |
| Auth Service         | 3004 | Authentication, users, roles         |
| UI (Next.js)         | 3005 | Frontend rendering                   |
