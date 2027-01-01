import { useState } from "react";
import type { GitHubUser, Repository } from "./types/github";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import RepoList from "./components/RepoList";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<GitHubUser | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [isReposLoading, setIsReposLoading] = useState(false);
  const [reposError, setReposError] = useState<string | null>(null);

  const fetchUserRepos = async (trimmedQuery: string) => {
    setIsReposLoading(true);
    setRepos([]);
    setReposError(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${trimmedQuery}/repos`,
      );
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("No user found");
        }
        if (response.status === 403) {
          throw new Error("Max limit reached");
        } else {
          throw new Error(`${response.status}`);
        }
      }

      const data = await response.json();
      setRepos(data);
    } catch (error) {
      setReposError(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsReposLoading(false);
    }
  };
  const fetchUserData = async (trimmedQuery: string) => {
    try {
      const response = await fetch(
        `https://api.github.com/users/${trimmedQuery}`,
      );
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("User not found");
        } else if (response.status === 403) {
          throw new Error("maximum rate limit");
        } else {
          throw new Error(`${response.status}`);
        }
      }
      const userData = await response.json();
      setSelectedUser(userData);
      await fetchUserRepos(trimmedQuery);
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsLoading(false);
    }
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) return;
    setIsLoading(true);
    setErrorMessage(null);
    setSelectedUser(null);
    setRepos([]);
    setReposError(null);
    fetchUserData(trimmedQuery);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchQuery(e.target.value);
  return (
    <div>
      <SearchBar
        searchQuery={searchQuery}
        isLoading={isLoading}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
      />
      {errorMessage ? (
        <div>{errorMessage}</div>
      ) : (
        selectedUser && <UserCard user={selectedUser} />
      )}
      {selectedUser && (
        <RepoList
          repos={repos}
          isReposLoading={isReposLoading}
          reposError={reposError}
        />
      )}
    </div>
  );
}
