import type { ChangeEvent, FormEvent } from "react";
interface SearchBarProps {
  searchQuery:string;
  isLoading:boolean;
  handleSubmit:(e: FormEvent<HTMLFormElement>) =>void;
  handleChange:(e: ChangeEvent<HTMLInputElement>) =>void;
}

export default function SearchBar(
    {searchQuery, isLoading, handleSubmit, handleChange}:SearchBarProps
){
    
    return (
        <form
      onSubmit={handleSubmit}
      >
      <input
        value={searchQuery}
        onChange={handleChange}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Searching..." : "Search"}
      </button>
    </form>
    )
}