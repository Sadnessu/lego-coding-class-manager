export interface Class {
  id: string;
  name: string;
  time: string;
  description: string;
  color: string;
  type: string; // 课程类型：鲸鱼机器人编程、乐高EV3编程
}

export interface Student {
  id: string;
  classId: string;
  name: string;
  age: number;
  avatar: string;
  currentLevel: string;
}

// 班级统一的课程内容
export interface Lesson {
  id: string;
  classId: string;
  date: string;
  content: string;
  notes?: string;
}

// 每个学生在该课程上的评价
export interface StudentEvaluation {
  id: string;
  lessonId: string;
  studentId: string;
  rating: string;
  notes: string;
}
