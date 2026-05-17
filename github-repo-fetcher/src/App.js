import React, { useState } from 'react';
import './App.css';

import { gql } from '@apollo/client';
import { useLazyQuery } from '@apollo/client/react';

const GET_USER_REPOS = gql`
  query GetUserRepos($userName: String!) {
    user(login: $userName) {
      avatarUrl
      name
      repositories(last: 10) {
        nodes {
          id
          name
          description
          createdAt
        }
      }
    }
  }
`;

function App() {
  const [userName, setUserName] = useState('');

  const [getUserRepos, { data, error, loading }] =
    useLazyQuery(GET_USER_REPOS);

  const handleSearch = () => {
    if (!userName.trim()) return;

    getUserRepos({
      variables: { userName }
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-8">

      {/* Header */}
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        GitHub Repo Fetcher
      </h1>

      {/* Search Section */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-10 w-full max-w-2xl">
        <input
          type="text"
          value={userName}
          placeholder="Enter GitHub username"
          onChange={(e) => setUserName(e.target.value)}
          className="
            w-full
            sm:flex-1
            px-5
            py-3
            rounded-xl
            border
            border-gray-300
            shadow-sm
            outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

        <button
          onClick={handleSearch}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-semibold
            px-6
            py-3
            rounded-xl
            shadow-md
            transition
          "
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-lg font-medium">Loading...</p>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-500 font-medium">
          {error.message}
        </p>
      )}

      {/* User Section */}
      {data?.user && (
        <div className="w-full flex flex-col items-center">

          {/* Avatar + Name */}
          <div className="flex flex-col items-center mb-10">
            <img
              src={data.user.avatarUrl}
              alt={data.user.name}
              className="
                w-32
                h-32
                rounded-full
                border-4
                border-white
                shadow-xl
                object-cover
              "
            />

            <h2 className="text-3xl font-bold mt-5 text-gray-800">
              {data.user.name}
            </h2>
          </div>

          {/* Repo Cards */}
          <div
            className="
              flex
              flex-wrap
              justify-center
              gap-6
              w-full
              max-w-7xl
            "
          >
            {data.user.repositories.nodes.map((repo) => (
              <div
                key={repo.id}
                className="
                  bg-white
                  rounded-2xl
                  shadow-md
                  hover:shadow-2xl
                  transition-all
                  duration-300
                  p-6
                  w-full
                  sm:w-[45%]
                  lg:w-[30%]
                  xl:w-[22%]
                  flex
                  flex-col
                  justify-between
                "
              >
                <div>
                  <h3 className="text-xl font-bold text-blue-600 mb-3 break-words">
                    {repo.name}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed min-h-[70px]">
                    {repo.description || 'No description available'}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-400">
                    Created:{' '}
                    {new Date(repo.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;