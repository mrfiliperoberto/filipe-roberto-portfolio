import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n/config';

type ProjectEntry = CollectionEntry<'projects'>;

/**
 * A project in one language: its data with the words in that language, and the entry whose
 * body is the case study (pass it to render()).
 */
export interface Project {
  /** The slug, the same in every language. */
  id: string;
  data: ProjectEntry['data'];
  entry: ProjectEntry | CollectionEntry<'projectsEn'>;
}

/** Every published project (drafts left out), in grid order, in the given language. */
export async function getProjects(locale: Locale = defaultLocale): Promise<Project[]> {
  const projects = (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  if (locale === 'pt') return projects.map((entry) => ({ id: entry.id, data: entry.data, entry }));

  // English: the words come from the project's file in en/; everything else from the Portuguese.
  const translations = new Map(
    (await getCollection('projectsEn')).map((entry) => [entry.id, entry]),
  );
  return projects.map((project) => {
    const translation = translations.get(project.id);
    if (!translation) {
      throw new Error(
        `Project "${project.id}" is published but has no English version: add src/content/projects/en/${project.id}.mdx (or .md).`,
      );
    }
    return {
      id: project.id,
      data: { ...project.data, ...translation.data },
      entry: translation,
    };
  });
}
