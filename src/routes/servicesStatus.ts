import { Response } from 'express';
import * as net from 'net';
import { config } from '../config';
import { endpointsForService, type ServiceApiEndpoint } from './serviceEndpointsCatalog';

export type { ServiceApiEndpoint };

export type ServiceProbeResult = {
  id: string;
  displayName: string;
  baseUrl: string | null;
  status: 'up' | 'down' | 'not_configured';
  detail?: string;
  endpoints: ServiceApiEndpoint[];
};

const PROBE_MS = 2500;

function probeTcp(urlStr: string | undefined): Promise<{ ok: boolean; detail?: string }> {
  if (!urlStr || !urlStr.trim()) {
    return Promise.resolve({ ok: false, detail: 'not_configured' });
  }
  let parsed: URL;
  try {
    parsed = new URL(urlStr);
  } catch {
    return Promise.resolve({ ok: false, detail: 'invalid_url' });
  }
  const port = parsed.port
    ? parseInt(parsed.port, 10)
    : parsed.protocol === 'https:'
      ? 443
      : 80;

  return new Promise((resolve) => {
    const socket = net.connect({ port, host: parsed.hostname }, () => {
      socket.destroy();
      resolve({ ok: true });
    });
    socket.setTimeout(PROBE_MS);
    socket.on('timeout', () => {
      socket.destroy();
      resolve({ ok: false, detail: 'timeout' });
    });
    socket.on('error', (err: NodeJS.ErrnoException) => {
      resolve({ ok: false, detail: err.code ?? err.message });
    });
  });
}

export async function servicesStatusHandler(_req: unknown, res: Response): Promise<void> {
  const definitions: { id: string; displayName: string; url: string | undefined }[] = [
    { id: 'gateway', displayName: 'API Gateway', url: `http://127.0.0.1:${config.port}` },
    { id: 'auth', displayName: 'Auth service', url: config.services.auth },
    { id: 'patients', displayName: 'Patients API', url: config.services.patients },
    {
      id: 'clinic_provider',
      displayName: 'Clinic & provider API (doctors, procedures, facilities)',
      url: config.services.clinic,
    },
    { id: 'appointments', displayName: 'Appointments API', url: config.services.appointments },
    { id: 'ui', displayName: 'UI (Next.js)', url: config.services.ui },
  ];

  const results: ServiceProbeResult[] = [];

  for (const def of definitions) {
    if (def.id === 'gateway') {
      results.push({
        id: def.id,
        displayName: def.displayName,
        baseUrl: def.url ?? null,
        status: 'up',
        detail: 'this_process',
        endpoints: endpointsForService(def.id),
      });
      continue;
    }

    if (!def.url) {
      results.push({
        id: def.id,
        displayName: def.displayName,
        baseUrl: null,
        status: 'not_configured',
        detail: 'not_configured',
        endpoints: endpointsForService(def.id),
      });
      continue;
    }

    const probe = await probeTcp(def.url);
    results.push({
      id: def.id,
      displayName: def.displayName,
      baseUrl: def.url,
      status: probe.ok ? 'up' : 'down',
      detail: probe.detail,
      endpoints: endpointsForService(def.id),
    });
  }

  res.status(200).json({
    checkedAt: new Date().toISOString(),
    services: results,
  });
}
