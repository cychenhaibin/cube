import React from 'react';
import { FloatButton, Icon } from 'cube';

export default () => (
  <FloatButton.Group shape="square">
    <FloatButton icon={<Icon name="icon_add" />} />
    <FloatButton icon={<Icon name="icon_edit" />} />
  </FloatButton.Group>
); 