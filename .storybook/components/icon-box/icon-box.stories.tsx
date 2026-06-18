import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Folder, Code2, BarChart2 } from 'lucide-react';
import { IconBox } from './index';

const meta: Meta<typeof IconBox> = {
    title: 'UI/IconBox',
    component: IconBox,
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'sm: 40px / md: 48px / lg: 56px',
        },
        bg: { control: 'text', description: 'Tailwind 배경 클래스 (예: bg-indigo-50)' },
        color: { control: 'text', description: 'Tailwind 아이콘 색상 클래스 (예: text-indigo-600)' },
    },
};

export default meta;
type Story = StoryObj<typeof IconBox>;

export const Default: Story = {
    args: { icon: Folder, bg: 'bg-indigo-50', color: 'text-indigo-600', size: 'sm' },
};

export const AllSizes: Story = {
    name: '전체 크기',
    render: () => (
        <div className="flex items-end gap-4">
            <IconBox icon={Folder} bg="bg-indigo-50" color="text-indigo-600" size="sm" />
            <IconBox icon={Folder} bg="bg-indigo-50" color="text-indigo-600" size="md" />
            <IconBox icon={Folder} bg="bg-indigo-50" color="text-indigo-600" size="lg" />
        </div>
    ),
};

export const AllColors: Story = {
    name: '색상 예시',
    render: () => (
        <div className="flex gap-3">
            <IconBox icon={Folder} bg="bg-indigo-50" color="text-indigo-600" />
            <IconBox icon={Code2} bg="bg-emerald-50" color="text-emerald-600" />
            <IconBox icon={BarChart2} bg="bg-amber-50" color="text-amber-600" />
        </div>
    ),
};