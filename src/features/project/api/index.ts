import apiClient from '@/lib/api/client';

interface CreateProjectRequest {
    title: string;
    description?: string;
    status: 'ACTIVE' | 'COMPLETED';
    startDate: string;
    endDate?: string;
}

interface CreateProjectResponse {
    status: string;
    body: { projectId: number };
    timestamp: string;
}

export async function createProject(data: CreateProjectRequest): Promise<CreateProjectResponse> {
    const response = await apiClient.post('/api/project', data);
    return response.data;
}
