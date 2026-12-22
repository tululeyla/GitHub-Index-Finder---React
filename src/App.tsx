import {useState} from "react";
import SearchBar from "./components/SearchBar"; 
import type { GitHubUser, RequestStatus } from "./types/github.ts";





export default function App(){
const [searchQuery,setSearchQuery] = useState<string>("");
const [selectedUser,setSelectedUser] = useState<GitHubUser | null>(null);
const [viewMode,setViewMode] = useState<"list" | "grid">
("list");

const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => 
  setSearchQuery(e.target.value);

const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  console.log("Searching...")
}
const fetchUser = async (username:string) => {
try{
const response = await fetch(`https://api.github.com/users/${query}`);
if(!response.ok){
  throw new Error("Error");
}
const data = await response.json()
}
catch(error){
  if(error === "404") {console.error("Error fetching")}
  else if(error === "403"){
    console.error("max Limit")
  }
}
}
}