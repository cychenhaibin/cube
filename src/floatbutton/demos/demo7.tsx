import React from 'react';
import { FloatButton, Icon } from 'cube';

export default () => (
  <>
    <FloatButton.Group trigger="hover">
      <FloatButton icon={<Icon name="icon_add" />} />
      <FloatButton icon={<Icon name="icon_play" />} />
    </FloatButton.Group>
    <FloatButton.Group trigger="click" style={{ marginLeft: 32 }}>
      <FloatButton icon={<Icon name="icon_add" />} />
      <FloatButton icon={<Icon name="icon_play" />} />
    </FloatButton.Group>
  </>
); 