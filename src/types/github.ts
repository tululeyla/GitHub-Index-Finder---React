export interface GitHubUser{
  id:number;
  login:string;
  avatar_url:string;
  bio:string | null;
  public_repos:number;
}
export type RequestStatus = "idle"  | "loading" | "error" | "success";