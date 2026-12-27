import { getCollection, type CollectionEntry } from 'astro:content';
import BrainCircuit from '@lucide/astro/icons/brain-circuit';
import Box from '@lucide/astro/icons/box';
import Workflow from '@lucide/astro/icons/workflow';

export const topics = [
  { id: 'ai', icon: BrainCircuit, color: 'blue' },
  { id: 'unity', icon: Box, color: 'violet' },
  { id: 'architecture', icon: Workflow, color: 'mint' },
];

export const href = (id: string) =>
  import.meta.env.BASE_URL + (id && id !== 'index' ? id + '/' : '');

export async function library() {
  const pages = await getCollection('docs', ({ data }) => !data.draft);
  const byId = new Map(pages.map((page) => [page.id, page]));

  const grouped = new Map<string, CollectionEntry<'docs'>[]>();
  const visible = pages.filter((p) => !p.data.sidebar.hidden)
    .sort((a, b) => (a.data.sidebar.order ?? 100) - (b.data.sidebar.order ?? 100)
      || a.id.localeCompare(b.id, 'en'));

  // 将每篇笔记挂在最近的可见目录下，避免在所有祖先目录里重复列出。
  for (const entry of visible) {
    const parts = entry.id.split('/');
    while (parts.length > 1) {
      parts.pop();
      const parent = parts.join('/');
      const directory = byId.get(parent);
      if (!directory || directory.data.sidebar.hidden) continue;
      if (!grouped.has(parent)) grouped.set(parent, []);
      grouped.get(parent)!.push(entry);
      break;
    }
  }

  const children = (id: string) => grouped.get(id) ?? [];
  const sections = topics.map((topic) => {
    const page = byId.get(topic.id);
    if (!page) throw new Error('缺少分类首页 ' + topic.id);
    return { ...topic, title: page.data.title, description: page.data.description };
  });
  return { pages, sections, children };
}
