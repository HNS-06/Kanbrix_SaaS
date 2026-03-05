import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { Plus, MoreHorizontal, AlertCircle } from 'lucide-react';

interface Task {
    id: string;
    title: string;
    priority: 'low' | 'medium' | 'high';
    assignee: string;
    label: string;
    number: number;
}

interface Column {
    id: string;
    title: string;
    color: string;
    tasks: Task[];
}

const priorityConfig = {
    low: { label: 'Low', color: '#64748b' },
    medium: { label: 'Medium', color: '#f59e0b' },
    high: { label: 'High', color: '#ef4444' },
};

const initColumns: Record<string, Column> = {
    backlog: {
        id: 'backlog', title: 'Backlog', color: '#64748b', tasks: [
            { id: 't1', title: 'Set up CI/CD pipeline with GitHub Actions', priority: 'high', assignee: 'JD', label: 'DevOps', number: 51 },
            { id: 't2', title: 'Write API documentation for v2 endpoints', priority: 'low', assignee: 'SK', label: 'Docs', number: 52 },
            { id: 't3', title: 'Implement dark mode persistence in cookies', priority: 'low', assignee: 'AM', label: 'Frontend', number: 53 },
        ]
    },
    todo: {
        id: 'todo', title: 'Todo', color: '#94a3b8', tasks: [
            { id: 't4', title: 'Design onboarding flow for new users', priority: 'medium', assignee: 'JD', label: 'UX', number: 44 },
            { id: 't5', title: 'Add rate limiting to public API routes', priority: 'high', assignee: 'SK', label: 'Backend', number: 45 },
        ]
    },
    in_progress: {
        id: 'in_progress', title: 'In Progress', color: '#6366f1', tasks: [
            { id: 't6', title: 'Dashboard analytics — phase 2 charts', priority: 'high', assignee: 'JD', label: 'Frontend', number: 39 },
            { id: 't7', title: 'Integrate Stripe billing webhooks', priority: 'high', assignee: 'AM', label: 'Backend', number: 40 },
            { id: 't8', title: 'Mobile responsive layout fixes', priority: 'medium', assignee: 'SK', label: 'Frontend', number: 41 },
        ]
    },
    review: {
        id: 'review', title: 'Review', color: '#8b5cf6', tasks: [
            { id: 't9', title: 'Update user profile settings page', priority: 'medium', assignee: 'AM', label: 'UX', number: 37 },
            { id: 't10', title: 'Fix authentication edge case on mobile', priority: 'high', assignee: 'JD', label: 'Backend', number: 38 },
        ]
    },
    done: {
        id: 'done', title: 'Done', color: '#22c55e', tasks: [
            { id: 't11', title: 'Implement JWT refresh token rotation', priority: 'high', assignee: 'SK', label: 'Backend', number: 36 },
            { id: 't12', title: 'Set up Prisma migrations and seed script', priority: 'medium', assignee: 'JD', label: 'DevOps', number: 35 },
        ]
    },
};

const colOrder = ['backlog', 'todo', 'in_progress', 'review', 'done'];

