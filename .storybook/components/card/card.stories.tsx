import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Card } from './index';

const meta: Meta<typeof Card> = {
    title: 'UI/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['default', 'lg'],
            description: 'default: p-5 rounded-2xl / lg: p-8 rounded-3xl (로그인·회원가입용)',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
    args: { size: 'default' },
    render: (args) => (
        <Card {...args}>
            <h3 className="text-sm font-bold text-slate-900">카드 제목</h3>
            <p className="mt-1 text-xs text-slate-500">카드 내용이 들어갑니다.</p>
        </Card>
    ),
};

export const Large: Story = {
    args: { size: 'lg' },
    render: (args) => (
        <Card {...args}>
            <h3 className="text-lg font-bold text-slate-900">로그인</h3>
            <p className="mt-1 text-sm text-slate-500">계정 정보를 입력하세요.</p>
        </Card>
    ),
};