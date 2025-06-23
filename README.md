# Eisenhower Matrix Task Management

A modern, production-ready task management application built with Next.js that implements the Eisenhower Matrix (Priority Matrix) methodology for effective task prioritization.

## 🚀 Features

### Core Functionality
- **Task Management**: Create, edit, delete, and update tasks with comprehensive details
- **Eisenhower Matrix**: Organize tasks into 4 quadrants based on urgency and importance:
  - **Do First** (Urgent & Important) - Critical tasks requiring immediate attention
  - **Schedule** (Not Urgent & Important) - Important tasks to plan and schedule  
  - **Delegate** (Urgent & Not Important) - Tasks that can be delegated to others
  - **Delete** (Not Urgent & Not Important) - Tasks to eliminate or minimize
- **Drag & Drop**: Seamlessly move tasks between quadrants with visual feedback
- **Status Tracking**: Track task progress (Pending, In Progress, Completed)
- **Due Dates**: Set and track task deadlines with overdue indicators
- **Search & Filter**: Find tasks quickly with search and status filtering

### User Experience
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing
- **Visual Design**: Color-coded quadrants with intuitive interface
- **Accessibility**: Keyboard navigation and screen reader support
- **Persistent Storage**: Client-side data persistence using localStorage
- **Real-time Updates**: Instant visual feedback for all actions
- **Error Handling**: Comprehensive error states and user feedback

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React
- **State Management**: React hooks with custom storage layer
- **Data Persistence**: Browser localStorage with error handling

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eisenhower-matrix-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   ├── matrix-dashboard.tsx # Main dashboard component
│   ├── quadrant.tsx       # Individual quadrant component
│   ├── task-card.tsx      # Task display component
│   └── task-form.tsx      # Task creation/editing form
├── hooks/                 # Custom React hooks
│   └── use-tasks.ts       # Task management hook
├── lib/                   # Utility functions
│   ├── task-storage.ts    # LocalStorage management
│   ├── quadrant-config.ts # Quadrant configurations
│   └── utils.ts           # General utilities
├── types/                 # TypeScript type definitions
│   └── task.ts            # Task and quadrant types
└── README.md              # Project documentation
```

## 🎯 Usage Guide

### Creating Tasks
1. Click the "Add Task" button in the header or the "+" button in any quadrant
2. Fill in the task details:
   - **Title**: Brief description of the task
   - **Description**: Additional details (optional)
   - **Quadrant**: Choose the appropriate priority level
   - **Status**: Set initial status
   - **Due Date**: Set deadline (optional)
3. Click "Create Task" to save

### Managing Tasks
- **Edit**: Click the menu (⋮) on any task card and select "Edit Task"
- **Change Status**: Use the menu to update task status
- **Move Quadrants**: Drag and drop tasks between quadrants
- **Delete**: Use the menu to remove tasks permanently

### Filtering and Search
- Use the search bar to find tasks by title or description
- Filter tasks by status using the dropdown filter
- View task statistics in the header badges

## 🔧 Configuration

### Customizing Quadrants
Edit `lib/quadrant-config.ts` to modify quadrant settings:
- Colors and styling
- Titles and descriptions
- Behavior configuration

### Styling
The application uses a comprehensive design system defined in:
- `app/globals.css` - CSS variables and base styles
- `tailwind.config.ts` - Tailwind configuration
- Component-level styling with Tailwind classes

## 📊 Data Management

### Storage
- Tasks are stored in browser localStorage
- Data persists between sessions
- Automatic backup and error recovery

### Data Structure
Each task contains:
- Unique ID and timestamps
- Title and optional description  
- Quadrant assignment
- Status tracking
- Optional due date
- Creation and update timestamps

## 🧪 Testing

The application includes comprehensive error handling and validation:
- Form validation with user feedback
- Storage error handling
- Network resilience
- Type safety with TypeScript

### Running Tests
```bash
npm run test
# or
yarn test
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Deploy automatically with zero configuration
3. Continuous deployment from main branch

### Manual Deployment
```bash
npm run build
```
Deploy the generated `out/` directory to your hosting provider.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Eisenhower Matrix Methodology

The Eisenhower Matrix, also known as the Priority Matrix, is a productivity method that helps you organize tasks by urgency and importance:

### Quadrant I: Do First (Urgent & Important)
- Crises and emergencies
- Deadline-driven projects
- Issues requiring immediate attention

### Quadrant II: Schedule (Important, Not Urgent)  
- Strategic planning
- Personal development
- Prevention and preparation
- Long-term goals

### Quadrant III: Delegate (Urgent, Not Important)
- Interruptions and distractions
- Some meetings and calls
- Certain emails and requests

### Quadrant IV: Delete (Neither Urgent nor Important)
- Time wasters
- Excessive social media
- Trivial activities
- Mindless entertainment

The goal is to spend more time in Quadrant II while minimizing time in Quadrants III and IV.