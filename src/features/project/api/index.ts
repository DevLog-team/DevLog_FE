import apiClient from '@/lib/api/client';

export interface ProjectSummary {
    projectId: number;
    title: string;
    description: string;
    status: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
    endDate: string;
    totalTaskCount: number;
    completedTaskCount: number;
    inProgressTaskCount: number;
    progressRate: number;
}

interface PageInfo {
    currentPage: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    isFirst: boolean;
    isLast: boolean;
}

interface GetProjectsParams {
    title?: string;
    status?: 'ALL' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
    page?: number;
    size?: number;
    sort?: string;
}

interface GetProjectsResponse {
    status: string;
    body: {
        content: ProjectSummary[];
        pageInfo: PageInfo;
    };
    timestamp: string;
}

export async function getProjects(params: GetProjectsParams = {}): Promise<GetProjectsResponse> {
    const response = await apiClient.get('/api/projects', { params });
    return response.data;
}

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

export async function deleteProject(projectId: number): Promise<void> {
    await apiClient.delete(`/api/projects/${projectId}`);
}

export interface ProjectDetail {
    projectId: number;
    title: string;
    description: string;
    status: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
    startDate: string;
    endDate: string;
    memberCount: number;
    totalTaskCount: number;
    completedTaskCount: number;
    inProgressTaskCount: number;
    delayedTaskCount: number;
}

export async function getProject(projectId: number): Promise<ProjectDetail> {
    const response = await apiClient.get(`/api/projects/${projectId}`);
    return response.data.body;
}

interface UpdateProjectRequest {
    title: string;
    description?: string;
    status: 'ACTIVE' | 'COMPLETED';
    startDate: string;
    endDate?: string;
}

export async function updateProject(projectId: number, data: UpdateProjectRequest): Promise<void> {
    await apiClient.put(`/api/projects/${projectId}`, data);
}
