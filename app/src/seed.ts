import { HAND_EYE_DOCS, VISION_DOCS, type DocMeta } from './content'
import { createId, nowIso } from './storage'
import type { Note, Notebook, NotebookKind, NotesDatabase } from './types'

const rawByPath = import.meta.glob('../../docs/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

type NotebookSeed = {
  title: string
  description: string
  kind: NotebookKind
  docs: DocMeta[]
  tag: string
}

const NOTEBOOK_SEEDS: NotebookSeed[] = [
  {
    title: '工业视觉学习路线',
    description: '从零到现场：成像、传统算法、测量定位、深度学习边界和三条实战。',
    kind: 'learning',
    docs: VISION_DOCS,
    tag: '工业视觉',
  },
  {
    title: '机器人手眼标定',
    description: '初学手眼标定的系统笔记：构型、2D/3D 相机、ArUco 与实操 FAQ。',
    kind: 'learning',
    docs: HAND_EYE_DOCS,
    tag: '手眼标定',
  },
  {
    title: '项目问题本',
    description: '记录调试坑、报错、临时结论与复盘。',
    kind: 'problem',
    docs: [],
    tag: '问题',
  },
]

function docBody(file: string): string | null {
  const entry = Object.entries(rawByPath).find(([path]) => path.endsWith(`/${file}`))
  return entry?.[1] ?? null
}

export async function buildSeedDatabase(): Promise<NotesDatabase> {
  const notebooks: Notebook[] = []
  const notes: Note[] = []

  for (const group of NOTEBOOK_SEEDS) {
    const notebookId = createId('nb')
    const notebookStamp = nowIso()
    notebooks.push({
      id: notebookId,
      title: group.title,
      description: group.description,
      kind: group.kind,
      createdAt: notebookStamp,
      updatedAt: notebookStamp,
    })

    const base = Date.now()
    group.docs.forEach((doc, index) => {
      const content = docBody(doc.file)
      // Local-only docs may be absent in clones / GitHub builds.
      if (content === null) return
      const stamp = new Date(base - index * 1000).toISOString()
      notes.push({
        id: createId('note'),
        notebookId,
        title: doc.title,
        content,
        kind: 'learning',
        tags: [group.tag, doc.subtitle],
        createdAt: stamp,
        updatedAt: stamp,
      })
    })

  }

  return { version: 2, notebooks, notes }
}

export type SeedMergeResult = {
  db: NotesDatabase
  changed: boolean
  focusNotebookId: string | null
  focusNoteId: string | null
}

export async function mergeSeedInto(existing: NotesDatabase): Promise<SeedMergeResult> {
  const seed = await buildSeedDatabase()
  const notebooks = existing.notebooks.map((item) => ({
    ...item,
    kind: item.kind || (item.title.includes('问题') ? ('problem' as const) : ('learning' as const)),
  }))
  const notes = [...existing.notes]
  let changed = notebooks.some((item, index) => item.kind !== existing.notebooks[index]?.kind)

  for (const seedNotebook of seed.notebooks) {
    const seedNotes = seed.notes.filter((note) => note.notebookId === seedNotebook.id)
    let notebook = notebooks.find((item) => item.title === seedNotebook.title)
    if (!notebook) {
      notebooks.push(seedNotebook)
      notebook = seedNotebook
      changed = true
    } else if (notebook.kind !== seedNotebook.kind) {
      notebook.kind = seedNotebook.kind
      changed = true
    }

    for (const seedNote of seedNotes) {
      const exists = notes.some(
        (note) => note.notebookId === notebook.id && note.title === seedNote.title,
      )
      if (exists) continue
      notes.push({ ...seedNote, notebookId: notebook.id })
      changed = true
    }
  }

  if (!changed) {
    return { db: existing, changed: false, focusNotebookId: null, focusNoteId: null }
  }

  return {
    db: { version: 2, notebooks, notes },
    changed: true,
    focusNotebookId: null,
    focusNoteId: null,
  }
}

export function pickDefaultOpen(db: NotesDatabase): { notebookId: string | null; noteId: string | null } {
  const learning = [...db.notebooks]
    .filter((item) => item.kind === 'learning')
    .sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))

  const preferred =
    learning.find((item) => item.title.includes('学习路线')) ??
    learning[0] ??
    db.notebooks.find((item) => item.kind === 'learning') ??
    db.notebooks[0] ??
    null

  if (!preferred) return { notebookId: null, noteId: null }

  const notes = db.notes.filter((note) => note.notebookId === preferred.id)
  const overview =
    notes.find((note) => /路线总览|总览/.test(note.title)) ??
    [...notes].sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))[0] ??
    null

  return { notebookId: preferred.id, noteId: overview?.id ?? null }
}
