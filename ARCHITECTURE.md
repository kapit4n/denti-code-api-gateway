# Architecture

## Overview

**denti-code-api-gateway** is the central entry point / reverse proxy for the denti-code platform. It exposes a unified `/api/gateway/*` surface for the frontend and routes requests to the appropriate downstream microservice.

```
                              ┌─────────────────────────────┐
                              │     Next.js Frontend        │
                              │     (port 3005)             │
                              └─────────────┬───────────────┘
                                            │
                                            ▼
┌──────────────────────────────────────────────────────────────────┐
│                  denti-code-api-gateway (port 3000)               │
│                                                                   │
│  Express v5 · TypeScript · http-proxy-middleware                  │
│                                                                   │
│  Routes:                                                          │
│    /api/gateway/auth/*         ──► Auth Service      (3004)       │
│    /api/gateway/patients/*     ──► Patient Service   (3001)       │
│    /api/gateway/payments/*     ──► Patient Service   (3001)       │
│    /api/gateway/doctors/*      ──► Clinic Service    (3002)       │
│    /api/gateway/inventory/*    ──► Clinic Service    (3002)       │
│    /api/gateway/appointments/* ──► Appointments      (3003)       │
│    /api/gateway/actions/*      ──► Appointments      (3003)       │
│    /* (catch-all)              ──► UI Service        (3005)       │
└──────────────────────────────────────────────────────────────────┘
       │           │           │           │           │
       ▼           ▼           ▼           ▼           ▼
   ┌──────┐  ┌────────┐  ┌────────┐  ┌────────┐  ┌─────────┐
   │ Auth │  │Patient │  │ Clinic │  │Appoint.│  │   UI    │
   │ :3004│  │:3001   │  │:3002   │  │:3003   │  │:3005    │
   └──────┘  └────────┘  └────────┘  └────────┘  └─────────┘
```

## Request Flow

```
Client ──► GET /api/gateway/patients/123
              │
              ▼
         authMiddleware ──► POST /auth/introspect (Auth Service)
              │
              ├── active: true ──► x-user-id, x-user-email, x-user-roles headers added
              │                      │
              │                      ▼
              │               http-proxy-middleware
              │                      │
              │                      ▼
              │               Patient Service (port 3001)
              │               GET /api/patients/123 (with user headers)
              │
              └── invalid ──► 401 Unauthorized
```

## Project Structure

```
src/
  server.ts                 # Entry point — loads config, starts Express
  app.ts                    # Express app setup (CORS, Helmet, routes, error handlers)
  config/
    index.ts                # Environment variable loader
  middleware/
    authMiddleware.ts       # JWT introspection → downstream header injection
    requireAdminMiddleware.ts  # Admin role guard
    error-handler.ts        # 404 + global error handler
  routes/
    index.ts                # All proxy definitions (conditional per service)
    servicesStatus.ts       # TCP health probes for downstream services
    serviceEndpointsCatalog.ts  # API endpoint documentation catalog
```

## Downstream Service Proxies

Each proxy is conditionally mounted only if the service URL is configured:

| Gateway Path                    | Target Service   | Path Rewrite                     |
|---------------------------------|------------------|----------------------------------|
| `/api/gateway/auth/*`           | Auth (3004)      | `/auth/*`                        |
| `/api/gateway/patients/*`       | Patient (3001)   | `/api/patients/*`                |
| `/api/gateway/payments/*`       | Patient (3001)   | `/api/payments/*`                |
| `/api/gateway/doctors/*`        | Clinic (3002)    | `/api/v1/doctors/*`              |
| `/api/gateway/specializations/*`| Clinic (3002)    | `/api/v1/specializations/*`      |
| `/api/gateway/procedures/*`     | Clinic (3002)    | `/api/v1/procedures/*`           |
| `/api/gateway/inventory/*`      | Clinic (3002)    | `/api/v1/inventory/*`            |
| `/api/gateway/appointments/*`   | Appointments (3003) | `/api/v1/appointments/*`     |
| `/api/gateway/actions/*`        | Appointments (3003) | `/api/v1/actions/*`          |

## API Routes

| Method | Path                            | Auth     | Description                        |
|--------|----------------------------------|----------|------------------------------------|
| GET    | `/api/gateway/health`           | None     | Gateway health check               |
| GET    | `/api/gateway/services/status`  | ADMIN    | TCP probes of all services         |
| POST   | `/api/gateway/auth/register`    | None     | Proxy to Auth Service              |
| POST   | `/api/gateway/auth/login`       | None     | Proxy to Auth Service              |
| POST   | `/api/gateway/auth/introspect`  | None     | Proxy to Auth Service              |
| *      | `/api/gateway/patients/*`       | JWT      | Proxy to Patient Service           |
| *      | `/api/gateway/doctors/*`        | JWT      | Proxy to Clinic Service            |
| *      | `/api/gateway/appointments/*`   | JWT      | Proxy to Appointments Service      |
| /*     | (catch-all)                     | None     | Proxy to Next.js UI                |
