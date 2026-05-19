import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { Plus, Trash2, ArrowLeft, User, BookOpen } from 'lucide-react';

const avatars = ['👦', '👧', '🧒', '👶', '🧑', '🧑‍🦰', '🧑‍🦱', '🧑‍🦳', '🧑‍🦲', '👨', '👩'];

export default function StudentsPage() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { classes, students, addStudent, deleteStudent } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', age: 7, avatar: '👦', currentLevel: '入门' });

  const cls = classes.find(c => c.id === classId);
  const classStudents = students.filter(s => s.classId === classId);

  const handleAddStudent = () => {
    if (!newStudent.name) return;
    addStudent({
      id: Date.now().toString(),
      classId: classId!,
      ...newStudent
    });
    setNewStudent({ name: '', age: 7, avatar: '👦', currentLevel: '入门' });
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
            onClick={() => navigate(`/class/${classId}`)}
            className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center hover:bg-gray-50 transition-colors flex-shrink-0"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 truncate">{cls.name}</h1>
            <p className="text-sm sm:text-base text-gray-500">{cls.description} · {cls.time}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <Button variant="secondary" size="lg" onClick={() => navigate(`/class/${classId}`)} className="w-full sm:w-auto">
              课程管理
            </Button>
            <Button size="lg" onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
              <Plus className="w-5 h-5 inline mr-2" />
              添加学生
            </Button>
          </div>
        </div>

        {classStudents.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div className="w-24 h-24 bg-lego-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="w-12 h-12 text-lego-yellow" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">暂无学生</h3>
            <p className="text-gray-500 mb-6">点击上方按钮添加第一个学生</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {classStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-3xl sm:text-4xl">
                      {student.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800">{student.name}</h3>
                      <p className="text-sm sm:text-base text-gray-500">{student.age} 岁</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="text-gray-400 hover:text-lego-red transition-colors p-2 -m-2"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-lego-blue" />
                    <span className="text-sm sm:text-base font-medium text-gray-600">
                      当前等级：{student.currentLevel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">添加新学生</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">学生姓名</label>
                <Input
                  placeholder="请输入姓名"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">年龄</label>
                <Input
                  type="number"
                  min={7}
                  value={newStudent.age}
                  onChange={(e) => setNewStudent({ ...newStudent, age: parseInt(e.target.value) || 7 })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">头像</label>
                <div className="flex gap-2 flex-wrap">
                  {avatars.map((avatar) => (
                    <button
                      key={avatar}
                      onClick={() => setNewStudent({ ...newStudent, avatar })}
                      className={`w-11 h-11 sm:w-12 sm:h-12 text-xl sm:text-2xl rounded-xl transition-all ${
                        newStudent.avatar === avatar
                          ? 'bg-lego-yellow/30 ring-2 ring-lego-yellow scale-110'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">当前等级</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lego-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all font-medium text-base"
                  value={newStudent.currentLevel}
                  onChange={(e) => setNewStudent({ ...newStudent, currentLevel: e.target.value })}
                >
                  <option>入门</option>
                  <option>基础</option>
                  <option>进阶</option>
                  <option>高级</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <Button variant="danger" className="flex-1 text-base py-3" onClick={() => setIsModalOpen(false)}>
                取消
              </Button>
              <Button className="flex-1 text-base py-3" onClick={handleAddStudent}>
                添加
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
