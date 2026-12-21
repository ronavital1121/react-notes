import request from 'supertest';
import app from '../expressApp';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

jest.setTimeout(30000);

describe('Note permissions', () => {
  const owner = { name: 'Owner', email: 'perm_owner@example.com', username: 'perm_owner', password: 'ownerpass' };
  const other = { name: 'Other', email: 'perm_other@example.com', username: 'perm_other', password: 'otherpass' };
  const usernames = [owner.username, other.username];
  const edit = { title: 'Changed', content: 'Changed content' };

  let ownerToken: string;
  let otherToken: string;
  let noteId: string;

  const cleanUp = async () => {
    await mongoose.connection.collection('notes').deleteMany({ 'author.email': { $in: [owner.email, other.email] } });
    await mongoose.connection.collection('users').deleteMany({ username: { $in: usernames } });
  };

  const register = async (user: typeof owner) => {
    await request(app).post('/users').send(user);
    const res = await request(app).post('/login').send({ username: user.username, password: user.password });
    return res.body.token as string;
  };

  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI!, { dbName: 'notesDB', serverSelectionTimeoutMS: 5000 });
    await cleanUp();
    ownerToken = await register(owner);
    otherToken = await register(other);
  });

  afterAll(async () => {
    await cleanUp();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    const res = await request(app).post('/notes').set(auth(ownerToken)).send({ title: 'Mine', content: 'Original' });
    noteId = res.body._id;
  });

  // The new note is the latest one, so it is also at index 0
  const paths = [
    ['by id', () => `/notes/${noteId}`],
    ['by index', () => '/notes/by-index/0'],
  ] as const;

  describe.each(paths)('%s', (_name, url) => {
    it('rejects changes without a token', async () => {
      expect((await request(app).put(url()).send(edit)).statusCode).toBe(401);
      expect((await request(app).delete(url())).statusCode).toBe(401);
    });

    it('rejects changes by another user and keeps the note', async () => {
      expect((await request(app).put(url()).set(auth(otherToken)).send(edit)).statusCode).toBe(403);
      expect((await request(app).delete(url()).set(auth(otherToken))).statusCode).toBe(403);

      const res = await request(app).get(`/notes/${noteId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.content).toBe('Original');
    });

    it('lets the author update and delete', async () => {
      const updated = await request(app).put(url()).set(auth(ownerToken)).send(edit);
      expect(updated.statusCode).toBe(200);
      expect(updated.body.content).toBe(edit.content);

      expect((await request(app).delete(url()).set(auth(ownerToken))).statusCode).toBe(204);
      expect((await request(app).get(`/notes/${noteId}`)).statusCode).toBe(404);
    });
  });

  it('never exposes email addresses', async () => {
    const responses = [
      await request(app).get('/notes'),
      await request(app).get(`/notes/${noteId}`),
      await request(app).get('/notes/by-index/0'),
      await request(app).post('/notes').set(auth(ownerToken)).send(edit),
      await request(app).put(`/notes/${noteId}`).set(auth(ownerToken)).send(edit),
    ];
    for (const res of responses) {
      expect(res.statusCode).toBeLessThan(300);
      expect(res.text).toContain(owner.name);
      expect(res.text).not.toContain('@');
    }
  });

  it('accepts requests from the live site and not from others', async () => {
    const site = 'https://react-notes-ashen.vercel.app';
    const allowed = await request(app).get('/notes').set('Origin', site);
    expect(allowed.headers['access-control-allow-origin']).toBe(site);

    const blocked = await request(app).get('/notes').set('Origin', 'https://example.com');
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('returns 404 for a note that does not exist', async () => {
    const missing = new mongoose.Types.ObjectId().toString();
    expect((await request(app).delete(`/notes/${missing}`).set(auth(ownerToken))).statusCode).toBe(404);
  });
});
