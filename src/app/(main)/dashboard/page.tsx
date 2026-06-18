'use client'

import type {Project} from "@/features/project/types";
import {
    Bug,
    Calendar, ChartColumn, ChartPie,
    CheckCircle2,
    ChevronRight, CircleCheck,
    Code2,
    Folder,
    ListCheck,
    Play,
    Plus,
    Rocket,
    Search, TriangleAlert
} from "lucide-react";
import {useState} from "react";
import {ProjectCard} from "@/features/project/components/project-card";
import {Dashboard} from "@/features/dashboard/types";
import {DashboardCard} from "@/features/dashboard/components/dashboard-card";

const MOCK_DASHBOARD_DATA: Dashboard=
{
    allProjectCnt: 100,
    activeProjectCnt: 50,
    allTaskCnt: 200,
    CompleteTaskCnt: 150,
    todayFinishTaskCnt: 10,
    delayTaskCnt: 5,
    weeklyFinishTaskCnt: 20,
    CompletePercentage: 75
}



const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        name: 'DevLog',
        description: '개발자 협업 및 작업 관리를 위한 올인원 플랫폼 개발 프로젝트',
        status: 'ACTIVE',
        progress: 76,
        totalTasks: 128,
        completedTasks: 76,
        inProgressTasks: 34,
        dueDate: '2025. 06. 30',
        dDay: 24,
        icon: Folder,
        iconColor: 'text-blue-600',
        iconBg: 'bg-blue-50',
    },
    {
        id: '2',
        name: 'Portfolio API',
        description: '포트폴리오 서비스의 백엔드 API 개발 프로젝트',
        status: 'ACTIVE',
        progress: 54,
        totalTasks: 64,
        completedTasks: 35,
        inProgressTasks: 29,
        dueDate: '2025. 07. 15',
        dDay: 39,
        icon: Code2,
        iconColor: 'text-violet-600',
        iconBg: 'bg-violet-50',
    },
    {
        id: '3',
        name: 'Study Tracker',
        description: '학습 습관 추적 및 분석 웹 앱 개발 프로젝트',
        status: 'ACTIVE',
        progress: 32,
        totalTasks: 45,
        completedTasks: 14,
        inProgressTasks: 31,
        dueDate: '2025. 07. 31',
        dDay: 55,
        icon: Calendar,
        iconColor: 'text-amber-600',
        iconBg: 'bg-amber-50',
    },
    {
        id: '4',
        name: 'Team Wiki',
        description: '팀 지식 공유를 위한 위키 시스템 구축 프로젝트',
        status: 'COMPLETED',
        progress: 100,
        totalTasks: 28,
        completedTasks: 28,
        inProgressTasks: 0,
        dueDate: '2025. 05. 20',
        icon: CheckCircle2,
        iconColor: 'text-green-600',
        iconBg: 'bg-green-50',
    },
    {
        id: '5',
        name: 'Bug Tracker',
        description: '버그 리포트 및 추적 시스템 개선 프로젝트',
        status: 'COMPLETED',
        progress: 100,
        totalTasks: 36,
        completedTasks: 36,
        inProgressTasks: 0,
        dueDate: '2025. 05. 05',
        icon: Bug,
        iconColor: 'text-red-500',
        iconBg: 'bg-red-50',
    },
    {
        id: '6',
        name: 'Landing Page',
        description: '신규 서비스 론칭을 위한 랜딩 페이지 제작',
        status: 'COMPLETED',
        progress: 100,
        totalTasks: 18,
        completedTasks: 18,
        inProgressTasks: 0,
        dueDate: '2025. 04. 18',
        icon: Rocket,
        iconColor: 'text-indigo-600',
        iconBg: 'bg-indigo-50',
    },
];

const STATUS_OPTIONS = [
    { value: 'all', label: '전체 상태' },
    { value: 'ACTIVE', label: '진행 중' },
    { value: 'COMPLETED', label: '완료' },
];

export default function DashboardPage() {
    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="mt-1 text-sm text-slate-500">오늘의 작업 현황을 확인하세요.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                <DashboardCard name={"전체 프로젝트"} data={12} icon={Folder} iconBg={"bg-blue-50"} iconColor={"text-blue-600"}/>
                <DashboardCard name={"진행 중인 프로젝트"} data={12} icon={Play} iconBg={"bg-green-50"} iconColor={"text-green-600"}/>
                <DashboardCard name={"전체 작업"} data={12} icon={ListCheck} iconBg={"bg-purple-50"} iconColor={"text-purple-600"}/>
                <DashboardCard name={"완료 작업"} data={12} icon={CircleCheck} iconBg={"bg-green-50"} iconColor={"text-green-600"}/>
                <DashboardCard name={"오늘 마감 작업"} data={12} icon={Calendar} iconBg={"bg-yellow-50"} iconColor={"text-yellow-600"}/>
                <DashboardCard name={"지연 작업"} data={12} icon={TriangleAlert} iconBg={"bg-red-50"} iconColor={"text-red-600"}/>
                <DashboardCard name={"주간 완료 작업"} data={12} icon={ChartColumn} iconBg={"bg-blue-50"} iconColor={"text-blue-600"}/>
                <DashboardCard name={"완료율"} data={59} icon={ChartPie} iconBg={"bg-purple-50"} iconColor={"text-purple-600"}/>
            </div>
        </div>
    );
}


// export default function Dashboard() {
//     return (
//         <div>Dashboard</div>
//     )
// }