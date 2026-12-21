import fs from 'fs';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { logger } from '../middlewares/logger';
import { tokenExtractor, userExtractor } from '../middlewares/tokenExtractor';

describe('logging of secrets', () => {
  afterEach(() => jest.restoreAllMocks());

  const logged = (body: unknown): string => {
    const spy = jest.spyOn(fs, 'appendFile').mockImplementation((() => undefined) as any);
    const next = jest.fn();
    logger({ method: 'POST', originalUrl: '/login', body } as Request, {} as Response, next);
    expect(next).toHaveBeenCalled();
    return spy.mock.calls[0][1] as string;
  };

  test('passwords are redacted, other fields are kept', () => {
    const body = { username: 'dana', password: 'top-secret' };
    const entry = logged(body);
    expect(entry).not.toContain('top-secret');
    expect(entry).toContain('[REDACTED]');
    expect(entry).toContain('dana');
    expect(body.password).toBe('top-secret'); // the request itself is unchanged
  });

  test('nested passwords are redacted', () => {
    expect(logged({ user: { newPassword: 'top-secret' } })).not.toContain('top-secret');
  });

  test('tokens are not printed to the console', () => {
    process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
    const output: unknown[] = [];
    for (const m of ['log', 'info', 'error'] as const) {
      jest.spyOn(console, m).mockImplementation((...args) => { output.push(...args); });
    }
    const token = jwt.sign(
      { id: '1', username: 'dana', name: 'Dana', email: 'd@example.com' },
      process.env.JWT_SECRET,
    );
    const req = { get: () => `Bearer ${token}` } as unknown as Request;
    tokenExtractor(req, {} as Response, jest.fn());
    userExtractor(req, {} as Response, jest.fn());
    expect(req.user?.username).toBe('dana');
    expect(output.map(String).join(' ')).not.toContain(token);
  });
});
