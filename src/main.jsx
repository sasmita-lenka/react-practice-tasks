import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './components/Dashboard.jsx'
import Counter from './components/Counter.jsx'
import SearchBar from './components/SearchBar.jsx'
import SecretMessage from './components/SecretMessage.jsx'
import TodoList from './components/TodoList.jsx'
import FormFocus from './components/FormFocus.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Dashboard />
    <Counter />
    <SearchBar />
    <SecretMessage />
    <TodoList />
    <FormFocus />
  </StrictMode>,
)
