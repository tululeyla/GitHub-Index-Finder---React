import { useState } from "react";
import type {GitHubUser} from "./types/github"; 

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<GitHubUser | null>(null);
  const [errorMessage,setErrorMessage] =useState<string | null>(null);

  const fetchUserData = async (trimmedQuery: string) => {
          try {
            const response = await fetch(
              `https://api.github.com/users/${trimmedQuery}`);
            if (!response.ok) {
              if(response.status === 404){
                console.log("No user with this name")
              }
              else if(response.status === 403){
                throw new Error("maximum rate limit")
              }
              throw new Error("User not found");
              
            }
            const userData = await response.json();
            setSelectedUser(userData);
            console.log(userData)
          } catch (error) {
            console.error(error);
            setErrorMessage(error instanceof Error?error.message:"Something went wrong");
          } finally {
            setIsLoading(false);
          }
        }

  return (
    <div>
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
    {errorMessage? <div>{errorMessage}</div> :
    (
    selectedUser && (
      <div>
        <h2>{selectedUser.login}</h2>
        <p>Bio: {selectedUser.bio || "No bio available."}</p>
        <p>{selectedUser.public_repos}</p>
         </div>
    ))}
    </div>
  );
}
