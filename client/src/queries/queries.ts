import { gql } from "@apollo/client";

export const GET_COUNTRIES = gql`
  query getCountries {
    countries {
      code
      name
      capital
    }
  }
`;

export const ADD_MESSAGE = gql`
  mutation AddMessage($text: String!) {
    addMessage(text: $text)
  }
`;

export const MESSAGE_ADDED = gql`
  subscription MessageAdded {
    messageAdded
  }
`;
