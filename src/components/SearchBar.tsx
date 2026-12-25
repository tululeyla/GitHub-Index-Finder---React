import type { GitHubUser } from "../types/github";
interface SearchBarProps {
  searchQuery:string;
  isLoading:boolean;
  selectedUser:GitHubUser | null;
  errorMessage:string | null;
  setIsLoading:boolean;
  setErrorMessage:string | null;
  setSelectedUser: GitHubUser | null;
  setSearchQuery: string;
  fetchUserData: (params:string) =>{}[];
}

export default function SearchBar(
    {searchQuery, isLoading, selectedUser, errorMessage,setIsLoading, setErrorMessage, setSelectedUser, setSearchQuery, fetchUserData }:SearchBarProps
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