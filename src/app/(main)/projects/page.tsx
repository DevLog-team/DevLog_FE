'use client';

import { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight, Folder } from 'lucide-react';
import { Button } from '@ds/components/button';
import { Select } from '@ds/components/select';
import { SearchInput } from '@ds/components/search-input';
import { ProjectCard } from '@/features/project/components/project-card';
import { ProjectCreateModal } from '@/features/project/components/project-create-modal';
import { ProjectDeleteModal } from '@/features/project/components/project-delete-modal';
import { ProjectEditModal } from '@/features/project/components/project-edit-modal';
import { useProjects } from '@/features/project/hooks/use-projects';
import type { Project } from '@/features/project/types';

const STATUS_OPTIONS = [
    { value: 'all', label: '전체 상태' },
    { value: 'ACTIVE', label: '진행 중' },
    { value: 'COMPLETED', label: '완료' },
];

export default function ProjectsPage() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(12);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
    const [editTargetId, setEditTargetId] = useState<number | null>(null);

    const { data, isLoading, isError } = useProjects({
        title: search || undefined,
        status: statusFilter,
        page,
        size,
    });

    const projects = data?.projects ?? [];
    const pageInfo = data?.pageInfo;

    return (
        <>
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
                <p className="mt-1 text-sm text-slate-500">프로젝트별 작업 현황을 관리하세요</p>
            </div>

            <div className="mb-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <SearchInput
                        type="text"
                        placeholder="프로젝트 검색"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                        className="w-60"
                    />
                    <Select
                        value={statusFilter}
                        onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
                    >
                        {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </Select>
                </div>

                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="h-4 w-4" />
                    프로젝트 생성
                </Button>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-20 text-slate-400">
                    <p className="text-sm">불러오는 중...</p>
                </div>
            ) : isError ? (
                <div className="flex items-center justify-center py-20 text-slate-400">
                    <p className="text-sm">프로젝트를 불러오지 못했습니다.</p>
                </div>
            ) : projects.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onEdit={() => setEditTargetId(Number(project.id))}
                            onDelete={() => setDeleteTarget(project)}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Folder className="mb-3 h-10 w-10" />
                    <p className="text-sm">프로젝트가 없습니다.</p>
                </div>
            )}

            <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                    총 {pageInfo?.totalElements ?? 0}개 프로젝트
                </p>
                <div className="flex items-center gap-2">
                    <button
                        disabled={pageInfo?.isFirst ?? true}
                        onClick={() => setPage((p) => p - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    {Array.from({ length: pageInfo?.totalPages ?? 1 }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i)}
                            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition ${
                                page === i
                                    ? 'bg-indigo-600 text-white'
                                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        disabled={pageInfo?.isLast ?? true}
                        onClick={() => setPage((p) => p + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
                <Select
                    value={size}
                    onChange={(e) => { setSize(Number(e.target.value)); setPage(0); }}
                    className="h-8 w-auto rounded-lg pl-3 text-slate-500"
                >
                    {[6, 12, 24].map((n) => (
                        <option key={n} value={n}>{n}개씩 보기</option>
                    ))}
                </Select>
            </div>
        </div>

        {isModalOpen && <ProjectCreateModal onClose={() => setIsModalOpen(false)} />}
        {editTargetId !== null && (
            <ProjectEditModal
                projectId={editTargetId}
                onClose={() => setEditTargetId(null)}
            />
        )}
        {deleteTarget && (
            <ProjectDeleteModal
                projectId={Number(deleteTarget.id)}
                projectName={deleteTarget.name}
                onClose={() => setDeleteTarget(null)}
            />
        )}
        </>
    );
}