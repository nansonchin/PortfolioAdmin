import { AdminProject } from "@/types/project";

export function compareByRecent(a:AdminProject,b:AdminProject):number{
    const time =(p:AdminProject)=> p.publishedAt? Date.parse(p.publishedAt):Number.MAX_SAFE_INTEGER;

    return time(b)-time(a) || a.sortOrder - b.sortOrder
}