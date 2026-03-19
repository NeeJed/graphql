import "./App.css";
import AddMessage from "./components/AddMessage";
import Countries from "./components/Countries";
import MessageList from "./components/MessageList";

function App() {
  return (
    <>
      <h1>GraphQL Apollo Client Test</h1>
      <Countries />
      <AddMessage />
      <MessageList />
    </>
  );
}

export default App;
