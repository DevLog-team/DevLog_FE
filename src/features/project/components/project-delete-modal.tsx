'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { Button } from '@ds/components/button';
import { Modal } from '@ds/components/modal';
import { deleteProject } from '@/features/project/api';

interface Props {
    projectId: number;
    projectName: string;
    onClose: () => void;
}

export function ProjectDeleteModal({ projectId, projectName, onClose }: Props) {
    const queryClient = useQueryClient();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        await deleteProject(projectId);
        await queryClient.invalidateQueries({ queryKey: ['projects'] });
        onClose();
    };

    return (
        <Modal onClose={onClose} size="sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50">
                <Trash2 className="h-5 w-5 text-red-500" />
            </div>
            <h2 className="mb-1 text-base font-bold text-slate-900">프로젝트 삭제</h2>
            <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-700">'{projectName}'</span> 프로젝트를 정말 삭제하시겠습니까?
            </p>
            <p className="mt-1 text-sm text-slate-400">삭제된 프로젝트는 복구할 수 없습니다.</p>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" type="button" onClick={onClose} disabled={isDeleting}>
                    취소
                </Button>
                <Button variant="destructive" type="button" onClick={handleDelete} disabled={isDeleting}>
                    {isDeleting ? '삭제 중...' : '삭제'}
                </Button>
            </div>
        </Modal>
    );
}