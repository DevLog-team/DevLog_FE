import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Select } from './index';

const meta: Meta<typeof Select> = {
    title: 'UI/Select',
    component: Select,
    tags: ['autodocs'],
    argTypes: {
        disabled: { control: 'boolean', description: '비활성화 상태' },
    },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
    render: (args) => (
        <Select {...args}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="COMPLETED">COMPLETED</option>
        </Select>
    ),
};

export const WithPlaceholder: Story = {
    render: (args) => (
        <Select {...args} defaultValue="">
            <option value="" disabled>상태를 선택하세요</option>
            <option value="ACTIVE">진행 중</option>
            <option value="COMPLETED">완료</option>
        </Select>
    ),
};

export const Disabled: Story = {
    args: { disabled: true },
    render: (args) => (
        <Select {...args}>
            <option value="ACTIVE">ACTIVE</option>
        </Select>
    ),
};