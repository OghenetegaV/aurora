/**
 * Storage for community content (blog comments and shared stories).
 *
 * This is a small JSON-file store so the feature works out of the box when
 * self-hosting (`next start` on a server with a persistent disk). On
 * serverless hosts (e.g. Vercel) the filesystem is read-only/ephemeral, so
 * swap these four functions for a real database — nothing else needs to change.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type Comment = {
  id: string;
  postSlug: string;
  name: string;
  body: string;
  createdAt: string;
};

export const storyTopics = [
  "My pregnancy",
  "Birth story",
  "Life with a newborn",
  "As a health worker",
] as const;
export type StoryTopic = (typeof storyTopics)[number];

export type Story = {
  id: string;
  name: string;
  location?: string;
  topic: StoryTopic;
  title: string;
  body: string;
  createdAt: string;
};

type Data = { comments: Comment[]; stories: Story[] };

const FILE = path.join(process.cwd(), "data", "community.json");

async function read(): Promise<Data> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<Data>;
    return { comments: parsed.comments ?? [], stories: parsed.stories ?? [] };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return { comments: [], stories: [] };
    throw err;
  }
}

async function write(data: Data) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

// Serialise writes so concurrent submissions don't overwrite each other.
let queue: Promise<unknown> = Promise.resolve();
function mutate<T>(fn: (data: Data) => T): Promise<T> {
  const run = queue.then(async () => {
    const data = await read();
    const result = fn(data);
    await write(data);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

export async function getComments(postSlug: string) {
  const { comments } = await read();
  return comments
    .filter((c) => c.postSlug === postSlug)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function getCommentCounts() {
  const { comments } = await read();
  const counts: Record<string, number> = {};
  for (const c of comments) counts[c.postSlug] = (counts[c.postSlug] ?? 0) + 1;
  return counts;
}

export function addComment(input: Omit<Comment, "id" | "createdAt">) {
  return mutate((data) => {
    const comment: Comment = { ...input, id: randomUUID(), createdAt: new Date().toISOString() };
    data.comments.push(comment);
    return comment;
  });
}

export async function getStories() {
  const { stories } = await read();
  return [...stories].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addStory(input: Omit<Story, "id" | "createdAt">) {
  return mutate((data) => {
    const story: Story = { ...input, id: randomUUID(), createdAt: new Date().toISOString() };
    data.stories.push(story);
    return story;
  });
}
