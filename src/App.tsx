import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ClassesPage from "@/pages/ClassesPage";
import LessonsPage from "@/pages/LessonsPage";
import StudentsPage from "@/pages/StudentsPage";
import LessonDetailPage from "@/pages/LessonDetailPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ClassesPage />} />
        <Route path="/class/:classId" element={<LessonsPage />} />
        <Route path="/class/:classId/students" element={<StudentsPage />} />
        <Route path="/class/:classId/lesson/:lessonId" element={<LessonDetailPage />} />
      </Routes>
    </Router>
  );
}
