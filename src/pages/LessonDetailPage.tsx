import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import Button from '@/components/Button';
import Textarea from '@/components/Textarea';
import { ArrowLeft, Calendar, Star, Trash2, Edit2 } from 'lucide-react';

const ratings = [
  { label: '优秀', value: '⭐⭐⭐⭐⭐', color: 'text-yellow-500' },
  { label: '良好', value: '⭐⭐⭐⭐', color: 'text-green-500' },
  { label: '合格', value: '⭐⭐⭐', color: 'text-blue-500' },
  { label: '继续努力', value: '⭐⭐', color: 'text-orange-500' }
];

export default function LessonDetailPage() {
  const { classId, lessonId } = useParams<{ classId: string; lessonId: string }>();
  const navigate = useNavigate();
  const {
    classes,
    lessons,
    students,
    evaluations,
    addEvaluation,
    updateEvaluation,
    deleteEvaluation
  } = useStore();

  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editingEvaluation, setEditingEvaluation] = useState({ rating: '⭐⭐⭐⭐', notes: '' });

  const cls = classes.find(c => c.id === classId);
  const lesson = lessons.find(l => l.id === lessonId);
  const classStudents = students.filter(s => s.classId === classId);

  if (!cls || !lesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">未找到</h2>
          <Button onClick={() => navigate('/')} className="mt-4">返回首页</Button>
        </div>
      </div>
    );
  }

  const getEvaluation = (studentId: string) =>
    evaluations.find(e => e.lessonId === lessonId && e.studentId === studentId);

  const handleSaveEvaluation = (studentId: string) => {
    const existing = getEvaluation(studentId);
    if (existing) {
      updateEvaluation(existing.id, editingEvaluation);
    } else {
      addEvaluation({
        id: Date.now().toString(),
        lessonId: lessonId!,
        studentId,
        ...editingEvaluation
      });
    }
    setEditingStudentId(null);
  };

  const handleStartEdit = (studentId: string) => {
    const existing = getEvaluation(studentId);
    setEditingEvaluation(existing || { rating: '⭐⭐⭐⭐', notes: '' });
    setEditingStudentId(studentId);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(`/class/${classId}`)}
            className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{cls.name}</h1>
            <p className="text-gray-500">{lesson.date} · 课程详情</p>
          </div>
        </div>

        {/* 课程内容 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8" style={{ borderTop: `8px solid ${cls.color}` }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-lego-blue/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-lego-blue" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{lesson.date}</h2>
          </div>
          <p className="text-gray-800 mb-4">{lesson.content}</p>
          {lesson.notes && (
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">备注</p>
              <p className="text-gray-600 mt-1">{lesson.notes}</p>
            </div>
          )}
        </div>

        {/* 学生评价 */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Star className="w-6 h-6 text-lego-yellow" />
            学生评价
          </h2>
          
          {classStudents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">暂无学生，先去添加学生吧</p>
            </div>
          ) : (
            <div className="space-y-5">
              {classStudents.map((student) => {
                const evaluation = getEvaluation(student.id);
                const isEditing = editingStudentId === student.id;

                return (
                  <div key={student.id} className="border border-gray-200 rounded-xl p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-3xl">
                          {student.avatar}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{student.name}</h3>
                          <p className="text-sm text-gray-500">{student.age} 岁</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {isEditing ? (
                          <>
                            <Button variant="danger" size="sm" onClick={() => setEditingStudentId(null)}>
                              取消
                            </Button>
                            <Button size="sm" onClick={() => handleSaveEvaluation(student.id)}>
                              保存
                            </Button>
                          </>
                        ) : (
                          <>
                            {evaluation && (
                              <button
                                onClick={() => deleteEvaluation(evaluation.id)}
                                className="text-gray-400 hover:text-lego-red transition-colors p-2"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            )}
                            <Button variant="secondary" size="sm" onClick={() => handleStartEdit(student.id)}>
                              <Edit2 className="w-4 h-4 inline mr-1" />
                              {evaluation ? '编辑' : '添加评价'}
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-3">评价</p>
                          <div className="flex gap-2 flex-wrap">
                            {ratings.map((rating) => (
                              <button
                                key={rating.value}
                                onClick={() => setEditingEvaluation({ ...editingEvaluation, rating: rating.value })}
                                className={`px-4 py-2 rounded-lg transition-all ${
                                  editingEvaluation.rating === rating.value
                                    ? 'bg-lego-yellow/20 ring-2 ring-lego-yellow'
                                    : 'bg-gray-100 hover:bg-gray-200'
                                }`}
                              >
                                <span className={rating.color}>{rating.value}</span>
                                <span className="ml-2 text-sm text-gray-700">{rating.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">备注</p>
                          <Textarea
                            placeholder="添加备注..."
                            value={editingEvaluation.notes}
                            onChange={(e) => setEditingEvaluation({ ...editingEvaluation, notes: e.target.value })}
                          />
                        </div>
                      </div>
                    ) : evaluation ? (
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-2xl mb-2">{evaluation.rating}</p>
                        {evaluation.notes && <p className="text-gray-600">{evaluation.notes}</p>}
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-gray-400">暂无评价</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
