export type ID = string;
export interface Instructor { id: ID; name: string; email?: string }
export interface Meeting { id: ID; startsAt: string; endsAt: string; location?: string }
export interface Subtopic { id: ID; title: string; done: boolean }
export interface Course {
  id: ID; code: string; name: string; term?: string; area?: string; color?: string;
  instructors?: Instructor[]; meetings?: Meeting[]; subtopics?: Subtopic[]; credits?: number; prerequisites?: ID[];
}
export interface ApiList<T> { data: T[] }
export interface ApiItem<T> { data: T }
