import type { Server } from 'socket.io';

export function emitToRoom(io: Server, code: string, event: string, payload: unknown): void {
  io.to(code).emit(event, payload);
}