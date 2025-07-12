import type { GridSortDirection } from '@mui/x-data-grid';

export interface MessageResponse {
    message: string;
}

export interface BaseEntityFields {
    id: string;
    createdAt: Date;
    createdBy: string;
    updatedAt: Date;
    updatedBy: string;
    deletedAt: Date | null;
    deletedBy: string | null;
    isDeleted: boolean;
}

export interface GeneralDeleteInputModel {
    ids: string[];
}

export interface DefaultQueryParams {
    page: number;
    pageSize: number;
    sortBy: string;
    sortDir: GridSortDirection;
    searchTerm?: string;
    select?: string;
    isDeleted?: boolean;
}

export interface GeneralResponse<T> {
    data: T[];
    count: number;
}
