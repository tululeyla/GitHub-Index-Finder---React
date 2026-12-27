import { useState } from "react";
import type {GitHubUser} from "./types/github"; 
import SearchBar from "./components/SearchBar";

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
                throw new Error("User not found");
              }
              else if(response.status === 403){
                throw new Error("maximum rate limit")
              }
              
              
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
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedQuery = searchQuery.trim();
        if (!trimmedQuery) return;
        setIsLoading(true);
        setErrorMessage(null);
          setSelectedUser(null);
        fetchUserData(trimmedQuery);
}
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
setSearchQuery(e.target.value)
      
  return (
    <div>
      <SearchBar  searchQuery = {searchQuery} isLoading = {isLoading}   handleSubmit = {handleSubmit} handleChange = {handleChange}
/>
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