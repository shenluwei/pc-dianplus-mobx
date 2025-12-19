import { App, AsyncComponent, Menu } from '@dianplusjs/dp-components';
import '@dianplusjs/dp-components/dist/esm/styles/antd-reset-global.less';

const { render, m, page } = App;

const pages = [
  // 菜单
  ...m('20', [
    // 模块1
    ['2010', AsyncComponent(() => import('./modules/m1/hooks-demo'))], // 页面ID: '1010'
  ]),
];

// 在渲染菜单前处理国际化
render({
  pages,
  getDefaultPage: () => {
    // 默认返回模块1的页面1010
    return page('20', '2010');
  },
  // eslint-disable-next-line no-underscore-dangle
  componentFolder: (window as any)._path,
  domRender: (content) => {
    // 使antd组件支持国际化
    return Menu.render(content, {
      allowAppDownLoad: false,
      type: 'default',
      i18nOpen: true,
      i18nOptions: {
        defaultLocale: 'zh_CN',
        sysCode: 'smartx',
      },
    });
  },
  beforeRender: (moduleId, menuId, options) => {
    console.log('beforeRender called', moduleId, menuId, options);
  },
});
