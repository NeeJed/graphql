import { useSubscription } from "@apollo/client/react";
import { MESSAGE_ADDED } from "../queries/queries";
import React from "react";

const MessageList: React.FC = () => {
  const { data, loading, error } = useSubscription(MESSAGE_ADDED);

  // Для демонстрации: храним сообщения в локальном состоянии (в реальности используйте query для начальных данных)
  const [messages, setMessages] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (data?.messageAdded) {
      setMessages((prev) => [...prev, data.messageAdded]);
    }
  }, [data]);

  if (loading) return <p>Subscribing...</p>;
  if (error) return <p>Subscription error: {error.message}</p>;

  return (
    <div>
      <h2>Messages</h2>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

export default MessageList;
