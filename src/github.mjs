/** Reads one year of public contributions and the languages of public repositories. Nothing private. */
import { digest } from './data.mjs';
export async function gather(user, token, endpoint = process.env.GITHUB_GRAPHQL_URL || 'https://api.github.com/graphql') {
  const query = 'query($u:String!){user(login:$u){login contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}} repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{name isPrivate pushedAt createdAt languages(first:6,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}';
  const res = await fetch(endpoint, { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'git-kintsugi' }, body: JSON.stringify({ query, variables: { u: user } }) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}. Is the token valid?`);
  const { data, errors } = await res.json(); if (!data?.user) throw new Error(errors?.[0]?.message ?? `there is no GitHub user called "${user}"`);
  const u = data.user;
  return digest({ user: u.login, now: new Date().toISOString(), days: u.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))), repos: u.repositories.nodes.filter((r) => !r.isPrivate).map((r) => ({ name: r.name, stars: 0, pushed: r.pushedAt, created: r.createdAt, lang: r.languages.edges[0]?.node.name ?? null, langs: r.languages.edges.map((e) => [e.node.name, e.size]) })) });
}
