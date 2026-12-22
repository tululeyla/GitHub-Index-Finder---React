export default function SearchBar({query, isLoading, onSearch}:SearchBarProps){

    
 interface SearchBarProps {
  query:string;
  isLoading:boolean;
  onSearch:(name:string)=>void;
}
    return (
        <form
        onSubmit = {
                (e:React.FormEvent<HTMLFormElement>)=>{
                e.preventDefault();
                
            }
        }
        >
            <input type="text" placeholder="Search users..."
            value = {query}
            onChange = {
                (e:React.InputEvent<HTMLFormElement>) => {

                }
            }
            />
            <button type="submit"
            
            disabled = {isLoading}
            >Search</button>
        </form>
    )
}