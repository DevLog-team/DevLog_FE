import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './index';

const meta: Meta<typeof FormField> = {
    title: 'UI/FormField',
    component: FormField,
    tags: ['autodocs'],
    argTypes: {
        label: { control: 'text', description: '필드 라벨' },
        required: { control: 'boolean', description: '필수 여부 (*)' },
        errorMessage: { control: 'text', description: '에러 메시지' },
        htmlFor: { control: 'text', description: 'input id와 연결' },
    },
};

export default meta;
type Story = StoryObj<typeof FormField>;

const inputClass =
    'h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10';

export const Default: Story = {
    args: { label: '프로젝트명', htmlFor: 'name' },
    render: (args) => (
        <FormField {...args}>
            <input id="name" placeholder="입력하세요" className={inputClass} />
        </FormField>
    ),
};

export const Required: Story = {
    args: { label: '프로젝트명', htmlFor: 'name', required: true },
    render: (args) => (
        <FormField {...args}>
            <input id="name" placeholder="입력하세요" className={inputClass} />
        </FormField>
    ),
};

export const WithError: Story = {
    args: { label: '프로젝트명', htmlFor: 'name', required: true, errorMessage: '프로젝트명을 입력하세요' },
    render: (args) => (
        <FormField {...args}>
            <input id="name" placeholder="입력하세요" className={inputClass} />
        </FormField>
    ),
};