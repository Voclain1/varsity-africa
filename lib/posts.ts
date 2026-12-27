import fs from 'fs'; import path from 'path'; import matter from 'gray-matter'; import {unified} from 'unified'; import remarkParse from 'remark-parse'; import remarkGfm from 'remark-gfm'; import remarkRehype from 'remark-rehype'; import rehypeStringify from 'rehype-stringify';
const dir=path.join(process.cwd(),'content/posts');
export type Post={slug:string;title:string;category:string;description:string;date:string;updated:string;author:string;tags:string[];featuredImage:string;featuredAlt:string;content:string};
export function getPosts():Post[]{return fs.readdirSync(dir).filter(f=>f.endsWith('.md')).map(f=>{const raw=fs.readFileSync(path.join(dir,f),'utf8');const {data,content}=matter(raw);return {featuredImage:`/images/featured/pillar-${data.category}.svg`,featuredAlt:`${data.title} — Varsity Africa featured image`,...data,content} as Post}).sort((a,b)=>b.date.localeCompare(a.date))}
export function getPost(slug:string){return getPosts().find(p=>p.slug===slug)}
export async function render(md:string){const r=await unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify).process(md);return String(r)}
