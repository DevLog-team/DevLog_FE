import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Badge } from './index';

const meta: Meta<typeof Badge> = {
    title: 'UI/Badge',
    component: Badge,
    tags: ['autodocs'],
    args: { children: 'ACTIVE' },
    argTypes: {
        variant: {
            control: 'select',
            options: ['active', 'completed', 'default'],
            description: 'active: 초록 / completed: 청록 / default: 회색',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Active: Story = { args: { variant: 'active', children: 'ACTIVE' } };
export const Completed: Story = { args: { variant: 'completed', children: 'COMPLETED' } };
export const Default: Story = { args: { variant: 'default', children: 'DRAFT' } };

export const AllVariants: Story = {
    name: '전체 변형',
    render: () => (
        <div className="flex gap-2">
            <Badge variant="active">ACTIVE</Badge>
            <Badge variant="completed">COMPLETED</Badge>
            <Badge variant="default">DRAFT</Badge>
        </div>
    ),
};