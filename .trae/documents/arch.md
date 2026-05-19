# 乐高编程课程管理系统 - 技术架构文档

## 1. Architecture Design
纯前端应用，数据存储在 localStorage 中，无需后端服务。

```mermaid
graph TD
    A[React 前端应用] --> B[React Router 路由管理]
    A --> C[Zustand 状态管理]
    A --> D[Tailwind CSS 样式]
    A --> E[LocalStorage 数据持久化]
    B --> F[班级管理页面]
    B --> G[学生管理页面]
    B --> H[学习记录页面]
    C --> I[班级数据]
    C --> J[学生数据]
    C --> K[学习记录数据]
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**: vite-init
- **状态管理**: Zustand
- **路由**: React Router DOM
- **数据存储**: LocalStorage
- **图标**: lucide-react

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 班级列表首页 |
| /class/:classId | 班级详情（学生列表） |
| /class/:classId/student/:studentId | 学生详情（学习记录） |

## 4. Data Model

### 4.1 Data Model Definition

```mermaid
erDiagram
    CLASS ||--o{ STUDENT : contains
    STUDENT ||--o{ RECORD : has
    
    CLASS {
        string id
        string name
        string time
        string description
        string color
    }
    
    STUDENT {
        string id
        string classId
        string name
        number age
        string avatar
        string currentLevel
    }
    
    RECORD {
        string id
        string studentId
        string date
        string content
        string rating
        string notes
    }
```

### 4.2 TypeScript Interfaces

```typescript
interface Class {
  id: string;
  name: string;
  time: string;
  description: string;
  color: string;
}

interface Student {
  id: string;
  classId: string;
  name: string;
  age: number;
  avatar: string;
  currentLevel: string;
}

interface Record {
  id: string;
  studentId: string;
  date: string;
  content: string;
  rating: string;
  notes: string;
}
```

### 4.3 初始数据

```typescript
// 四个默认班级（每周六）
const initialClasses: Class[] = [
  {
    id: '1',
    name: '周六上午 9:00-10:30',
    time: '09:00-10:30',
    description: '入门班',
    color: '#E3000B'
  },
  {
    id: '2',
    name: '周六上午 10:45-12:15',
    time: '10:45-12:15',
    description: '基础班',
    color: '#FFCC00'
  },
  {
    id: '3',
    name: '周六下午 14:00-15:30',
    time: '14:00-15:30',
    description: '进阶班',
    color: '#0055A5'
  },
  {
    id: '4',
    name: '周六下午 15:45-17:15',
    time: '15:45-17:15',
    description: '高级班',
    color: '#009E49'
  }
];
```
