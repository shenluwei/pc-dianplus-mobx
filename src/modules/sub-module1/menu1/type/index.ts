import { Pagination } from '@dianplusjs/dp-components';

export interface MainStoreType {
  isLoading: boolean;
  listData: Array<any>;
  pagination: Pagination;
  queryParams: Record<string, any>;
  getPage: (params: Record<string, any>) => void;
  add: (params: Record<string, any>) => any;
  remove: (params: Record<string, any>) => any;
  modify: (params: Record<string, any>) => any;
}

export interface EditStoreType {
  isLoading: boolean;
  billData: any;
  items: any[];
  getItems: (params: Record<string, any>) => void;
  getById: (params: Record<string, any>) => void;
  saveItems: (params: Record<string, any>) => void;
  setItems: (items: any[]) => void;
}
