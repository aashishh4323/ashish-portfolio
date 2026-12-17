from pydantic import BaseModel


class ProjectOut(BaseModel):
    slug: str
    title: str
    category: str
    description: str
    highlights: list[str]
    tech_stack: list[str]
    github_url: str
    featured: bool


class GitHubRepoOut(BaseModel):
    name: str
    description: str | None = None
    language: str | None = None
    stargazers_count: int = 0
    forks_count: int = 0
    html_url: str
    pushed_at: str
    topics: list[str] = []


class GitHubReposResponse(BaseModel):
    source: str
    repos: list[GitHubRepoOut]
