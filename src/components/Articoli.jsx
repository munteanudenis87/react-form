import { useState } from "react";

export default function Articoli() {
    const [newTasks, setNewTasks] = useState('');

    const [newTask , setNewTask] = useState([
        "Gran Carnevalone 2026",
        "Gran festa pokemon",
        "Olympic Winter Games"
    ]);

    function addTask(event) {
        event.preventDefault();
        setNewTask([...newTask, newTasks]);
        setNewTasks('');
    }
    function removeTask(index) {
        const newTaskList = newTask.filter((element, i) => {
            return index !== i;
        })
        setNewTask(newTaskList);
    }
    return (
        <section className="tasks">
            <h2>React Blog Form</h2>
            <ul>
                {newTask.map((singleTask, indice) => (
                    <li className="task"
                    key={indice}
                    >
                        {singleTask}
                        <button className="cancel-btn"
                            onClick={() => { removeTask(indice) }}>Cancel</button>
                    </li>
                ))}
            </ul>
            <form onSubmit={addTask}>
                <input
                    type="text"
                    value={newTasks}
                    onChange={event => {
                        setNewTasks(event.target.value);
                    }} 
                />
                <button className="add-btn" type="submit">
                    Add
                </button>
            </form>
        </section>
    )
}