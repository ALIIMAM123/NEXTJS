import React from 'react'

const TodosComponent = async() => {
    const response =   await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const todos = await response.json();
    console.log(todos)

  return (
    <div className="todos-container">
        {todos.map((item) => (
            <div className="todo-wrapper-card" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
            </div>
        ))}
        </div>
  )
}

export default TodosComponent