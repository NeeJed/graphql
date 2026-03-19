import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_MESSAGE } from "../queries/queries";

const AddMessage: React.FC = () => {
  const [text, setText] = useState("");
  const [addMessage, { loading, error }] = useMutation(ADD_MESSAGE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMessage({ variables: { text } });
      setText(""); // Очистить поле после отправки
    } catch (err) {
      console.error("Mutation error:", err);
    }
  };

  return (
    <div>
      <h2>Add a Message</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter message"
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
      {error && <p>Error: {error.message}</p>}
    </div>
  );
};

export default AddMessage;
