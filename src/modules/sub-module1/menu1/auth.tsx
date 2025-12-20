import { AuthComponent } from '@dianplusjs/dp-components';

export const MenuId = (window as any).currentmenu;

// 按钮功能编码
export const ACTION_CODE = {
  ADD_HAND: '1',
};

// 权限配置
const authConfig = {
  menuId: MenuId, // 子菜单编码
  sysCode: 'demo', // 系统编码
  functions: [
    {
      functionId: ACTION_CODE.ADD_HAND,
      functionName: '新增', // 功能名称
      groupName: '', // 分组名，一般按照子菜单分组
    },
  ],
};

// 批量注册
export function batch() {
  return AuthComponent.batch(authConfig);
}
