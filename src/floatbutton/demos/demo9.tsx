import React from 'react';
import { FloatButton, Icon } from 'cube';

export default () => (
  <>
    <div style={{ height: 1000 }}>
      <p>滚动页面，右下角出现回到顶部按钮</p>
    </div>
    <FloatButton.BackTop />
  </>
); 