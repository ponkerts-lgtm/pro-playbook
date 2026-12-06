export const TEST_STEP = {
  label: '1',
  title: 'Entry',
  desc: 'Pass to wing',
  cues: ['Hit the wing on time'],
  ballHolder: 1 as const,
  offense: {
    1: { x: 280, y: 310 },
    2: { x: 430, y: 210 },
    3: { x: 130, y: 210 },
    4: { x: 195, y: 120 },
    5: { x: 365, y: 120 },
  },
  defense: {
    1: { x: 280, y: 265 },
    2: { x: 390, y: 195 },
    3: { x: 170, y: 195 },
    4: { x: 220, y: 115 },
    5: { x: 340, y: 115 },
  },
  diagrams: [
    {
      type: 'pass' as const,
      from: { x: 280, y: 310 },
      to: { x: 430, y: 210 },
    },
  ],
};

export class CookieJarClient {
  public lastSetCookieHeader = '';
  private cookieHeader = '';

  constructor(private readonly baseUrl: string) {}

  async request<T = Record<string, unknown>>(
    method: string,
    path: string,
    body?: unknown,
    extraHeaders: Record<string, string> = {}
  ): Promise<{ status: number; data: T }> {
    const headers: Record<string, string> = { ...extraHeaders };
    if (body !== undefined) {
      headers['content-type'] = 'application/json';
    }
    if (this.cookieHeader) {
      headers.cookie = this.cookieHeader;
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const setCookie = res.headers.get('set-cookie');
    const firstPart = setCookie?.split(';')[0] ?? '';
    if (setCookie) {
      this.lastSetCookieHeader = setCookie;
    }
    if (firstPart.includes('pcp_session=')) {
      this.cookieHeader = firstPart.endsWith('=') ? '' : firstPart;
    }

    const data = (await res.json().catch(() => ({}))) as T;
    return { status: res.status, data };
  }
}
