import { useEffect, useRef, useCallback } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const useWebSocket = (
  onDrones: (drones: any[]) => void,
  onNotification: (n: any) => void
) => {
  const clientRef = useRef<Client | null>(null);

  const connect = useCallback(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe('/topic/drones', msg => {
          try { onDrones(JSON.parse(msg.body)); } catch {}
        });
        client.subscribe('/topic/notifications', msg => {
          try { onNotification(JSON.parse(msg.body)); } catch {}
        });
      },
    });
    client.activate();
    clientRef.current = client;
  }, [onDrones, onNotification]);

  useEffect(() => {
    connect();
    return () => { clientRef.current?.deactivate(); };
  }, [connect]);
};
