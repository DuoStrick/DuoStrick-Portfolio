/** Server-only: the privacy policy of every Android game and app, content/privacy/<id>.md. Google Play, the games and the apps link to these addresses: never rename one. */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked, Renderer } from "marked";
import { getAppById } from "../data/apps";
import { appLook } from "./catalog";

export interface Policy { id: string; name: string; storeTitle: string; packageName: string; group: "games" | "apps"; updated: string; /** false: its game is not public yet, so nothing here links to it */ listed: boolean; look: string; icon?: string; content: string }
const DIR = path.join(process.cwd(), "content/privacy");

export const getPolicies = (): Policy[] => fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => {
  const id = f.slice(0, -3), { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8")), app = getAppById(id);
  return { id, name: data.name, storeTitle: data.storeTitle, packageName: data.packageName, group: data.group, updated: data.updated, listed: data.listed !== false, look: data.look ?? (app ? appLook(app) : "#2c3f8f"), icon: app?.iconUrl, content };
});
export const getPolicy = (id: string, group: Policy["group"]) => getPolicies().find((p) => p.id === id && p.group === group) ?? null;
export const extraText = (name: string) => fs.readFileSync(path.join(process.cwd(), "content/privacy-extra", `${name}.md`), "utf8");

/** Wide tables scroll inside their own box. The comments keep Cloudflare from hiding our address from visitors (and Google's reviewers) without JavaScript. */
export function policyHtml(md: string) {
  const renderer = new Renderer(), html = marked.parse(md, { renderer, async: false }) as string;
  return `<!--email_off-->${html.replace(/<table>/g, '<div class="table-box" tabindex="0" role="group" aria-label="Table, scroll sideways"><table>').replace(/<\/table>/g, "</table></div>").replace(/<a href="https/g, '<a rel="noopener" href="https')}<!--/email_off-->`;
}
