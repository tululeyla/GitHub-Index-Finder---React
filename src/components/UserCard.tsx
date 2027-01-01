import type { GitHubUser } from "../types/github";

interface UserCardProps {
  user: GitHubUser;
}
export default function UserCard({ user }: UserCardProps) {
  return (
    <div>
      <h2>{user.login}</h2>
      <p>Bio: {user.bio || "No bio available."}</p>
      <p>
        {user.public_repos} public repo{user.public_repos !== 1 && "s"}
      </p>
    </div>
  );
}