export const Kanban = () => {
    const [columns, setColumns] = useState(initColumns);

    const onDragEnd = (result: DropResult) => {
        const { source, destination } = result;
        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;

        const srcCol = columns[source.droppableId];
        const dstCol = columns[destination.droppableId];
        const srcTasks = [...srcCol.tasks];
        const [moved] = srcTasks.splice(source.index, 1);

        if (source.droppableId === destination.droppableId) {
            srcTasks.splice(destination.index, 0, moved);
            setColumns(prev => ({ ...prev, [source.droppableId]: { ...srcCol, tasks: srcTasks } }));
        } else {
            const dstTasks = [...dstCol.tasks];
            dstTasks.splice(destination.index, 0, moved);
            setColumns(prev => ({
                ...prev,
                [source.droppableId]: { ...srcCol, tasks: srcTasks },
                [destination.droppableId]: { ...dstCol, tasks: dstTasks },
            }));
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-120px)] space-y-6">
            <div className="flex items-center justify-between flex-shrink-0">
                <div>
                    <h1 className="text-xl font-bold text-slate-100 tracking-tight">Board</h1>
                    <p className="text-[13px] text-slate-400 mt-0.5">Sprint 4 · Mar 1 – Mar 14</p>
                </div>
                <button className="btn-primary">
                    <Plus size={14} />
                    Add Issue
                </button>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex gap-4 overflow-x-auto overflow-y-hidden pb-4 flex-1">
                    {colOrder.map((colId) => {
                        const col = columns[colId];
                        return (
                            <div
                                key={col.id}
                                className="flex-shrink-0 w-[280px] flex flex-col rounded-2xl"
                                style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.06)' }}
                            >
                                {/* Column header */}
                                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05]">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: col.color }} />
                                        <span className="text-[13px] font-semibold text-slate-300">{col.title}</span>
                                        <span
                                            className="text-[11px] font-bold px-1.5 py-0.5 rounded-md ml-1"
                                            style={{ background: 'rgba(255,255,255,0.06)', color: '#64748b' }}
                                        >
                                            {col.tasks.length}
                                        </span>
                                    </div>
                                    <button className="w-6 h-6 flex items-center justify-center rounded-md text-slate-500 hover:text-slate-200 hover:bg-white/[0.06] transition-colors">
                                        <Plus size={13} />
                                    </button>
                                </div>

                                {/* Droppable tasks */}
                                <Droppable droppableId={col.id}>
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                            className="flex-1 p-2 space-y-2 min-h-[60px] overflow-y-auto"
                                            style={{
                                                background: snapshot.isDraggingOver ? 'rgba(99,102,241,0.05)' : 'transparent',
                                                transition: 'background 0.2s ease',
                                            }}
                                        >
                                            {col.tasks.map((task, index) => (
                                                <Draggable key={task.id} draggableId={task.id} index={index}>
                                                    {(prov, snap) => (
                                                        <div
                                                            ref={prov.innerRef}
                                                            {...prov.draggableProps}
                                                            {...prov.dragHandleProps}
                                                            style={{
                                                                ...prov.draggableProps.style,
                                                                cursor: 'grab',
                                                                opacity: snap.isDragging ? 0.85 : 1,
                                                                transform: snap.isDragging
                                                                    ? `${prov.draggableProps.style?.transform} rotate(2deg)`
                                                                    : prov.draggableProps.style?.transform,
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    background: snap.isDragging ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.04)',
                                                                    border: '1px solid rgba(255,255,255,0.08)',
                                                                    borderRadius: 12,
                                                                    padding: '10px 12px',
                                                                    transition: 'background 0.15s ease',
                                                                }}
                                                            >
                                                                {/* Label */}
                                                                <div className="flex items-center justify-between mb-2">
                                                                    <span
                                                                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                                                        style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc' }}
                                                                    >
                                                                        {task.label}
                                                                    </span>
                                                                    <button className="text-slate-600 hover:text-slate-400 transition-colors">
                                                                        <MoreHorizontal size={13} />
                                                                    </button>
                                                                </div>

                                                                {/* Title */}
                                                                <p className="text-[13px] text-slate-200 font-medium leading-snug mb-3">{task.title}</p>

                                                                {/* Footer */}
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-[11px] text-slate-500 font-mono">NEX-{task.number}</span>
                                                                    <div className="flex items-center gap-2">
                                                                        <span
                                                                            className="flex items-center gap-1 text-[11px] font-medium"
                                                                            style={{ color: priorityConfig[task.priority].color }}
                                                                        >
                                                                            <AlertCircle size={10} />
                                                                            {priorityConfig[task.priority].label}
                                                                        </span>
                                                                        <div
                                                                            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                                                                            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                                                                        >
                                                                            {task.assignee}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>

                                {/* Add issue footer */}
                                <div className="px-2 pb-2">
                                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] text-slate-500 hover:text-slate-300 hover:bg-white/[0.04] transition-colors">
                                        <Plus size={12} />
                                        Add issue
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </DragDropContext>
        </div>
    );
};
