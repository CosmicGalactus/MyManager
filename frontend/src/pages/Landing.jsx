import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './planner.css'
import { checkAuth } from '../services/authCheck'

const storageKey = 'mymanager.guest.v1'

function loadGuest() {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(items) && items.every(t => typeof t.title === 'string' && typeof t.done === 'boolean')) return items
  } catch {
    // Private browsing can disable storage.
  }
  return null
}

export default function Landing() {
  const navigate = useNavigate()
  const [initial] = useState(loadGuest)
  const [remember, setRemember] = useState(initial !== null)
  const [warning, setWarning] = useState('')
  const [tasks, setTasks] = useState(initial ?? [
    { title: 'Review launch notes', done: true },
    { title: 'Test the mobile layout', done: false },
    { title: 'Send the weekly update', done: false },
  ])
  useEffect(() => {
    let active = true
    checkAuth(path => { if (active && path === '/dashboard') navigate(path) })
    return () => { active = false }
  }, [navigate])
  useEffect(() => {
    if (!remember) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
      setWarning('')
    } catch {
      setWarning('Could not save the latest changes. Keep this page open.')
    }
  }, [tasks, remember])

  function toggleStorage(event) {
    if (!event.target.checked) {
      try {
        localStorage.removeItem(storageKey)
      } catch {
        setWarning('Could not remove the saved copy. Check your browser settings.')
        return
      }
    }
    setWarning('')
    setRemember(event.target.checked)
  }

  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [deleted, setDeleted] = useState(null)
  const complete = tasks.filter(t => t.done).length
  const remaining = tasks.length - complete
  const today = new Date()
  const date = [today.getFullYear(), today.getMonth()+1, today.getDate()].map(v=>String(v).padStart(2,'0')).join('-')
  const visible = tasks.filter(task =>
    (filter === 'All' || (filter === 'Completed' ? task.done : !task.done)) &&
    task.title.toLowerCase().includes(query.trim().toLowerCase()))
  function add(event) {
    event.preventDefault()
    const fields = event.currentTarget.elements
    const title = fields.task.value.trim()
    if (!title) return
    setTasks([...tasks, { title, done:false, due:fields.due.value, category:fields.category.value }])
    event.currentTarget.reset()
    setFilter('All')
    setQuery('')
  }
  const percent = tasks.length ? Math.round(100*complete/tasks.length) : 0
  const title = today.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
  return <div className="planner">
    <nav><strong><span>✓</span> MyManager</strong>
      <Link to="/auth?form=login">Log in</Link><Link className="solid" to="/auth?form=register">Create account</Link>
    </nav>
    <main>
      <header><div><small>{title}</small><h1>My day</h1>
        <p>{remaining ? remaining+' open '+(remaining===1?'task':'tasks') : 'Your list is clear'} · Local workspace</p></div>
        <svg viewBox="0 0 500 170" aria-hidden="true">
          <circle cx="314" cy="83" r="64" fill="#ffca69"/>
          <path d="M0 170Q72 64 172 89T334 90T500 34V170Z" fill="#8cae88"/>
          <path d="M0 170Q122 95 224 124T500 68V170Z" fill="#397865"/>
          <path d="M180 170Q293 117 392 132T500 95V170Z" fill="#155349"/>
          <path d="M211 170Q328 135 236 116T304 91Q241 102 270 112T300 170" fill="#f9ecd0"/>
          {[110,133,404,433,461].map((x,i)=><path key={x} transform={'translate('+x+' '+(i<2?114:119)+') scale('+(i%2?.8:1.2)+')'} d="M0 0V-56M-12 -10L0 -58L12 -10Z" fill="#143f36" stroke="#143f36" strokeWidth="3"/>)}
        </svg>
      </header>
      <div className="desk">
        <section><h2>Task list</h2>
          <form onSubmit={add}>
            <input required name="task" maxLength={100} aria-label="New task" placeholder="What needs doing?"/>
            <select name="category" aria-label="Category"><option>Work</option><option>Personal</option><option>Urgent</option></select>
            <input type="date" name="due" aria-label="Due date"/><button className="solid">Add</button>
          </form>
          <div className="tools">{['All','Open','Completed'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
          <input type="search" placeholder="Find task" aria-label="Find task" value={query} onChange={e=>setQuery(e.target.value)}/></div>
          {visible.map((task,i)=><div className="task" key={i}>
            <label><input type="checkbox" checked={task.done} onChange={()=>setTasks(tasks.map(t=>t===task?{...t,done:!t.done}:t))}/>
              <span>{task.title}</span></label>
            {task.due && <time className={!task.done && task.due<date?'late':''}>{task.due}</time>}
            <small>{task.category || 'Work'}</small>
            <button aria-label={'Remove '+task.title} onClick={()=>{setDeleted(task);setTasks(tasks.filter(t=>t!==task))}}>×</button>
          </div>)}
          {!visible.length && <p>{tasks.length?'No matches in this view.':'Add a task to start your day.'}</p>}
          <div className="actions">{complete>0 && <button onClick={()=>setTasks(tasks.filter(t=>!t.done))}>Clear completed</button>}
            {deleted && <button onClick={()=>{setTasks([...tasks,deleted]);setDeleted(null);setQuery('');setFilter('All')}}>Undo removal</button>}</div>
        </section>
        <aside>
          <h2>Progress</h2>
          <div className="meter" style={{'--done':percent+'%'}}><b>{percent}%</b></div>
          <strong aria-live="polite">{complete} of {tasks.length} done</strong>
          <p>{tasks.filter(t=>t.due===date&&!t.done).length} due today · {tasks.filter(t=>t.due && t.due<date&&!t.done).length} overdue</p>
          <label><input type="checkbox" checked={remember} onChange={toggleStorage}/> Save on this browser</label>
          <p role="status">{warning || (remember?'Anyone using this browser can see this list. It stays separate from your account.':'This list resets when you leave. Enable saving to keep it here.')}</p>
        </aside>
      </div>
    </main>
  </div>
}
