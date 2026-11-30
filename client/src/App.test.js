// AI assisted with writing automated tests
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Clear saved data before each test
beforeEach(() => {
  localStorage.clear();
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

// Helper function to log in
function login() {
  const input = screen.getByPlaceholderText('Enter your name');
  fireEvent.change(input, { target: { value: 'Student' } });
  fireEvent.keyDown(input, { key: 'Enter' });
}

// Helper function to add a task
function addTask() {
  fireEvent.change(screen.getByPlaceholderText('Enter a task...'), {
    target: { value: 'Math Homework' }
  });

  const date = document.querySelector('input[type="date"]');

  fireEvent.change(date, {
    target: { value: '2026-12-10' }
  });

  fireEvent.click(screen.getByText('Add Task'));
}

// Test 1: Make sure login works
test('user can log in', () => {
  render(<App />);
  login();

  expect(screen.getByText('Logout')).toBeInTheDocument();
});

// Test 2: Make sure a task can be added
test('user can add a task', () => {
  render(<App />);
  login();
  addTask();

  expect(screen.getByText('Math Homework')).toBeInTheDocument();
});

// Test 3: Make sure completing a task gives 10 XP
test('completing a task gives 10 points', () => {
  render(<App />);
  login();
  addTask();

  fireEvent.click(screen.getByText('Complete'));

  expect(screen.getByText(/10 pts/)).toBeInTheDocument();
});

// Test 4: Make sure a task can be deleted
test('user can delete a task', () => {
  render(<App />);
  login();
  addTask();

  fireEvent.click(screen.getByText('Delete'));

  expect(screen.queryByText('Math Homework')).not.toBeInTheDocument();
});

// Test 5: Make sure a task can be edited
test('user can edit a task', () => {
  render(<App />);
  login();
  addTask();

  fireEvent.click(screen.getByText('Edit'));

  fireEvent.change(screen.getByLabelText('Edit task name'), {
    target: { value: 'English Homework' }
  });

  fireEvent.change(screen.getByLabelText('Edit due date'), {
    target: { value: '2026-12-12' }
  });

  fireEvent.click(screen.getByText('Save'));

  expect(screen.getByText('English Homework')).toBeInTheDocument();
  expect(screen.queryByText('Math Homework')).not.toBeInTheDocument();

  const savedTasks = JSON.parse(localStorage.getItem('tasks'));
  expect(savedTasks[0].dueDate).toBe('2026-12-12');
});

// Test 6: Make sure users can search for tasks
test('user can search for a task', () => {
  render(<App />);
  login();
  addTask();

  const search = screen.getByPlaceholderText('Search assignments...');

  fireEvent.change(search, {
    target: { value: 'math' }
  });

  expect(screen.getByText('Math Homework')).toBeInTheDocument();

  fireEvent.change(search, {
    target: { value: 'science' }
  });

  expect(screen.queryByText('Math Homework')).not.toBeInTheDocument();
  expect(screen.getByText('No matching assignments found.')).toBeInTheDocument();

  fireEvent.click(screen.getByText('Clear Search'));

  expect(screen.getByText('Math Homework')).toBeInTheDocument();
});

// Test 7: Make sure users can filter assignments
test('user can filter completed and incomplete tasks', () => {
  // Create two assignments to test the filter
  localStorage.setItem('tasks', JSON.stringify([
    {
      id: 1,
      text: 'Math Homework',
      dueDate: '2026-12-10',
      completed: true
    },
    {
      id: 2,
      text: 'English Essay',
      dueDate: '2026-12-12',
      completed: false
    }
  ]));

  render(<App />);
  login();

  const filter = screen.getByLabelText('Filter assignments:');

  // Show completed assignments
  fireEvent.change(filter, {
    target: { value: 'completed' }
  });

  expect(screen.getByText('Math Homework')).toBeInTheDocument();
  expect(screen.queryByText('English Essay')).not.toBeInTheDocument();

  // Show incomplete assignments
  fireEvent.change(filter, {
    target: { value: 'incomplete' }
  });

  expect(screen.getByText('English Essay')).toBeInTheDocument();
  expect(screen.queryByText('Math Homework')).not.toBeInTheDocument();

  // Show all assignments
  fireEvent.change(filter, {
    target: { value: 'all' }
  });

  expect(screen.getByText('Math Homework')).toBeInTheDocument();
  expect(screen.getByText('English Essay')).toBeInTheDocument();
});

//  testing error handling

// Test 8: Make sure blank assignments are not added
test('user cannot add a blank assignment', () => {
  render(<App />);
  login();

  fireEvent.change(screen.getByLabelText('Assignment name'), {
    target: { value: '   ' }
  });

  fireEvent.change(screen.getByLabelText('Due date'), {
    target: { value: '2026-12-10' }
  });

  fireEvent.click(screen.getByText('Add Task'));

  expect(screen.getByText('Please enter an assignment name.'))
    .toBeInTheDocument();

  expect(screen.getByText('No tasks yet')).toBeInTheDocument();
});

// Test 9: Make sure users cannot log in with spaces
test('user cannot log in with a blank name', () => {
  render(<App />);

  const input = screen.getByPlaceholderText('Enter your name');

  fireEvent.change(input, {
    target: { value: '   ' }
  });

  fireEvent.keyDown(input, { key: 'Enter' });

  expect(screen.getByText('Login')).toBeInTheDocument();
  expect(screen.queryByText('Logout')).not.toBeInTheDocument();
});

// Test 10: Make sure invalid saved tasks do not crash the app
test('app handles invalid saved information', () => {
  localStorage.setItem('tasks', 'invalid data');

  render(<App />);
  login();

  expect(screen.getByText('No tasks yet')).toBeInTheDocument();

  addTask();

  expect(screen.getByText('Math Homework')).toBeInTheDocument();
});

