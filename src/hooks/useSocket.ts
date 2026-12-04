import { useEffect, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

let shared: Socket | null = null;

export function useSocket() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!shared) {
      shared = io({
        autoConnect: true,
        transports: ['websocket', 'polling'],
        tryAllTransports: true
      });
    }
    const socket = shared;
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    setConnected(socket.connected);
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, []);

  return { socket: shared, connected };
}
