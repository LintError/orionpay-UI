import { describe, expect, it } from 'vitest';
import config from '../../next.config.js';

describe('browser response security headers', () => {
  it('covers all application routes with a constrained CSP', async () => {
    const routes = await config.headers();
    expect(routes).toHaveLength(1);
    expect(routes[0].source).toBe('/:path*');
    const headers = Object.fromEntries(
      routes[0].headers.map(({ key, value }: { key: string; value: string }) => [key, value]),
    );

    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    expect(headers['X-Frame-Options']).toBe('DENY');
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['Content-Security-Policy']).toContain("frame-ancestors 'none'");
    expect(headers['Content-Security-Policy']).toContain("object-src 'none'");
    expect(headers['Content-Security-Policy']).toContain('https://horizon-testnet.stellar.org');
    expect(headers['Content-Security-Policy']).toContain('https://friendbot.stellar.org');
    expect(headers['Content-Security-Policy']).not.toMatch(/default-src \\*/);
  });
});
