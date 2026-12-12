const labels: Record<string,string> = {
  PushEvent:'Pushed code', PullRequestEvent:'Pull request', IssuesEvent:'Issue activity',
  PublicEvent:'Made repository public', CreateEvent:'Created a Git reference or repository',
  PullRequestReviewEvent:'Reviewed a pull request', ReleaseEvent:'Published a release',
  IssueCommentEvent:'Posted a comment', ForkEvent:'Forked repository'
};
type Event = { type:string; repo:{name:string}; created_at:string };
export async function recent(profile:string) {
  const user = new URL(profile).pathname.slice(1);
  const response = await fetch(`https://api.github.com/users/${user}/events/public?per_page=50`, {signal:AbortSignal.timeout(6000)});
  if (!response.ok) return [];
  const events: Event[] = await response.json();
  const seen = new Set<string>();
  return events.flatMap(e => {
    const repo = e.repo.name;
    const date = e.created_at.slice(0,10);
    const id = `${date}/${repo}/${e.type}`;
    if (!labels[e.type] || seen.has(id) || !/^[\w.-]+\/[\w.-]+$/.test(repo)) return [];
    seen.add(id);
    return [{repo,date,label:labels[e.type]}];
  }).slice(0,5);
}
