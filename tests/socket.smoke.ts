import { io, type Socket } from 'socket.io-client';

const URL = 'http://localhost:3001';

function wait<T>(socket: Socket, event: string, timeout = 5000): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timeout ${event}`)), timeout);
    socket.once(event, (payload: T) => {
      clearTimeout(timer);
      resolve(payload);
    });
  });
}

async function main() {
  const a = io(URL);
  const b = io(URL);
  await Promise.all([wait(a, 'connect'), wait(b, 'connect')]);

  const created = wait<{ room: { code: string }; playerId: string }>(a, 'room:created');
  a.emit('room:create', { name: 'A', avatar: 'guerrero' });
  const { room } = await created;

  const joined = wait<{ room: { code: string } }>(b, 'room:joined');
  b.emit('room:join', { code: room.code, name: 'B', avatar: 'maga' });
  await joined;

  const started = wait<{ questions: unknown[] }>(a, 'room:started');
  a.emit('room:start');
  const startedPayload = await started;
  if (!startedPayload.questions.length) throw new Error('sin preguntas');

  const answered = wait<{ correctOption: string }>(a, 'room:answered');
  a.emit('room:answer', { option: 'cualquiera' });
  await answered;

  const next = wait(a, 'room:next');
  a.emit('room:next');
  await next;

  console.log('socket smoke OK');
  a.close();
  b.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});