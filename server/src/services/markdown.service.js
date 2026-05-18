import { marked } from 'marked';

marked.setOptions({ breaks: true });

export const markdownToHtml = (markdown) => marked.parse(markdown);