import { ids, langPath, t, type Lang, type SectionKey } from '../i18n/translations';
import { archIndexPath } from './architecture';
import { projectsIndexPath } from './projects';
import { writingIndexPath } from './writing';

export interface NavLink {
  label: string;
  href: string;
  /** the link leads to a page of its own, not to a home section */
  page: boolean;
  /** home sections that light this link up while they are in view */
  sections: SectionKey[];
}

/** Main navigation: the pages people come for first, then the person behind them. */
export function mainNav(lang: Lang, home: boolean): NavLink[] {
  const i = t(lang);
  const id = ids(lang);
  const prefix = home ? '' : langPath(lang, '/');
  return [
    { label: i.sections.projects.title, href: projectsIndexPath(lang), page: true, sections: ['projects'] },
    { label: lang === 'es' ? 'Arquitectura' : 'Architecture', href: archIndexPath(lang), page: true, sections: [] },
    { label: lang === 'es' ? 'Escritos' : 'Writing', href: writingIndexPath(lang), page: true, sections: [] },
    { label: i.sections.research.title, href: `${prefix}#${id.research}`, page: false, sections: ['research'] },
    { label: i.header.aboutMe, href: `${prefix}#${id.about}`, page: false, sections: ['about', 'experience', 'teaching', 'education', 'skills', 'awards'] },
    { label: i.sections.contact.title, href: `${prefix}#${id.contact}`, page: false, sections: ['contact'] },
  ];
}
