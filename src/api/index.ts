import type { ApiItem, ApiList, Course, ID, Subtopic } from "../types";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const MOCK: Course[] = [
  {
    id: "calc-1", code: "01/1", name: "Cálculo com Funções de Uma Variável Real",
    term: "1º Período", area: "Matemática", color: "#0ea5e9", credits: 6,
    instructors: [{ id: "t1", name: "Prof. Ana Lima" }],
    meetings: [
      { id: "m1", startsAt: new Date().toISOString(), endsAt: new Date(Date.now() + 90 * 60000).toISOString(), location: "Sala 201" },
      { id: "m2", startsAt: new Date(Date.now() + 3 * 86400000).toISOString(), endsAt: new Date(Date.now() + 3 * 86400000 + 90 * 60000).toISOString(), location: "Sala 201" },
    ],
    subtopics: [
      { id: "s1", title: "Limites e Continuidade", done: true },
      { id: "s2", title: "Derivadas", done: false },
      { id: "s3", title: "Aplicações de Derivadas", done: false },
    ],
  },
  {
    id: "prog-logic", code: "01/3", name: "Lógica de Programação",
    term: "1º Período", area: "Fundamentos da Computação", color: "#10b981", credits: 4,
    instructors: [{ id: "t2", name: "Prof. Bruno Dias" }],
    meetings: [{ id: "m3", startsAt: new Date(Date.now() + 2 * 86400000).toISOString(), endsAt: new Date(Date.now() + 2 * 86400000 + 120 * 60000).toISOString(), location: "Lab 3" }],
    subtopics: [
      { id: "s4", title: "Variáveis e Tipos", done: false },
      { id: "s5", title: "Controle de Fluxo", done: false },
      { id: "s6", title: "Funções", done: false },
    ],
  },
];

export const api = {
  async listCourses(): Promise<ApiList<Course>> { await sleep(300); return { data: MOCK }; },
  async getCourse(id: ID): Promise<ApiItem<Course>> { await sleep(200); const found = MOCK.find(c => c.id === id); if (!found) throw new Error("Course not found"); return { data: JSON.parse(JSON.stringify(found)) }; },
  async setSubtopicDone(courseId: ID, subtopicId: ID, done: boolean): Promise<ApiItem<Subtopic>> {
    await sleep(150);
    const course = MOCK.find(c => c.id === courseId); if (!course) throw new Error("Course not found");
    const st = course.subtopics?.find(s => s.id === subtopicId); if (!st) throw new Error("Subtopic not found");
    st.done = done; return { data: { ...st } };
  }
};
