# denti-code-api-gateway

Central API Gateway for the denti-code platform. Routes frontend requests to the appropriate microservice, enforces authentication, and injects user context headers.

## System Diagram

```
                          ┌──────────────┐
                          │   Frontend   │
                          │  (port 3005) │
                          └──────┬───────┘
                                 │
                                 ▼
                    ┌────────────────────┐
                    │   API Gateway      │
                    │   (port 3000)      │
                    │                    │
                    │  authMiddleware ───┼──► Auth Service (3004)
                    │                    │
                    │  http-proxy-middleware
                    └────┬───────┬───────┘
                         │       │
              ┌──────────┘  ┌────┴──────────┐
              ▼             ▼               ▼
      ┌────────────┐ ┌────────────┐ ┌──────────────┐
      │ Patient    │ │ Clinic &   │ │ Appointments  │
      │ Service    │ │ Provider   │ │ Service       │
      │ (3001)     │ │ (3002)     │ │ (3003)        │
      └────────────┘ └────────────┘ └──────────────┘
```

## Key Features

- **Single Entry Point** — all API and UI traffic on port 3000
- **Token Introspection** — validates JWTs via Auth Service for every proxied request
- **User Context Injection** — forwards `x-user-id`, `x-user-email`, `x-user-roles` to downstream services
- **Path Rewriting** — translates `/api/gateway/<resource>` to each service's internal path
- **Health Monitoring** — TCP-based service status endpoint (admin only)
- **Conditional Proxy Mounting** — only registers routes for configured services

## Getting Started

```bash
npm install
npm run dev
```

Gateway starts on `http://0.0.0.0:3000`.

## Docs

- [Architecture](./ARCHITECTURE.md)
- [Tech Stack](./TECH_STACK.md)
