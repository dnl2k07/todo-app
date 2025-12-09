import { useState, useEffect } from 'react'

const STORAGE_KEY = 'todos-app'

function App() {
  const [filter, setFilter] = useState('all')

  const [todos, setTodos] = useState(()=>{
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.log(`Hiba a localstorage írásakor: ${error}`);
      return [] 
    }
  })

  const [text, setText] = useState("")

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch (error) {
      console.log(`Hiba a localstorage írásakor: ${error}`);
    }
  }, [todos])

  // const toogleTodo = (id) => {
  //   setTodos((prev)=> {
  //     prev.map((prevTodo)=>{
  //       let newTodo
  //       if (prevTodo.id===id) {
  //         newTodo.id = prevTodo.id,
  //         newTodo.text = prevTodo.text,
  //         newTodo.isChecked = !prevTodo.isChecked
  //       }
  //       else{
  //         newTodo = prevTodo
  //       }
  //       return newTodo
  //     })
  //   })
  // }

  const toogleTodo = (id) => {
    setTodos((prev)=>
      prev.map((prevTodo)=>
          prevTodo.id===id
            ? {...prevTodo, isChecked: !prevTodo.isChecked}:prevTodo
      )
    )
  }

  const addTodo = () => {
    //{ id: 5, text: 'dfhthrhhtdr', isChecked: false}
    const todoText = text.trim()
    if (!todoText) {
      return
    }
    const newTodo = {
      id: crypto.randomUUID(),
      text: todoText,
      isChecked: false,
      createAt: Date.now()
    }

    setTodos((prev)=> [newTodo, ...prev])
    setText('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      addTodo()
    }
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((prevTodo) => !prevTodo.isChecked))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter==='active') return !todo.isChecked
    if (filter==='done') return todo.isChecked
    return true
  })

  const activeCount = todos.filter((todo)=> !todo.isChecked).length

  return (
    <div className='app-root'>
      <div className='todo-card'>
        <header>
          <h1>Teendőlista</h1>
          <p>Egyszerű ToDo APP</p>
        </header>
        <div className='input-row'>
            <input onChange={(event)=>setText(event.target.value)} value={text} type="text" placeholder='Új feladat kozzáadása...' onKeyDown={handleKeyDown}/>
            <button onClick={addTodo} type="button">Hozzáad</button>
        </div>

        {todos.length > 0 ? (
          <>
            <div className='toolbar'>
            <div className='filter'>
                <button type="button" onClick={()=> setFilter('all')} className={filter==='all'?'black':''}>Mind</button>
                <button type="button" onClick={()=> setFilter('active')} className={filter==='active'?'black':''}>Aktív</button>
                <button type="button" onClick={()=> setFilter('done')} className={filter==='done'?'black':''}>Kész</button>
            </div>
            <button onClick={clearCompleted} type="button" className='clear-btn' disabled={todos.every((todo)=>!todo.isChecked)}>Kész feladat törlése</button>
        </div>
        <ul className='todo-list'>
          {filteredTodos.map((todo)=>{
            return <li key={todo.id} className={todo.isChecked?'completed':''}>
              <label htmlFor="">
                <input type="checkbox" checked={todo.isChecked} onChange={()=>toogleTodo(todo.id)}/>
                <span className='todo-text'>{todo.text}</span>
              </label>
              <button type="button" className='delete-btn' onClick={() => deleteTodo(todo.id)}>X</button>
            </li>
          })}
        </ul>
        <footer>
          <span>{activeCount} feladat van hátra</span>
        </footer>
          </>
        ) : (
          <>
            <p className='empty-state'>Még nincs teendőd, Írj be valamit és add hozzá a <strong>Hozzáad</strong> gombbal.</p>
          </>
        )}
      </div>
    </div>
  )
}
export default App
