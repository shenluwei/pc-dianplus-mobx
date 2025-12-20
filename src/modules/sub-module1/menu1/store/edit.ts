import { observable, action } from 'mobx';
import { message } from 'antd';
import APIManager from '../api/api-manager';
import { EditStoreType } from '../type';

export default class EditStore implements EditStoreType {
  @observable billData: any;

  @observable items: any[] = [];

  @observable isLoading = false;

  @observable listData: any[] = [];

  @observable pagination = {
    currentPage: 1,
    showCount: 10,
    totalResult: 0,
    totalPage: 0,
  };

  @observable queryParams: Record<string, any> = {};

  @action getItems = (params: Record<string, any>) => {
    this.isLoading = true;
    APIManager.getItems(params)
      .then((res) => {
        this.queryParams = params;
        this.items = res.resultObject || [];
      })
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action getById = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.getById(params)
      .then(() => {})
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action saveItems = (params: Record<string, any>) => {
    this.isLoading = true;
    return APIManager.saveItems(params)
      .then(() => {})
      .catch((err) => {
        message.error(err.toString());
      })
      .finally(() => {
        this.isLoading = false;
      });
  };

  @action setItems = (params: any[]) => {
    this.items = params;
  };
}
