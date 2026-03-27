// src/app.ts
import express, { Application, Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import apiRoutes from './routes';
import { config } from './config';
import { errorHandler, notFoundError } from './middleware/error-handler'
import { createProxyMiddleware, Options } from 'http-proxy-middleware';

interface ProxyOptions extends Options {
  onError?: (err: Error, req: Request, res: Response) => void;
}

const app: Application = express();

const corsOptions = {
  // The origin is the URL of your frontend application
  origin: 'http://localhost:3000', // 👈 Your Next.js app's URL
  // The HTTP methods you want to allow
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  // The headers you want to allow in requests
  allowedHeaders: ['Content-Type', 'Authorization'],
  // Allow cookies to be sent (if you use them for sessions)
  credentials: true,
};

app.use(cors(corsOptions));

// Security Middleware
// The gateway also proxies the Next.js UI. Next injects inline scripts and uses eval
// in development (React Refresh), so Helmet's default CSP blocks the app from running.
app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

// Mount Proxy Routes under /api/gateway
app.use('/api/gateway', apiRoutes);

// Body Parsers (Gateway might not need to parse bodies itself if just proxying,
// but useful if you add middleware that needs it before proxying)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger (Global for gateway's own requests, specific proxies have their own)
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Health Check endpoint for the gateway itself
app.get('/api/gateway/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', message: 'Gateway is healthy' });
});

// --- UI (Next.js) proxy ---
// Serve denti-code-u2 on the same port as the API gateway:
// - Keep /api/gateway/* as gateway APIs
// - Proxy everything else to the Next.js server
if (config.services.ui) {
  const uiProxy = createProxyMiddleware({
    target: config.services.ui,
    changeOrigin: true,
    ws: true, // support Next.js dev HMR websockets
    onError: (err: Error, req: Request, res: Response) => {
      // If the UI server is down, return a simple JSON error.
      // `res` comes from express; safe to end response.
      if (!res.headersSent) {
        res.status(502).json({ message: 'UI service unavailable', details: err.message });
      }
    },
  } as ProxyOptions);

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/gateway')) return next();
    return uiProxy(req, res, next);
  });
}


// Not Found Handler for gateway paths
app.use(notFoundError);

app.use((req, res, next) => {
  console.log(`[APP PRE-ROUTER] OriginalURL: ${req.originalUrl}, URL: ${req.url}, BaseURL: ${req.baseUrl}, Path: ${req.path}`);
  next();
});

// Global Error Handler for the gateway itself
app.use(errorHandler);

export default app;