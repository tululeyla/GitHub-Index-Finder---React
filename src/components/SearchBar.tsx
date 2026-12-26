import type { GitHubUser } from "../types/github";
interface SearchBarProps {
  searchQuery:string;
  isLoading:boolean;
  setIsLoading: (loading:boolean) =>void;
  setErrorMessage:(error:string | null) =>void;
  setSelectedUser: (user: GitHubUser | null) =>void;
  setSearchQuery: (query:string) =>void;
  fetchUserData: (params:string) =>void;
}

export default function SearchBar(
    {searchQuery, isLoading, setIsLoading, setErrorMessage, setSelectedUser, setSearchQuery, fetchUserData }:SearchBarProps
){
    
    return (
        <form
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedQuery = searchQuery.trim();
        if (!trimmedQuery) return;
        setIsLoading(true);
        setErrorMessage(null);
          setSelectedUser(null);
        fetchUserData(trimmedQuery);

      }}
    >
      <input
        value={searchQuery}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearchQuery(e.target.value)
        }
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
    )
}