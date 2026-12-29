/**
 * Mock chat socket.
 *
 * Imitates a real time chat connection so the chat screens can be used without
 * a live server. No network connection is opened; replies are generated in the
 * browser after a short delay.
 */

/** Module level state describing the single active mock connection. */
let onMessageCallback = null;
let onErrorCallback = null;
let mockConnected = false;
let pendingResolve = null;

/** Builds a placeholder assistant reply that echoes the user's message. */
const generateMockReply = (message) => ({
  role: 'assistant',
  content: `You said: "${message}". This is a mock reply.`,
  created_at: new Date().toISOString(),
});

/**
 * Opens a mock connection and registers the message and error callbacks.
 * Any previous connection is closed first, so only one is active at a time.
 * The session id and token are accepted to match a real socket signature.
 */
export const connectChatSocket = (sessionId, token, onMessage, onError) => {
  disconnectChatSocket();
  mockConnected = true;
  onMessageCallback = onMessage;
  onErrorCallback = onError;
};

/** Sends a message and delivers the simulated reply to the registered listeners. */
export const sendChatMessage = (message) => {
  if (!mockConnected) {
    console.warn('[Mock] Socket not connected');
    return;
  }

  setTimeout(() => {
    const reply = generateMockReply(message);
    if (onMessageCallback) onMessageCallback(reply);
    if (pendingResolve) {
      pendingResolve(reply);
      pendingResolve = null;
    }
  }, 800);
};

/** Stores a promise resolver that is called when the next reply arrives. */
export const setPendingResolve = (resolve) => {
  pendingResolve = resolve;
};

/** Closes the mock connection and releases all callbacks. */
export const disconnectChatSocket = () => {
  mockConnected = false;
  onMessageCallback = null;
  onErrorCallback = null;
  pendingResolve = null;
};
