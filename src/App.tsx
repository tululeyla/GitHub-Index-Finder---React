import {useState} from "react";
import SearchBar from "./components/SearchBar"; 
import type { GitHubUser, RequestStatus } from "./types/github";

export default function App(){
const [searchQuery,setSearchQuery] = useState<string>("");
const [selectedUser,setSelectedUser] = useState<GitHubUser | null>(null);
const [viewMode,setViewMode] = useState<"list" | "grid">
("list");
const [requestStatus,setRequestStatus] = useState<RequestStatus>("idle");
const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => 
  setSearchQuery(e.target.value);

const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  console.log("Searching...")
}
const fetchUser = async (username:string) => {
try{
const response = await fetch(`https://api.github.com/users/${username}`);
if(!response.ok){
  if(response.status === "404") {console.log("Error fetching")}
  else if(response.status === "403"){
    console.log("max Limit")
  }
  throw new Error("Error");
  
}
const data: GitHubUser = await response.json();
setSelectedUser(data);
setRequestStatus("success");
}
catch(error){
  setRequestStatus("error");
}
}
return (
  <SearchBar query={searchQuery} isLoading={requestStatus === "loading"} onSearch={fetchUser}/>
)
}