import { HashRouter as Router, Route } from 'react-router-dom';
import React, { FC } from 'react';
import MainController from './controller/main';
import EditController from './controller/edit';
import { batch } from './auth';
// 批量注册权限
batch();
const Index: FC = () => {
  return (
    <Router>
      <div>
        <Route path="/" exact component={MainController} />
        <Route path="/edit/:id" exact component={EditController} />
      </div>
    </Router>
  );
};

export default Index;
