import { useQuery } from "@apollo/client/react";
import React from "react";
import { GET_COUNTRIES } from "../queries/queries";

interface Country {
  code: string;
  name: string;
  capital: string;
}

const Countries: React.FC = () => {
  const { loading, error, data } = useQuery<{ countries: Country[] }>(
    GET_COUNTRIES
  );

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Countries</h1>
      <ul>
        {data?.countries.map((country) => (
          <li key={country.code}>
            {country.name} - Capital: {country.capital}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Countries;
