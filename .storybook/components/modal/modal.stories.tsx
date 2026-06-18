import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Modal } from './index';
import { Button } from '@ds/components/button';

const meta: Meta<typeof Modal> = {
    title: 'UI/Modal',
    component: Modal,
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md'],
            description: '모달 너비 (sm: 384px, md: 448px)',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
    args: { size: 'md', onClose: () => {} },
    render: (args) => (
        <Modal {...args}>
            <h2 className="mb-1 text-base font-bold text-slate-900">모달 제목</h2>
            <p className="text-sm text-slate-500">모달 내용이 들어갑니다.</p>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={args.onClose}>취소</Button>
                <Button>확인</Button>
            </div>
        </Modal>
    ),
};

export const Small: Story = {
    args: { size: 'sm', onClose: () => {} },
    render: (args) => (
        <Modal {...args}>
            <h2 className="mb-1 text-base font-bold text-slate-900">삭제 확인</h2>
            <p className="text-sm text-slate-500">정말 삭제하시겠습니까?</p>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={args.onClose}>취소</Button>
                <Button variant="destructive">삭제</Button>
            </div>
        </Modal>
    ),
};