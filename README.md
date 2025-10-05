# 📝 dSonic Memo

A simple and elegant memo/note-taking application built with React, TypeScript, and Tailwind CSS. Create, organize, and manage your memos with priority levels and categories.

## ✨ Features

- **Create Memos**: Add new memos with title, description, priority, and category
- **Priority Levels**: Organize memos by High (🔴), Medium (🟡), and Low (🟢) priority
- **Categories**: Categorize memos as Work (🏢), Personal (🏠), or Ideas (💡)
- **Delete Memos**: Remove memos with confirmation dialog
- **Responsive Design**: Clean, modern UI built with Tailwind CSS
- **Type Safety**: Full TypeScript support with Zod schema validation

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dsonic-memo/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to check for code issues
- `npm run preview` - Preview the production build locally

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Validation**: Zod
- **Linting**: ESLint with TypeScript support

## 📁 Project Structure

```
src/
├── components/
│   ├── MemoForm.tsx    # Form component for creating new memos
│   └── MemoList.tsx    # Component for displaying memo list
├── schemas/
│   └── memo.ts         # Zod schemas for memo validation
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🎯 Usage

1. **Adding a Memo**: Click "Add New Memo" to reveal the form, fill in the details, and submit
2. **Viewing Memos**: All memos are displayed in a clean list format with their details
3. **Deleting Memos**: Click the delete button (🗑️) and confirm to remove a memo

## 🔧 Development

The application uses modern React patterns and TypeScript for type safety. Key development features:

- **Hot Module Replacement (HMR)** for fast development
- **TypeScript** for compile-time type checking
- **Zod schemas** for runtime validation
- **ESLint** for code quality
- **Tailwind CSS** for utility-first styling

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
