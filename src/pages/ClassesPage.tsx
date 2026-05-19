import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import Button from '@/components/Button';
import Input from '@/components/Input';
import { Plus, Trash2, Users, BookOpen } from 'lucide-react';

export default function ClassesPage() {
  const navigate = useNavigate();
  const { classes, students, lessons, addClass, deleteClass } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClass, setNewClass] = useState({ name: '', time: '', description: '入门班', color: '#E3000B', type: '鲸鱼机器人编程' });

  const colors = ['#E3000B', '#FFCC00', '#0055A5', '#009E49'];
  const classLevels = ['入门班', '基础班', '进阶班', '高级班'];
  const courseTypes = ['鲸鱼机器人编程', '乐高EV3编程'];

  const handleAddClass = () => {
    if (!newClass.name || !newClass.time) return;
    addClass({
      id: Date.now().toString(),
      ...newClass
    });
    setNewClass({ name: '', time: '', description: '入门班', color: '#E3000B', type: '鲸鱼机器人编程' });
    setIsModalOpen(false);
  };

  const getStudentCount = (classId: string) => {
    return students.filter(s => s.classId === classId).length;
  };

  const getLessonCount = (classId: string) => {
    return lessons.filter(l => l.classId === classId).length;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-lego-yellow rounded-xl flex items-center justify-center">
                <span className="text-xl sm:text-2xl">🧱</span>
              </div>
              <span className="hidden sm:inline">乐高编程课程管理</span>
              <span className="sm:hidden">课程管理</span>
            </h1>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">管理您每周六的四节课程</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} size="lg" className="w-full sm:w-auto">
            <Plus className="w-5 h-5 inline mr-2" />
            添加班级
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 active:scale-95"
              style={{ borderTop: `6px solid ${cls.color}` }}
              onClick={() => navigate(`/class/${cls.id}`)}
            >
              <div className="flex justify-between items-start mb-3 sm:mb-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800">{cls.name}</h3>
                  <p className="text-sm sm:text-base text-gray-500">{cls.description}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteClass(cls.id);
                  }}
                  className="text-gray-400 hover:text-lego-red transition-colors p-2 -m-2"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <span>⏰</span>
                  <span className="text-xs sm:text-sm font-medium truncate">{cls.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📚</span>
                  <span className="text-xs sm:text-sm font-medium truncate">{cls.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium">{getStudentCount(cls.id)} 名学生</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-xs sm:text-sm font-medium">{getLessonCount(cls.id)} 节课程</span>
                </div>
              </div>
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
                <button className="text-lego-blue font-bold hover:underline text-sm sm:text-base w-full text-left">
                  查看详情 →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">添加新班级</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">班级名称</label>
                <Input
                  placeholder="例如：周六上午 8:30-10:30"
                  value={newClass.name}
                  onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">时间</label>
                <Input
                  placeholder="例如：08:30-10:30"
                  value={newClass.time}
                  onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">班级等级</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lego-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all font-medium text-base"
                  value={newClass.description}
                  onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                >
                  {classLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">课程类型</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-lego-yellow focus:ring-4 focus:ring-yellow-100 outline-none transition-all font-medium text-base"
                  value={newClass.type}
                  onChange={(e) => setNewClass({ ...newClass, type: e.target.value })}
                >
                  {courseTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">颜色</label>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewClass({ ...newClass, color })}
                      className={`w-12 h-12 rounded-full transition-all ${
                        newClass.color === color ? 'ring-4 ring-offset-2 ring-gray-400 scale-110' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <Button variant="danger" className="flex-1 text-base py-3" onClick={() => setIsModalOpen(false)}>
                取消
              </Button>
              <Button className="flex-1 text-base py-3" onClick={handleAddClass}>
                添加
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
