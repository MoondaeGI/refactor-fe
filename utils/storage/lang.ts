import { local } from './session';

const LANG_KEY = 'lang';

export const getLang = (): string => local.get<string>(LANG_KEY) ?? 'ko';
export const setLang = (lang: string): void => local.set(LANG_KEY, lang);
