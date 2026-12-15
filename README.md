# My Todo List

## Project Description

My Todo List is a React application that helps users organize and manage their daily tasks. Users can log in, add tasks, edit existing tasks, mark tasks as completed, and filter or sort their todo lists.

The application provides a responsive and user-friendly interface that works across desktop, tablet, and mobile devices.

## Live Demo

Deployment link will be added when the application is deployed.

## Features

- User authentication and logout
- Add new todos
- Edit existing todos
- Mark todos as completed
- Filter todos by all, active, or completed status
- Search todos by title
- Sort todos by title or creation date
- Ascending and descending sorting
- URL-based status filtering and pagination
- Protected routes for authenticated users
- User profile with todo statistics and completion percentage
- Loading, error, and empty state messages
- Client-side input validation
- Maximum input length restrictions
- Responsive design

## Technologies Used

- React
- JavaScript
- HTML5
- CSS Modules
- Flexbox
- React Router
- Vite
- REST API
- Git and GitHub

## Screenshots

### Desktop View

https://github.com/wegulo-stack/todo-list/src/assets/desktop_view.png

### Mobile View

https://github.com/wegulo-stack/todo-list/src/assets/mobile_view.png

## Getting Started

### Prerequisites

Ensure the following are installed on your computer:

- Node.js
- npm
- Git

### Installation

1. Clone the project repository.

   `git clone YOUR_REPOSITORY_URL`

2. Navigate to the project directory.

   `cd YOUR_PROJECT_FOLDER`

3. Install the required dependencies.

   `npm install`

4. Configure the environment variables and backend API connection required by the application.

5. Start the development server.

   `npm run dev`

6. Open the application in your browser using the URL displayed in the terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |

## Design Decisions

### Styling

CSS Modules were used to keep component styles organized and prevent naming conflicts. Flexbox was used to create simple and responsive layouts.

A consistent color scheme, readable typography, spacing, and button styling were applied throughout the application to improve usability and appearance.

### State Management

The `useReducer` hook manages todo-related state, while `useContext` provides authentication information to components without prop drilling.

The `useState` hook manages local component state, and `useMemo` is used to optimize todo filtering.

### Routing

React Router provides navigation between pages. Protected routes prevent unauthenticated users from accessing the Todo List and Profile pages.

URL search parameters are used to manage status filtering and pagination.

### Security and Input Validation

The application implements client-side input validation, required field checks, maximum input lengths, and user-friendly error messages. User-submitted text is rendered using React's standard text rendering.

### Responsive Design

Flexbox and media queries are used to ensure the application adapts to different screen sizes.

## Future Improvements

- Add due dates and task reminders.
- Allow users to organize todos into categories.
- Add task priority levels.
- Improve keyboard accessibility.

## License

Opensource.

## Contact

GitHub: https://github.com/wegulo-stack
