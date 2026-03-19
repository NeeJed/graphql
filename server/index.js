const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const {
  ApolloServerPluginDrainHttpServer,
} = require("@apollo/server/plugin/drainHttpServer");
const { makeExecutableSchema } = require("@graphql-tools/schema");
const { execute, subscribe } = require("graphql");
const { SubscriptionServer } = require("subscriptions-transport-ws");
const { PubSub } = require("graphql-subscriptions");
const express = require("express");
const cors = require("cors");
const http = require("http");
const gql = require("graphql-tag");

const pubsub = new PubSub();

// Определение схемы GraphQL
const typeDefs = gql`
  type Query {
    messages: [String!] # Запрос для получения сообщений
  }
  type Mutation {
    addMessage(text: String!): String! # Мутация для добавления сообщения
  }
  type Subscription {
    messageAdded: String! # Подписка на новые сообщения
  }
`;

// Резолверы
const resolvers = {
  Query: {
    messages: () => ["Hello", "World"],
  },
  Mutation: {
    addMessage: (_, { text }) => {
      pubsub.publish("MESSAGE_ADDED", { messageAdded: text });
      return text;
    },
  },
  Subscription: {
    messageAdded: {
      subscribe: () => pubsub.asyncIterator(["MESSAGE_ADDED"]),
    },
  },
};

const schema = makeExecutableSchema({ typeDefs, resolvers });

const app = express();
const httpServer = http.createServer(app);

const server = new ApolloServer({
  schema,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            subscriptionServer.close();
          },
        };
      },
    },
  ],
});

const subscriptionServer = SubscriptionServer.create(
  {
    schema,
    execute,
    subscribe,
  },
  {
    server: httpServer,
    path: "/graphql",
  }
);

async function startServer() {
  await server.start();

  app.use(
    "/graphql",
    cors({
      origin: ["http://localhost:5173", "https://studio.apollographql.com"],
    }),
    express.json(),
    expressMiddleware(server)
  );

  const PORT = 4000;
  httpServer.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
    console.log(`📡 Subscriptions ready at ws://localhost:${PORT}/graphql`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
