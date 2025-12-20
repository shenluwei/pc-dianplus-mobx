import { observable, action } from 'mobx';
import { message } from 'antd';
import { T } from '@dianplusjs/utils';
import APIManager from '../api/api-manager';
import { MainStoreType } from '../type';

export default class MainStore implements MainStoreType {
  @observable isLoading = false;

  @observable listData: any[] = [];

  @observable pagination = {
    currentPage: 1,
    showCount: 10,
    totalResult: 0,
    totalPage: 0,
  };

  @observable queryParams: Record<string, any> = {};

  @action getPage = (params: Record<string, any>) => {
    this.isLoading = true;
    APIManager.getPage(params)
      .then((res) => {
        this.queryParams = params;
        const { results, pagination } = res.resultObject || {};
        this.listData = results;
        this.pagination = pagination;
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action add = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.add(params)
      .then(() => {
        this.getPage(this.queryParams);
        message.success(T('新增成功'));
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action modify = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.modify(params)
      .then(() => {
        this.getPage(this.queryParams);
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action remove = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.remove(params)
      .then(() => {
        this.getPage(this.queryParams);
        message.success(T('删除成功'));
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };
}
