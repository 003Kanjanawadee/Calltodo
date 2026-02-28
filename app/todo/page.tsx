"use client"

import { useEffect, useState } from "react"

interface TodoType {
  id: number
  title: string
  completed: boolean
}

const Todo = () => {
  const [todos, setTodos] = useState<TodoType[]>([])

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos")
      const data = await res.json()
      setTodos(data.slice(0, 5)) // เอาแค่ 5 ตัวแรกให้เหมือนในสไลด์
    }

    fetchTodos()
  }, [])

  return (
    <>
      <h1 className="text-2xl font-bold text-purple-600">
        Fetch From API
      </h1>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Page() {
  return (
    <>
      <Todo />
    </>
  )
}