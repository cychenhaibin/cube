import React from 'react';
import { FloatButton, Icon } from 'cube';

export default () => (
  <FloatButton.Group>
    <FloatButton type="default" icon={<Icon name="icon_ascend" />} />
    <FloatButton type="primary" icon={<Icon name="icon_ascend" />} style={{ marginLeft: 16 }} />
  </FloatButton.Group>
); 