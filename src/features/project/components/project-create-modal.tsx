'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, ChevronDown, Calendar } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { createProject } from '@/features/project/api';

const schema = z.object({
    name: z.string().min(1, '프로젝트명을 입력하세요'),
    description: z.string().max(500).optional(),
    status: z.enum(['ACTIVE', 'COMPLETED']),
    startDate: z.string().min(1, '시작일을 선택하세요'),
    endDate: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
    onClose: () => void;
}

export function ProjectCreateModal({ onClose }: Props) {
    const queryClient = useQueryClient();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { status: 'ACTIVE', description: '' },
    });

    const description = watch('description') ?? '';
    const status = watch('status');

    const onSubmit = async (data: FormValues) => {
        await createProject({
            title: data.name,
            description: data.description,
            status: data.status,
            startDate: data.startDate,
            endDate: data.endDate || undefined,
        });
        await queryClient.invalidateQueries({ queryKey: ['projects'] });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/30" onClick={onClose} />
            <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-5 flex items-start justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">프로젝트 생성</h2>
                        <p className="mt-0.5 text-sm text-slate-500">새로운 프로젝트를 생성하여 작업을 관리해보세요.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">
                            프로젝트명 <span className="text-red-500">*</span>
                        </label>
                        <input
                            {...register('name')}
                            placeholder="프로젝트명을 입력하세요"
                            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                        />
                        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">설명</label>
                        <div className="relative">
                            <textarea
                                {...register('description')}
                                placeholder="프로젝트 설명을 입력하세요"
                                maxLength={500}
                                rows={4}
                                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 pb-7 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            />
                            <span className="absolute bottom-2.5 right-3 text-xs text-slate-400">
                                {description.length} / 500
                            </span>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">
                            상태 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <span
                                className={`pointer-events-none absolute left-3.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${
                                    status === 'ACTIVE' ? 'bg-green-500' : 'bg-slate-400'
                                }`}
                            />
                            <select
                                {...register('status')}
                                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-8 pr-9 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            >
                                <option value="ACTIVE">ACTIVE</option>
                                <option value="COMPLETED">COMPLETED</option>
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700">
                                시작일 <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    {...register('startDate')}
                                    type="date"
                                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
                                />
                                <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            </div>
                            {errors.startDate && (
                                <p className="text-xs text-red-500">{errors.startDate.message}</p>
                            )}
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700">종료 예정일</label>
                            <div className="relative">
                                <input
                                    {...register('endDate')}
                                    type="date"
                                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
                                />
                                <Calendar className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-slate-400">종료일을 설정하면 일정 관리에 도움이 됩니다.</p>

                    <div className="flex justify-end gap-3 pt-1">
                        <Button variant="outline" type="button" onClick={onClose}>
                            취소
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? '생성 중...' : '생성'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
