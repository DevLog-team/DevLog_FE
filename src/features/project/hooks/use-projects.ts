import { useQuery } from '@tanstack/react-query';
import { Folder, Code2, Calendar, CheckCircle2, Bug, Rocket } from 'lucide-react';
import { getProjects } from '../api';
import type { Project } from '../types';

const ICONS = [
    { icon: Folder, color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Code2, color: 'text-violet-600', bg: 'bg-violet-50' },
    { icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { icon: Bug, color: 'text-red-500', bg: 'bg-red-50' },
    { icon: Rocket, color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

function calcDDay(endDate: string): number | undefined {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? diff : undefined;
}

interface UseProjectsParams {
    title?: string;
    status?: string;
    page?: number;
    size?: number;
}

export function useProjects({ title, status, page = 0, size = 12 }: UseProjectsParams = {}) {
    const apiStatus = (!status || status === 'all') ? 'ALL' : status as 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';

    return useQuery({
        queryKey: ['projects', { title, status: apiStatus, page, size }],
        queryFn: async () => {
            const res = await getProjects({
                title: title || undefined,
                status: apiStatus,
                page,
                size,
            });

            const projects: Project[] = res.body.content.map((item, i) => {
                const { icon, color, bg } = ICONS[i % ICONS.length];
                return {
                    id: String(item.projectId),
                    name: item.title,
                    description: item.description,
                    status: item.status as 'ACTIVE' | 'COMPLETED',
                    progress: Math.round(item.progressRate * 100),
                    totalTasks: item.totalTaskCount,
                    completedTasks: item.completedTaskCount,
                    inProgressTasks: item.inProgressTaskCount,
                    dueDate: item.endDate,
                    dDay: item.status === 'ACTIVE' ? calcDDay(item.endDate) : undefined,
                    icon,
                    iconColor: color,
                    iconBg: bg,
                };
            });

            return { projects, pageInfo: res.body.pageInfo };
        },
    });
}
