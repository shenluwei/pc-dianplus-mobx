import { Http } from '@dianplusjs/utils';

const { post } = Http;

export default class APIManager {
  static getPage = post('/rs/dataconfig/smartxalloccat/get_page');

  static add = post('/rs/dataconfig/smartxalloccat/add');

  static modify = post('/rs/dataconfig/smartxalloccat/modify');

  static modifyStatue = post('/rs/dataconfig/smartxalloccat/modify_by_query');

  static getById = post('/rs/dataconfig/smartxalloccat/get_dto_by_id');

  static remove = post('/rs/dataconfig/smartxalloccat/remove');

  static getItems = post('/rs/dataconfig/smartxalloccatitems/get_list');

  static saveItems = post('/rs/dataconfig/smartxalloccatitems/batch_save');
}
