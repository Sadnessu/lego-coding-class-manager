import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Class, Student, Lesson, StudentEvaluation } from '@/types';

interface Store {
  classes: Class[];
  students: Student[];
  lessons: Lesson[];
  evaluations: StudentEvaluation[];
  
  // Classes actions
  addClass: (classItem: Class) => void;
  updateClass: (id: string, classItem: Partial<Class>) => void;
  deleteClass: (id: string) => void;
  
  // Students actions
  addStudent: (student: Student) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  // Lessons actions
  addLesson: (lesson: Lesson) => void;
  updateLesson: (id: string, lesson: Partial<Lesson>) => void;
  deleteLesson: (id: string) => void;
  
  // Evaluations actions
  addEvaluation: (evaluation: StudentEvaluation) => void;
  updateEvaluation: (id: string, evaluation: Partial<StudentEvaluation>) => void;
  deleteEvaluation: (id: string) => void;
}

const initialClasses: Class[] = [
  {
    id: '1',
    name: '周六上午 8:30-10:30',
    time: '08:30-10:30',
    description: '入门班',
    color: '#E3000B',
    type: '鲸鱼机器人编程'
  },
  {
    id: '2',
    name: '周六上午 10:45-11:45',
    time: '10:45-11:45',
    description: '基础班',
    color: '#FFCC00',
    type: '鲸鱼机器人编程'
  },
  {
    id: '3',
    name: '周六下午 13:30-15:30',
    time: '13:30-15:30',
    description: '进阶班',
    color: '#0055A5',
    type: '乐高EV3编程'
  },
  {
    id: '4',
    name: '周六下午 15:45-16:45',
    time: '15:45-16:45',
    description: '高级班',
    color: '#009E49',
    type: '乐高EV3编程'
  }
];

export const useStore = create<Store>()(
  persist(
    (set) => ({
      classes: initialClasses,
      students: [],
      lessons: [],
      evaluations: [],
      
      addClass: (classItem) =>
        set((state) => ({ classes: [...state.classes, classItem] })),
        
      updateClass: (id, classItem) =>
        set((state) => ({
          classes: state.classes.map((c) =>
            c.id === id ? { ...c, ...classItem } : c
          )
        })),
        
      deleteClass: (id) =>
        set((state) => ({
          classes: state.classes.filter((c) => c.id !== id),
          students: state.students.filter((s) => s.classId !== id),
          lessons: state.lessons.filter((l) => l.classId !== id),
          evaluations: state.evaluations.filter((e) => 
            state.lessons.find((l) => l.id === e.lessonId)?.classId === id
          )
        })),
        
      addStudent: (student) =>
        set((state) => ({ students: [...state.students, student] })),
        
      updateStudent: (id, student) =>
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, ...student } : s
          )
        })),
        
      deleteStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
          evaluations: state.evaluations.filter((e) => e.studentId !== id)
        })),
        
      addLesson: (lesson) =>
        set((state) => ({ lessons: [...state.lessons, lesson] })),
        
      updateLesson: (id, lesson) =>
        set((state) => ({
          lessons: state.lessons.map((l) =>
            l.id === id ? { ...l, ...lesson } : l
          )
        })),
        
      deleteLesson: (id) =>
        set((state) => ({
          lessons: state.lessons.filter((l) => l.id !== id),
          evaluations: state.evaluations.filter((e) => e.lessonId !== id)
        })),
        
      addEvaluation: (evaluation) =>
        set((state) => ({ evaluations: [...state.evaluations, evaluation] })),
        
      updateEvaluation: (id, evaluation) =>
        set((state) => ({
          evaluations: state.evaluations.map((e) =>
            e.id === id ? { ...e, ...evaluation } : e
          )
        })),
        
      deleteEvaluation: (id) =>
        set((state) => ({
          evaluations: state.evaluations.filter((e) => e.id !== id)
        }))
    }),
    {
      name: 'lego-coding-storage'
    }
  )
);
