
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";

const ChatContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL;

export function ChatProvider({ children }) {
  const { user } = useAuth();

  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // ============================================
  // GET AUTHENTICATED USER TOKEN
  // ============================================

  const getAccessToken = useCallback(async () => {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      throw error;
    }

    if (!session?.access_token) {
      throw new Error("Your session has expired. Please log in again.");
    }

    return session.access_token;
  }, []);

  // ============================================
  // REUSABLE EXPRESS API REQUEST
  // ============================================

  const apiRequest = useCallback(
    async (endpoint, options = {}) => {
      if (!API_URL) {
        throw new Error("API URL is missing. Check your frontend .env file.");
      }

      const token = await getAccessToken();

      const response = await fetch(
        `${API_URL}/api/chat${endpoint}`,
        {
          ...options,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
          },
        }
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Unable to complete your request."
        );
      }

      return result || {};
    },
    [getAccessToken]
  );

  // ============================================
  // FETCH ALL CHAT SESSIONS
  // ============================================

  const fetchSessions = useCallback(async () => {
    if (!user) {
      setSessions([]);
      return [];
    }

    setLoading(true);
    setError("");

    try {
      const result = await apiRequest("/sessions");

      const data = result.sessions || [];

      setSessions(data);

      return data;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [user, apiRequest]);

  // ============================================
  // CREATE NEW CHAT
  // ============================================

  const createSession = useCallback(() => {
    if (!user) {
      throw new Error("Please log in to start a conversation.");
    }

    // The backend creates the database session
    // when the first message is sent.

    setCurrentSession(null);
    setMessages([]);
    setError("");

    return null;
  }, [user]);

  // ============================================
  // FETCH MESSAGES FROM A SESSION
  // ============================================

  const fetchMessages = useCallback(
    async (sessionId) => {
      if (!user || !sessionId) {
        setMessages([]);
        return [];
      }

      setLoading(true);
      setError("");

      try {
        const result = await apiRequest(
          `/sessions/${encodeURIComponent(sessionId)}/messages`
        );

        const data = result.messages || [];

        setMessages(data);

        return data;
      } catch (err) {
        setError(err.message);
        return [];
      } finally {
        setLoading(false);
      }
    },
    [user, apiRequest]
  );

  // ============================================
  // OPEN EXISTING CHAT
  // ============================================

  const openSession = useCallback(
    async (session) => {
      if (!user || !session?.id) {
        return;
      }

      setCurrentSession(session);
      setMessages([]);
      setError("");

      await fetchMessages(session.id);
    },
    [user, fetchMessages]
  );

  // ============================================
  // SEND MESSAGE TO EXPRESS / OPENAI
  // ============================================

  const sendMessage = useCallback(
    async (content) => {
      if (!user) {
        throw new Error("Please log in first.");
      }

      const cleanMessage = content.trim();

      if (!cleanMessage) {
        return null;
      }

      if (cleanMessage.length > 4000) {
        throw new Error("Your message cannot exceed 4000 characters.");
      }

      if (sending) {
        return null;
      }

      setSending(true);
      setError("");

      try {
        const result = await apiRequest("/message", {
          method: "POST",
          body: JSON.stringify({
            message: cleanMessage,
            sessionId: currentSession?.id || null,
          }),
        });

        if (!result.reply) {
          throw new Error("CellSense AI returned an empty response.");
        }

        // Backend returns the updated session.
        const session = result.session || null;

        if (session) {
          setCurrentSession(session);
        }

        // Backend already saves both messages.
        // Fetch them instead of inserting them again.
        if (session?.id) {
          await fetchMessages(session.id);
        }

        // Refresh chat history.
        const updatedSessions = await fetchSessions();

        // Keep the latest session information.
        if (session?.id) {
          const latestSession = updatedSessions.find(
            (item) => item.id === session.id
          );

          if (latestSession) {
            setCurrentSession(latestSession);
          }
        }

        return result.reply;
      } catch (err) {
        setError(err.message || "Unable to send your message.");
        throw err;
      } finally {
        setSending(false);
      }
    },
    [
      user,
      currentSession,
      sending,
      apiRequest,
      fetchMessages,
      fetchSessions,
    ]
  );

  // ============================================
  // CLEAR CURRENT CHAT
  // ============================================

  const clearCurrentChat = useCallback(() => {
    setCurrentSession(null);
    setMessages([]);
    setError("");
  }, []);

  // ============================================
  // DELETE CHAT SESSION
  // ============================================

  const deleteSession = useCallback(
    async (sessionId) => {
      if (!user || !sessionId) {
        return;
      }

      setError("");

      try {
        await apiRequest(
          `/sessions/${encodeURIComponent(sessionId)}`,
          {
            method: "DELETE",
          }
        );

        setSessions((prev) =>
          prev.filter((session) => session.id !== sessionId)
        );

        if (currentSession?.id === sessionId) {
          setCurrentSession(null);
          setMessages([]);
        }

        return true;
      } catch (err) {
        setError(err.message);
        throw err;
      }
    },
    [user, currentSession, apiRequest]
  );

  // ============================================
  // RESET CHAT DATA WHEN USER LOGS OUT
  // ============================================

  useEffect(() => {
    if (!user) {
      setSessions([]);
      setCurrentSession(null);
      setMessages([]);
      setError("");
      setLoading(false);
      setSending(false);
    }
  }, [user]);

  // ============================================
  // CONTEXT VALUES
  // ============================================

  const value = {
    sessions,
    currentSession,
    messages,

    loading,
    sending,
    error,

    fetchSessions,
    createSession,
    fetchMessages,
    openSession,
    sendMessage,
    clearCurrentChat,
    deleteSession,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

// ============================================
// CUSTOM CHAT HOOK
// ============================================

export function useChat() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error("useChat must be used inside ChatProvider.");
  }

  return context;
}
