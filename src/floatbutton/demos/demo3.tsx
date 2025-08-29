import React from 'react';
import { FloatButton, Icon } from 'cube';

export default () => (
  <FloatButton.Group>
    <FloatButton shape="circle" icon={<Icon name="icon_play" />} />
    <FloatButton shape="square" icon={<Icon name="icon_share" />} style={{ marginLeft: 16 }} />
  </FloatButton.Group>
); 