import type { Repository } from "../types/github";
interface RepoListProps {
  repos: Repository[];
  isReposLoading: boolean;
  reposError: string | null;
}
export default function RepoList({
  repos,
  isReposLoading,
  reposError,
}: RepoListProps) {
  if (isReposLoading) return <p>Loading repositories...</p>;
  if (reposError) return <p>Error fetching repositories: {reposError}</p>;
  if (repos.length === 0) return <p>NO public repositories</p>;
  return (
    <div>
      {repos.map((repo) => (
        <div key={repo.id}>
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
            {repo.name}
          </a>
          <p>{repo.description || "No description available."}</p>
          <p>Language: {repo.language || "N/A"}</p>
          <p>Stars: {repo.stargazers_count}</p>
        </div>
      ))}
    </div>
  );
}
