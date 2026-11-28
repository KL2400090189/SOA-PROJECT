import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// ============================================================================
// Mock API — lets the frontend run standalone without the Java backend services
// running. All `/api/v1/*` calls are intercepted here and returned with sample
// data. Remove the `mockApiPlugin()` from `plugins` to route everything to the
// real backend at http://localhost:8080.
// ============================================================================

const MOCK_JOBS = {
  content: [
    {
      jobId: 'job-1',
      companyName: 'Nova Labs',
      role: 'Senior Product Designer',
      location: 'Bengaluru · Hybrid',
      status: 'OPEN',
      ownerOrgId: 'org-1',
    },
    {
      jobId: 'job-2',
      companyName: 'TechCorp',
      role: 'Frontend Engineer',
      location: 'Remote',
      status: 'OPEN',
      ownerOrgId: 'org-2',
    },
    {
      jobId: 'job-3',
      companyName: 'StartupXYZ',
      role: 'Product Manager',
      location: 'Mumbai · On-site',
      status: 'OPEN',
      ownerOrgId: 'org-3',
    },
    {
      jobId: 'job-4',
      companyName: 'DataSystems',
      role: 'Backend Developer',
      location: 'Pune · Remote',
      status: 'DRAFT',
      ownerOrgId: 'org-1',
    },
    {
      jobId: 'job-5',
      companyName: 'CloudWorks',
      role: 'DevOps Engineer',
      location: 'Remote',
      status: 'OPEN',
      ownerOrgId: 'org-2',
    },
  ],
  page: { size: 10, number: 0, totalElements: 5, totalPages: 1 },
};

const MOCK_ME = {
  sub: 'user-1',
  email: 'candidate@example.com',
  roles: ['CANDIDATE'],
  orgId: null,
};

const MOCK_TOKEN = {
  tokenType: 'Bearer',
  accessToken: 'mock-access-token',
  accessTokenExpiresAt: String(Date.now() + 86400000),
};

function sendJson(res: { setHeader: (name: string, value: string) => void; statusCode: number; end: (chunk?: string) => void }, status: number, body: unknown) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-Correlation-Id', 'mock-corr-id');
  res.statusCode = status;
  res.end(JSON.stringify(body));
}

const mockApiPlugin = () => ({
  name: 'mock-api',
  configureServer(server: import('vite').ViteDevServer) {
    server.middlewares.use((req: import('http').IncomingMessage, res: import('http').ServerResponse, next: (err?: unknown) => void) => {
      const url = req.url || '';

      // ---- Jobs ----
      if (req.method === 'GET' && url.startsWith('/api/v1/jobs')) {
        const jobIdMatch = url.match(/\/api\/v1\/jobs\/([^/]+)/);
        if (jobIdMatch) {
          const job = MOCK_JOBS.content.find(j => j.jobId === jobIdMatch[1]);
          if (job) {
            sendJson(res, 200, job);
          } else {
            sendJson(res, 404, { type: 'about:blank', title: 'Not found', status: 404, detail: 'Job not found', instance: url, correlationId: 'mock' });
          }
          return;
        }
        sendJson(res, 200, MOCK_JOBS);
        return;
      }

      // ---- Auth ----
      if (req.method === 'GET' && url === '/api/v1/auth/me') {
        sendJson(res, 200, MOCK_ME);
        return;
      }
      if (req.method === 'POST' && url === '/api/v1/auth/login') {
        sendJson(res, 200, MOCK_TOKEN);
        return;
      }
      if (req.method === 'POST' && url === '/api/v1/auth/refresh') {
        sendJson(res, 200, MOCK_TOKEN);
        return;
      }
      if (req.method === 'POST' && url === '/api/v1/auth/register') {
        sendJson(res, 200, { userId: 'user-mock-1' });
        return;
      }

      // ---- Applications ----
      if (req.method === 'GET' && url.startsWith('/api/v1/applications')) {
        sendJson(res, 200, { content: [], page: { size: 20, number: 0, totalElements: 0, totalPages: 0 } });
        return;
      }
      if (req.method === 'POST' && url === '/api/v1/applications') {
        sendJson(res, 201, { applicationId: 'app-mock-1', jobId: 'job-1', candidateId: 'cand-1', resumeLink: '', status: 'APPLIED' });
        return;
      }
      if (req.method === 'GET' && url.match(/\/api\/v1\/applications\/[^/]+$/)) {
        sendJson(res, 200, { applicationId: 'app-mock-1', jobId: 'job-1', candidateId: 'cand-1', resumeLink: '', status: 'APPLIED' });
        return;
      }
      if (req.method === 'POST' && url.match(/\/api\/v1\/applications\/[^/]+\/withdraw/)) {
        sendJson(res, 200, { applicationId: 'app-mock-1', jobId: 'job-1', candidateId: 'cand-1', resumeLink: '', status: 'WITHDRAWN' });
        return;
      }

      // ---- Documents ----
      if (req.method === 'GET' && url.startsWith('/api/v1/documents')) {
        sendJson(res, 200, {
          content: [],
          pageable: { pageNumber: 0, pageSize: 20, sort: { sorted: false, unsorted: true, empty: true } },
          totalElements: 0,
          totalPages: 0,
          last: true,
          size: 20,
          number: 0,
          sort: { sorted: false, unsorted: true, empty: true },
          numberOfElements: 0,
          first: true,
          empty: true,
        });
        return;
      }

      // ---- Notifications ----
      if (req.method === 'GET' && url.startsWith('/api/v1/notifications')) {
        sendJson(res, 200, {
          _embedded: {},
          _links: {},
          page: { size: 20, totalElements: 0, totalPages: 0, number: 0 },
        });
        return;
      }

      // ---- Recruitments ----
      if (req.method === 'GET' && url.startsWith('/api/v1/recruitments')) {
        sendJson(res, 200, { content: [], page: { size: 20, number: 0, totalElements: 0, totalPages: 0 } });
        return;
      }

      // ---- User directory ----
      if (req.method === 'POST' && url === '/api/v1/users/candidates/emails') {
        sendJson(res, 200, []);
        return;
      }

      next();
    });
  },
});

export default defineConfig({
  plugins: [react(), mockApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/oauth2': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/actuator': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/v3': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
