import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { checkAuth } from '../services/authCheck'

export default function Landing() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([
    { title: 'Review launch notes', done: true },
    { title: 'Test the mobile layout', done: false },
    { title: 'Send the weekly update', done: false },
  ])
  useEffect(() => {
    let active = true
    checkAuth(path => { if (active && path === '/dashboard') navigate(path) })
    return () => { active = false }
  }, [navigate])
  const complete = tasks.filter(t => t.done).length
  function add(event) {
    event.preventDefault()
    const field = event.currentTarget.elements.task
    if (!field.value.trim()) return
    setTasks([...tasks, { title: field.value.trim(), done: false }])
    field.value = ''
  }
  return <div className="bg-[#f5f7f3] min-h-screen text-[#162f29] px-6">
    <nav className="max-w-6xl mx-auto flex justify-between py-7 border-b border-black/15">
      <strong className="text-xl tracking-tight">✓ MyManager</strong>
      <Link className="underline underline-offset-4" to="/auth?form=login">Log in</Link>
    </nav>
    <main className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12 py-14 md:py-32">
      <section><h1 className="text-5xl lg:text-7xl font-semibold tracking-tight">What’s next<br/>on your list?</h1>
        <p className="text-lg max-w-sm my-6">Sort tasks by deadline, separate work from personal plans and keep completed items in reach.</p>
        <Link className="inline-block bg-[#165946] text-white px-6 py-3 rounded-lg" to="/auth?form=register">Create an account →</Link>
      </section>
      <section className="min-w-0 bg-white rounded-2xl p-6 sm:p-10 shadow-xl shadow-black/5">
        <div className="flex justify-between"><h2 className="font-bold text-xl">Today</h2><span aria-live="polite">{complete} of {tasks.length} done</span></div>
        <progress aria-label="Tasks completed" className="w-full h-2 accent-emerald-700 mb-5" max={tasks.length} value={complete}/>
        {tasks.map((task,i) => <label key={i} className="flex items-center gap-3 py-4 border-b border-gray-200 cursor-pointer">
          <input type="checkbox" className="size-5 accent-emerald-700 shrink-0" checked={task.done} onChange={() => setTasks(tasks.map(t => t === task ? {...t,done:!t.done} : t))}/>
          <span className={'break-all ' + (task.done ? 'line-through text-gray-500' : '')}>{task.title}</span></label>)}
        <form onSubmit={add} className="flex gap-2 mt-5"><input required name="task" maxLength={100} aria-label="New task" placeholder="Try adding a task" className="min-w-0 flex-1 border rounded-lg p-2"/><button className="px-4 rounded-lg bg-emerald-100 cursor-pointer">Add</button></form>
        <p className="text-sm text-gray-600 mt-4">Practice list · Resets when you leave this page.</p>
      </section>
    </main>
  </div>
}
