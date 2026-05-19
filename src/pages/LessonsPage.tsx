import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Textarea from '@/components/Textarea';
import { Plus, Trash2, ArrowLeft, Calendar, BookOpen } from 'lucide-react';

export default function LessonsPage() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { classes, lessons, addLesson, deleteLesson } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLesson, setNewLesson] = useState({
    date: new Date().toISOString().split('T')[0],
    content: '',
    notes: ''
  });

  const cls = classes.find(c => c.id === classId);
  const classLessons = lessons
    .filter(l => l.classId === classId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleAddLesson = () => {
    if (!newLesson.content) return;
    addLesson({
      id: Date.now().toString(),
      classId: classId!,
      ...newLesson
    });
    setNewLesson({
      date: new Date().toISOString().split('T')[0],
      content: '',
      notes: ''
    });
    setIsModalOpen(false);
  };

  if (!cls) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">班级不存在</h2>
          <Button onClick={() => navigate('/')} className="mt-4">返回首页</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
          <button
            onClick={() => navigate('/')}
            className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center hover:bg-gray-50 transition-colors flex-shrink-0"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 truncate">{cls.name}</h1>
            <p className="text-sm sm:text-base text-gray-500">{cls.description} · {cls.time}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <Button variant="secondary" size="lg" onClick={() => navigate(`/class/${classId}/students`)} className="w-full sm:w-auto">
              学生管理
            </Button>
            <Button size="lg" onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
              <Plus className="w-5 h-5 inline mr-2" />
              添加课程
            </Button>
          </div>
        </div>

        {classLessons.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div className="w-24 h-24 bg-lego-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-12 h-12 text-lego-yellow" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">暂无课程记录</h3>
            <p className="text-gray-500 mb-6">点击上方按钮添加第一个课程</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {classLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 active:scale-95"
                onClick={() => navigate(`/class/${classId}/lesson/${lesson.id}`)}
              >
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-lego-blue/10 rounded-lg sm:rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-lego-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{lesson.date}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteLesson(lesson.id);
                    }}
                    className="text-gray-400 hover:text-lego-red transition-colors p-2 -m-2"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
                <div className="mb-3 sm:mb-4">
                  <p className="text-sm sm:text-base text-gray-800 leading-relaxed line-clamp-3">{lesson.content}</p>
                </div>
                {lesson.notes && (
                  <div className="pt-3 sm:pt-4 border-t border-gray-100">
                    <p className="text-xs sm:text-sm text-gray-500">备注</p>
                    <p className="text-sm sm:text-base text-gray-600 mt-1 line-clamp-2">{lesson.notes}</p>
                  </div>
                )}
                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                  <button className="text-lego-blue font-bold hover:underline text-sm sm:text-base w-full text-left">
                    查看学生评价 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">添加新课程</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">日期</label>
                <Input
                  type="date"
                  value={newLesson.date}
                  onChange={(e) => setNewLesson({ ...newLesson, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">学习内容</label>
                <Textarea
                  placeholder="记录本节课学习的内容..."
                  value={newLesson.content}
                  onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">备注（可选）</label>
                <Textarea
                  placeholder="其他需要记录的信息..."
                  value={newLesson.notes}
                  onChange={(e) => setNewLesson({ ...newLesson, notes: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <Button variant="danger" className="flex-1 text-base py-3" onClick={() => setIsModalOpen(false)}>
                取消
              </Button>
              <Button className="flex-1 text-base py-3" onClick={handleAddLesson}>
                保存
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
