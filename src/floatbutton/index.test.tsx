import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import FloatButton from './index';
import Icon from '../icon';

describe('FloatButton', () => {
  it('renders icon and tooltip', () => {
    const { getByRole, getByText } = render(
      <FloatButton icon={<Icon name="icon_up" />} tooltip="返回顶部" />
    );
    fireEvent.mouseEnter(getByRole('button'));
    expect(getByText('返回顶部')).toBeInTheDocument();
  });

  it('renders badge', () => {
    const { getByText } = render(
      <FloatButton icon={<Icon name="icon_up" />} badge={5} />
    );
    expect(getByText('5')).toBeInTheDocument();
  });

  it('shows loading icon', () => {
    const { container } = render(
      <FloatButton icon={<Icon name="icon_up" />} loading />
    );
    expect(container.querySelector('.cube-float-btn-loading-icon')).toBeTruthy();
  });

  it('is disabled', () => {
    const { getByRole } = render(
      <FloatButton icon={<Icon name="icon_up" />} disabled />
    );
    expect(getByRole('button')).toHaveAttribute('aria-disabled', 'true');
  });

  it('calls onClick', () => {
    const onClick = jest.fn();
    const { getByRole } = render(
      <FloatButton icon={<Icon name="icon_up" />} onClick={onClick} />
    );
    fireEvent.click(getByRole('button'));
    expect(onClick).toHaveBeenCalled();
  });
});

describe('FloatButton.Group', () => {
  it('renders children and trigger', () => {
    const { getByText, getByRole } = render(
      <FloatButton.Group trigger="click">
        <FloatButton icon={<Icon name="icon_up" />} tooltip="A" />
        <FloatButton icon={<Icon name="icon_edit" />} tooltip="B" />
      </FloatButton.Group>
    );
    fireEvent.click(getByRole('button'));
    expect(getByText('A')).toBeInTheDocument();
  });
});
