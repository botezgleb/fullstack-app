import { useState, useEffect } from "react";
import api from "../api/axios";

interface Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;
}

const Tasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [editingTitle, setEditingTitle] = useState('');
    const [editingDescription, setEditingDescription] = useState('');
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

    useEffect(() => {
        getTasks();
    }, []);

    const getTasks = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error: any) {
            setError(error.response.data.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    const addTask = async () => {
        if (!title.trim()) {
            setError("Введите название задачи");
            return;
        }
        try {
            setLoading(true);
            setError(null);
            const response = await api.post('/tasks/add', {title, description});

            const newTask = response.data;
            setTasks(prev => [newTask, ...prev]);

            setTitle('');
            setDescription('');
        } catch (error: any) {
            setError(error.response.data.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    const deleteTask = async (taskId: number) => {
        try {
            setLoading(true);
            setError(null);

            await api.delete(`/tasks/delete/${taskId}`);

            setTasks((prev) => prev.filter(task => task.id !== taskId));
        } catch (error: any) {
            setError(error.response.data.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    const startEditing = (task: Task) => {
        setEditingTaskId(task.id);
        setEditingTitle(task.title);
        setEditingDescription(task.description);
    }

    const cancelEditing = () => {
        setEditingTaskId(null);
        setEditingTitle('');
        setEditingDescription('');
    }

    const updateTask = async (taskId: number) => {
        if (!editingTitle.trim()) {
            setError('Введите название задачи.');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            await api.put(`/tasks/update/${taskId}`, {
                new_title: editingTitle,
                new_description: editingDescription
            });

            setTasks(prev =>
                prev.map(task =>
                    task.id === taskId
                        ? {
                            ...task,
                            title: editingTitle,
                            description: editingDescription
                          }
                        : task
                )
            );
            cancelEditing();
        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const toggleCompleted = async (taskId: number) => {
        try {
            // setLoading(true);
            setError(null);

            await api.patch(`/tasks/${taskId}/toggle`);

            setTasks(prev => 
                prev.map(task => 
                    task.id === taskId
                        ? { ...task, completed: !task.completed }
                        : task
                )
            );

        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="tasks-container">
            <div className="tasks-add-form">
                <h1>Добавьте новую задачу</h1>
                <input 
                    className="tasks-input"
                    type="text" 
                    placeholder="Введите текст задачи" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} 
                />
                <input 
                    className="tasks-input"
                    type="text"
                    placeholder="Введите описание задачи"
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button 
                    className="tasks-button"
                    onClick={addTask} 
                    disabled={loading}
                >
                    Добавить
                </button>
            </div>
            
            {error && (
                <div className="tasks-error">
                    Ошибка: {error}
                </div>
            )}
            
            {loading && (
                <div className="tasks-loading">
                    Загрузка...
                </div>
            )}

            <h1>Ваши задачи</h1>
            
            {tasks.length === 0 && !loading ? (
                <p>Нет задач. Добавьте первую!</p>
            ) : (
                <ul className="tasks-list">
                    {tasks.map(task => (
                        <li 
                            key={task.id} 
                            className="tasks-item" 
                            onClick={() => toggleCompleted(task.id)} 
                            style={{
                                borderColor: task.completed ? '#80ff91ff' : '#ff7d7dff'
                            }}
                        >
                            {editingTaskId === task.id ? (
                                <div className="tasks-edit-form">
                                    <input 
                                        className="tasks-input"
                                        type="text" 
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        disabled={loading}
                                        placeholder="Название задачи"
                                    />
                                    <input 
                                        className="tasks-input"
                                        type="text" 
                                        value={editingDescription}
                                        onChange={(e) => setEditingDescription(e.target.value)}
                                        disabled={loading}
                                        placeholder="Описание задачи"
                                    />
                                    <div className="tasks-edit-actions">
                                        <button 
                                            className="tasks-button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                updateTask(task.id)
                                            }} 
                                            disabled={loading}
                                        >
                                            Сохранить
                                        </button>
                                        <button 
                                            className="tasks-button tasks-button-secondary"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                cancelEditing()}
                                            }
                                            disabled={loading}
                                        >
                                            Отмена
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="task-view">
                                    <h3 className="tasks-title">{task.title}</h3>
                                    <p className="tasks-description">{task.description}</p>
                                    <div className="tasks-actions">
                                        <button 
                                            className="tasks-button tasks-button-danger"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteTask(task.id)
                                            }} 
                                            disabled={loading || editingTaskId !== null}
                                            title="Удалить"
                                        >
                                            🗑️
                                        </button>
                                        <button 
                                            className="tasks-button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                startEditing(task)
                                            }} 
                                            disabled={loading || editingTaskId !== null}
                                            title="Редактировать"
                                        >
                                            ✏️
                                        </button>
                                    </div>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Tasks;