/**
 * Curated API surface for admin “service endpoints” docs.
 * `path` is relative to the service base URL (or full path for the gateway itself).
 * `gatewayPath` is how the Next.js app calls the resource via this gateway (when proxied).
 */

export type ServiceApiEndpoint = {
  method: string;
  path: string;
  gatewayPath?: string;
  summary?: string;
};

const GW = '/api/gateway';

export function endpointsForService(serviceId: string): ServiceApiEndpoint[] {
  switch (serviceId) {
    case 'gateway':
      return [
        { method: 'GET', path: `${GW}/health`, summary: 'Gateway health JSON' },
        {
          method: 'GET',
          path: `${GW}/services/status`,
          summary: 'Admin: reachability of configured backends (JWT + ADMIN)',
        },
        {
          method: '*',
          path: `${GW}/auth/*`,
          summary: 'Reverse proxy → Auth service (/auth/… on upstream)',
        },
        {
          method: '*',
          path: `${GW}/patients/*`,
          summary: 'Reverse proxy → Patients API (/api/patients/… on upstream)',
        },
        {
          method: '*',
          path: `${GW}/payments/*`,
          summary: 'Reverse proxy → Patients API (/api/payments/… on upstream)',
        },
        {
          method: '*',
          path: `${GW}/doctors/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/doctors/…)',
        },
        {
          method: '*',
          path: `${GW}/specializations/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/specializations/…)',
        },
        {
          method: '*',
          path: `${GW}/procedures/categories/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/procedures/categories/…)',
        },
        {
          method: '*',
          path: `${GW}/procedures/types/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/procedures/types/…)',
        },
        {
          method: '*',
          path: `${GW}/treatment-facilities/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/treatment-facilities/…)',
        },
        {
          method: '*',
          path: `${GW}/consultories/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/consultories/… operatory locations)',
        },
        {
          method: '*',
          path: `${GW}/inventory/*`,
          summary: 'Reverse proxy → Clinic API (/api/v1/inventory/… material stock per consultory)',
        },
        {
          method: '*',
          path: `${GW}/appointments/*`,
          summary: 'Reverse proxy → Appointments API (/api/v1/appointments/…)',
        },
        {
          method: '*',
          path: `${GW}/actions/*`,
          summary: 'Reverse proxy → Appointments API (/api/v1/actions/… performed-action CRUD)',
        },
      ];

    case 'auth':
      return [
        { method: 'POST', path: '/auth/register', gatewayPath: `${GW}/auth/register`, summary: 'Create account' },
        { method: 'POST', path: '/auth/login', gatewayPath: `${GW}/auth/login`, summary: 'JWT access + refresh' },
        { method: 'GET', path: '/auth/locale', gatewayPath: `${GW}/auth/locale`, summary: 'Public default + supported locales' },
        {
          method: 'PATCH',
          path: '/auth/locale/default',
          gatewayPath: `${GW}/auth/locale/default`,
          summary: 'Set org default locale (ADMIN, JWT)',
        },
        {
          method: 'PATCH',
          path: '/auth/me',
          gatewayPath: `${GW}/auth/me`,
          summary: 'Update current user (e.g. preferredLocale)',
        },
        { method: 'GET', path: '/auth/profile', gatewayPath: `${GW}/auth/profile`, summary: 'Current user from JWT' },
        { method: 'POST', path: '/auth/refresh', gatewayPath: `${GW}/auth/refresh`, summary: 'New access token (JWT)' },
        { method: 'POST', path: '/auth/introspect', gatewayPath: `${GW}/auth/introspect`, summary: 'Validate token in body' },
        {
          method: 'GET',
          path: '/users',
          summary: 'List users (ADMIN). Call auth service base URL; gateway only mounts /api/gateway/auth/*',
        },
        {
          method: 'GET',
          path: '/users/:id',
          summary: 'User by id (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'PATCH',
          path: '/users/:id',
          summary: 'Update user (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'DELETE',
          path: '/users/:id',
          summary: 'Delete user (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'POST',
          path: '/users/:id/roles',
          summary: 'Assign role (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'DELETE',
          path: '/users/:id/roles/:roleId',
          summary: 'Remove role (ADMIN). Direct to auth service base URL',
        },
        { method: 'POST', path: '/roles', summary: 'Create role (ADMIN). Direct to auth service base URL' },
        { method: 'GET', path: '/roles', summary: 'List roles (ADMIN). Direct to auth service base URL' },
        { method: 'GET', path: '/roles/:id', summary: 'Role by id (ADMIN). Direct to auth service base URL' },
        { method: 'PATCH', path: '/roles/:id', summary: 'Update role (ADMIN). Direct to auth service base URL' },
        { method: 'DELETE', path: '/roles/:id', summary: 'Delete role (ADMIN). Direct to auth service base URL' },
        {
          method: 'POST',
          path: '/roles/:roleId/permissions',
          summary: 'Assign permission to role (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'DELETE',
          path: '/roles/:roleId/permissions/:permissionId',
          summary: 'Remove permission from role (ADMIN). Direct to auth service base URL',
        },
        { method: 'POST', path: '/permissions', summary: 'Create permission (ADMIN). Direct to auth service base URL' },
        { method: 'GET', path: '/permissions', summary: 'List permissions (ADMIN). Direct to auth service base URL' },
        {
          method: 'GET',
          path: '/permissions/:id',
          summary: 'Permission by id (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'PATCH',
          path: '/permissions/:id',
          summary: 'Update permission (ADMIN). Direct to auth service base URL',
        },
        {
          method: 'DELETE',
          path: '/permissions/:id',
          summary: 'Delete permission (ADMIN). Direct to auth service base URL',
        },
      ];

    case 'patients':
      return [
        { method: 'POST', path: '/api/patients', gatewayPath: `${GW}/patients`, summary: 'Create patient (ADMIN, DOCTOR)' },
        {
          method: 'GET',
          path: '/api/patients',
          gatewayPath: `${GW}/patients`,
          summary: 'List patients (ADMIN, DOCTOR)',
        },
        { method: 'GET', path: '/api/patients/me', gatewayPath: `${GW}/patients/me`, summary: 'Current user’s patient profile' },
        {
          method: 'GET',
          path: '/api/patients/:id',
          gatewayPath: `${GW}/patients/:id`,
          summary: 'Patient by id (ADMIN, DOCTOR)',
        },
        { method: 'PUT', path: '/api/patients/:id', gatewayPath: `${GW}/patients/:id`, summary: 'Update patient (ADMIN, DOCTOR)' },
        {
          method: 'DELETE',
          path: '/api/patients/:id',
          gatewayPath: `${GW}/patients/:id`,
          summary: 'Delete patient (ADMIN)',
        },
      ];

    case 'clinic_provider':
      return [
        { method: 'GET', path: '/api/v1', summary: 'Service root hello (direct to clinic base URL only; not exposed on gateway)' },
        { method: 'POST', path: '/api/v1/doctors', gatewayPath: `${GW}/doctors`, summary: 'Create doctor' },
        { method: 'GET', path: '/api/v1/doctors', gatewayPath: `${GW}/doctors`, summary: 'List doctors' },
        { method: 'GET', path: '/api/v1/doctors/:id', gatewayPath: `${GW}/doctors/:id`, summary: 'Doctor by id' },
        { method: 'PATCH', path: '/api/v1/doctors/:id', gatewayPath: `${GW}/doctors/:id`, summary: 'Update doctor' },
        {
          method: 'PATCH',
          path: '/api/v1/doctors/me/avatar',
          gatewayPath: `${GW}/doctors/me/avatar`,
          summary: 'Update authenticated doctor avatar (x-user-email)',
        },
        { method: 'DELETE', path: '/api/v1/doctors/:id', gatewayPath: `${GW}/doctors/:id`, summary: 'Delete doctor' },
        { method: 'POST', path: '/api/v1/specializations', gatewayPath: `${GW}/specializations`, summary: 'Create specialization' },
        {
          method: 'GET',
          path: '/api/v1/specializations',
          gatewayPath: `${GW}/specializations`,
          summary: 'List specializations',
        },
        {
          method: 'GET',
          path: '/api/v1/specializations/:id',
          gatewayPath: `${GW}/specializations/:id`,
          summary: 'Specialization by id',
        },
        {
          method: 'PATCH',
          path: '/api/v1/specializations/:id',
          gatewayPath: `${GW}/specializations/:id`,
          summary: 'Update specialization',
        },
        {
          method: 'DELETE',
          path: '/api/v1/specializations/:id',
          gatewayPath: `${GW}/specializations/:id`,
          summary: 'Delete specialization',
        },
        {
          method: 'POST',
          path: '/api/v1/procedures/categories',
          gatewayPath: `${GW}/procedures/categories`,
          summary: 'Create procedure category',
        },
        {
          method: 'GET',
          path: '/api/v1/procedures/categories',
          gatewayPath: `${GW}/procedures/categories`,
          summary: 'List procedure categories',
        },
        {
          method: 'GET',
          path: '/api/v1/procedures/categories/:id',
          gatewayPath: `${GW}/procedures/categories/:id`,
          summary: 'Procedure category by id',
        },
        {
          method: 'PATCH',
          path: '/api/v1/procedures/categories/:id',
          gatewayPath: `${GW}/procedures/categories/:id`,
          summary: 'Update procedure category',
        },
        {
          method: 'DELETE',
          path: '/api/v1/procedures/categories/:id',
          gatewayPath: `${GW}/procedures/categories/:id`,
          summary: 'Delete procedure category',
        },
        {
          method: 'POST',
          path: '/api/v1/procedures/types',
          gatewayPath: `${GW}/procedures/types`,
          summary: 'Create procedure type',
        },
        {
          method: 'GET',
          path: '/api/v1/procedures/types',
          gatewayPath: `${GW}/procedures/types`,
          summary: 'List procedure types (?categoryId optional)',
        },
        {
          method: 'GET',
          path: '/api/v1/procedures/types/:id',
          gatewayPath: `${GW}/procedures/types/:id`,
          summary: 'Procedure type by id',
        },
        {
          method: 'PATCH',
          path: '/api/v1/procedures/types/:id',
          gatewayPath: `${GW}/procedures/types/:id`,
          summary: 'Update procedure type',
        },
        {
          method: 'DELETE',
          path: '/api/v1/procedures/types/:id',
          gatewayPath: `${GW}/procedures/types/:id`,
          summary: 'Delete procedure type',
        },
        {
          method: 'GET',
          path: '/api/v1/treatment-facilities',
          gatewayPath: `${GW}/treatment-facilities`,
          summary: 'Active treatment-facility catalog',
        },
        {
          method: 'GET',
          path: '/api/v1/consultories',
          gatewayPath: `${GW}/consultories`,
          summary: 'List consultories (includeInactive query)',
        },
        {
          method: 'GET',
          path: '/api/v1/consultories/:id',
          gatewayPath: `${GW}/consultories/:id`,
          summary: 'Consultory by id',
        },
        {
          method: 'POST',
          path: '/api/v1/consultories',
          gatewayPath: `${GW}/consultories`,
          summary: 'Create consultory',
        },
        {
          method: 'PATCH',
          path: '/api/v1/consultories/:id',
          gatewayPath: `${GW}/consultories/:id`,
          summary: 'Update consultory',
        },
        {
          method: 'GET',
          path: '/api/v1/inventory/lines',
          gatewayPath: `${GW}/inventory/lines`,
          summary: 'List inventory lines (?consultoryId optional)',
        },
        {
          method: 'GET',
          path: '/api/v1/inventory/movements',
          gatewayPath: `${GW}/inventory/movements`,
          summary: 'Recent stock movements (?consultoryId, ?take)',
        },
        {
          method: 'POST',
          path: '/api/v1/inventory/lines',
          gatewayPath: `${GW}/inventory/lines`,
          summary: 'Register material at consultory (optional initial quantity)',
        },
        {
          method: 'POST',
          path: '/api/v1/inventory/adjust',
          gatewayPath: `${GW}/inventory/adjust`,
          summary: 'Receive (RECEIVE), remove/waste (REMOVE), or consume (CONSUME)',
        },
        {
          method: 'POST',
          path: '/api/v1/inventory/apply-code-deltas',
          gatewayPath: `${GW}/inventory/apply-code-deltas`,
          summary: 'Batch net stock by facilityCode (appointments visit sync; server-to-server also allowed)',
        },
        {
          method: 'DELETE',
          path: '/api/v1/inventory/lines/:lineId',
          gatewayPath: `${GW}/inventory/lines/:lineId`,
          summary: 'Delete line when quantity is zero',
        },
      ];

    case 'appointments':
      return [
        {
          method: 'POST',
          path: '/api/v1/appointments',
          gatewayPath: `${GW}/appointments`,
          summary: 'Create appointment',
        },
        {
          method: 'GET',
          path: '/api/v1/appointments',
          gatewayPath: `${GW}/appointments`,
          summary: 'List appointments (role-filtered)',
        },
        {
          method: 'GET',
          path: '/api/v1/appointments/me',
          gatewayPath: `${GW}/appointments/me`,
          summary: 'Current user’s appointments',
        },
        {
          method: 'GET',
          path: '/api/v1/appointments/:appointmentId',
          gatewayPath: `${GW}/appointments/:appointmentId`,
          summary: 'Appointment by id',
        },
        {
          method: 'PATCH',
          path: '/api/v1/appointments/:appointmentId',
          gatewayPath: `${GW}/appointments/:appointmentId`,
          summary: 'Update appointment',
        },
        {
          method: 'DELETE',
          path: '/api/v1/appointments/:appointmentId',
          gatewayPath: `${GW}/appointments/:appointmentId`,
          summary: 'Delete appointment',
        },
        {
          method: 'POST',
          path: '/api/v1/appointments/:appointmentId/actions',
          gatewayPath: `${GW}/appointments/:appointmentId/actions`,
          summary: 'Create performed action on visit',
        },
        {
          method: 'GET',
          path: '/api/v1/appointments/:appointmentId/actions',
          gatewayPath: `${GW}/appointments/:appointmentId/actions`,
          summary: 'List performed actions for appointment',
        },
        {
          method: 'GET',
          path: '/api/v1/actions/:actionId',
          gatewayPath: `${GW}/actions/:actionId`,
          summary: 'Performed action by id',
        },
        {
          method: 'PATCH',
          path: '/api/v1/actions/:actionId',
          gatewayPath: `${GW}/actions/:actionId`,
          summary: 'Update performed action',
        },
        {
          method: 'DELETE',
          path: '/api/v1/actions/:actionId',
          gatewayPath: `${GW}/actions/:actionId`,
          summary: 'Delete performed action',
        },
      ];

    case 'ui':
      return [
        { method: 'GET', path: '/', summary: 'Marketing / landing' },
        { method: 'GET', path: '/login', summary: 'Sign in' },
        { method: 'GET', path: '/patient', summary: 'Patient home' },
        { method: 'GET', path: '/patient/dashboard', summary: 'Patient dashboard' },
        { method: 'GET', path: '/patient/appointments', summary: 'Patient appointments' },
        { method: 'GET', path: '/patient/profile', summary: 'Patient profile' },
        { method: 'GET', path: '/patient/settings', summary: 'Patient settings' },
        { method: 'GET', path: '/doctor', summary: 'Doctor home' },
        { method: 'GET', path: '/doctor/dashboard', summary: 'Doctor dashboard' },
        { method: 'GET', path: '/doctor/calendar', summary: 'Week / day calendar' },
        { method: 'GET', path: '/doctor/appointments', summary: 'Doctor visits list' },
        { method: 'GET', path: '/doctor/appointments/[id]', summary: 'Visit detail & performed actions' },
        { method: 'GET', path: '/doctor/patients', summary: 'Patients list' },
        { method: 'GET', path: '/doctor/patients/[id]', summary: 'Patient chart' },
        { method: 'GET', path: '/doctor/profile', summary: 'Doctor profile' },
        { method: 'GET', path: '/doctor/settings', summary: 'Doctor settings' },
        { method: 'GET', path: '/admin/dashboard', summary: 'Admin dashboard' },
        { method: 'GET', path: '/admin/patients', summary: 'Admin patients' },
        { method: 'GET', path: '/admin/patients/[id]', summary: 'Admin patient edit' },
        { method: 'GET', path: '/admin/doctors', summary: 'Admin doctors directory' },
        { method: 'GET', path: '/admin/appointments', summary: 'Admin appointments' },
        { method: 'GET', path: '/admin/services', summary: 'Service status (this page)' },
        { method: 'GET', path: '/admin/inventory', summary: 'Material inventory by consultory (ADMIN)' },
        { method: 'GET', path: '/admin/settings', summary: 'Org settings' },
        { method: 'GET', path: '/admin/profile', summary: 'Admin account' },
      ];

    default:
      return [];
  }
}
