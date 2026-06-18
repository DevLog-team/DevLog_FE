import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SearchInput } from './index';

const meta: Meta<typeof SearchInput> = {
    title: 'UI/SearchInput',
    component: SearchInput,
    tags: ['autodocs'],
    argTypes: {
        placeholder: { control: 'text', description: '플레이스홀더' },
        disabled: { control: 'boolean', description: '비활성화 상태' },
    },
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
    args: { placeholder: '검색어를 입력하세요' },
};

export const WithValue: Story = {
    args: { placeholder: '프로젝트 검색', defaultValue: 'DevLog' },
};

export const Disabled: Story = {
    args: { placeholder: '검색어를 입력하세요', disabled: true },
};