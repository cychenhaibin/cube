import React, { useState } from 'react';
import { FloatButton, Icon } from 'cube';

export default () => {
  const [open, setOpen] = useState(false);
  return (
    <FloatButton.Group trigger="click" open={open} onOpenChange={setOpen}>
      <FloatButton icon={<Icon name="icon_add" />} />
      <FloatButton icon={<Icon name="icon_play" />} />
    </FloatButton.Group>
  );
}; 