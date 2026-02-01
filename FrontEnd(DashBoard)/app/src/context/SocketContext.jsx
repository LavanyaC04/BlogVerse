import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const { user } = useAuth();
  const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000';
  // Remove /api if present to get base URL for socket
  const SOCKET_URL = API_URL.replace('/api', '');

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    return () => newSocket.close();
  }, [SOCKET_URL]);

  useEffect(() => {
    if (socket && user) {
      socket.emit('join_user_room', user.id || user._id);
    }
  }, [socket, user]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
