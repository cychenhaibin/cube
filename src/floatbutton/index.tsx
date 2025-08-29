import React, { CSSProperties, ReactNode, useState, useContext } from 'react';
import Icon from '../icon';
import './index.less';
import classNames from 'classnames';

export type FloatButtonType = 'default' | 'primary';
export type FloatButtonShape = 'circle' | 'square';

// context 增强 shape 传递
interface FloatButtonGroupContextProps {
  inGroup: boolean;
  groupShape?: FloatButtonShape;
}
const FloatButtonGroupContext = React.createContext<FloatButtonGroupContextProps>({ inGroup: false });

export interface FloatButtonProps {
  icon?: ReactNode;
  description?: ReactNode;
  tooltip?: ReactNode;
  badge?: number | ReactNode;
  type?: FloatButtonType;
  shape?: FloatButtonShape;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
  className?: string;
  right?: number;
  bottom?: number;
  position?: 'fixed' | 'absolute';
}

const FloatButton: React.FC<FloatButtonProps> = ({
  icon,
  description,
  tooltip,
  badge,
  type = 'default',
  shape = 'circle',
  onClick,
  loading = false,
  disabled = false,
  style,
  className,
  right = 40,
  bottom = 40,
  position = 'fixed',
}) => {
  const { inGroup, groupShape } = useContext(FloatButtonGroupContext);
  const [hover, setHover] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  // shape 继承 groupShape
  const finalShape = inGroup && groupShape ? groupShape : shape;

  const btnCls = classNames(
    'cube-float-btn',
    `cube-float-btn-${type}`,
    `cube-float-btn-${finalShape}`,
    className,
    {
      'cube-float-btn-loading': loading,
      'cube-float-btn-disabled': disabled,
    }
  );

  // 只有不在 Group 内时才加定位
  const btnStyle: CSSProperties = {
    ...(inGroup ? {} : { position, right, bottom, zIndex: 1050 }),
    ...style,
  };

  return (
    <div
      className={btnCls}
      style={btnStyle}
      onClick={() => {
        if (!disabled && !loading && onClick) onClick();
      }}
      onMouseEnter={() => {
        setHover(true);
        setTooltipVisible(true);
      }}
      onMouseLeave={() => {
        setHover(false);
        setTooltipVisible(false);
      }}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      role="button"
    >
      {/* badge */}
      {badge !== undefined && (
        <span className="cube-float-btn-badge">{badge}</span>
      )}
      {/* 按钮内容 */}
      <span className="cube-float-btn-inner">
        {loading ? (
          <Icon name="icon_loading" spin className="cube-float-btn-loading-icon" />
        ) : (
          icon
        )}
      </span>
      {/* 描述 */}
      {description && <span className="cube-float-btn-desc">{description}</span>}
      {/* tooltip */}
      {tooltip && tooltipVisible && (
        <div className="cube-float-btn-tooltip">{tooltip}</div>
      )}
    </div>
  );
};

// Group 组件
export interface FloatButtonGroupProps {
  children: ReactNode;
  shape?: FloatButtonShape;
  style?: CSSProperties;
  className?: string;
  trigger?: 'click' | 'hover';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  right?: number;
  bottom?: number;
  position?: 'fixed' | 'absolute';
}

const FloatButtonGroup: React.FC<FloatButtonGroupProps> = ({
  children,
  shape = 'circle',
  style,
  className,
  trigger = 'click',
  open,
  onOpenChange,
  right = 40,
  bottom = 40,
  position = 'fixed',
}) => {
  const [visible, setVisible] = useState(false);
  const controlled = open !== undefined;
  const isOpen = controlled ? open : visible;

  const groupCls = classNames(
    'cube-float-btn-group',
    `cube-float-btn-group-${shape}`,
    className,
    {
      'cube-float-btn-group-open': isOpen,
    }
  );

  const groupStyle: CSSProperties = {
    position,
    right,
    bottom,
    zIndex: 1050,
    ...style,
  };

  const handleTrigger = () => {
    if (controlled) {
      onOpenChange && onOpenChange(!open);
    } else {
      setVisible((v) => !v);
    }
  };

  return (
    <FloatButtonGroupContext.Provider value={{ inGroup: true, groupShape: shape }}>
      <div
        className={groupCls}
        style={groupStyle}
        onClick={trigger === 'click' ? handleTrigger : undefined}
        onMouseEnter={trigger === 'hover' ? () => setVisible(true) : undefined}
        onMouseLeave={trigger === 'hover' ? () => setVisible(false) : undefined}
      >
        {children}
      </div>
    </FloatButtonGroupContext.Provider>
  );
};

// 回到顶部按钮
interface BackTopProps extends Omit<FloatButtonProps, 'onClick'> {
  visibilityHeight?: number; // 滚动高度达到此参数值才出现
  target?: () => HTMLElement | Window; // 监听的容器，默认 window
  duration?: number; // 回到顶部动画时长
}
const BackTop: React.FC<BackTopProps> = ({
  visibilityHeight = 400,
  target,
  duration = 300,
  ...rest
}) => {
  const [visible, setVisible] = useState(false);

  React.useEffect(() => {
    const scrollTarget = target ? target() : window;
    const handler = () => {
      const scrollTop = scrollTarget === window
        ? window.scrollY || document.documentElement.scrollTop
        : (scrollTarget as HTMLElement).scrollTop;
      setVisible(scrollTop >= visibilityHeight);
    };
    handler();
    scrollTarget.addEventListener('scroll', handler);
    return () => scrollTarget.removeEventListener('scroll', handler);
  }, [target, visibilityHeight]);

  const scrollToTop = () => {
    const scrollTarget = target ? target() : window;
    if (scrollTarget === window) {
      window.scrollTo({ top: 0, behavior: duration === 0 ? 'auto' : 'smooth' });
    } else {
      (scrollTarget as HTMLElement).scrollTo({ top: 0, behavior: duration === 0 ? 'auto' : 'smooth' });
    }
  };

  if (!visible) return null;
  return <FloatButton icon={<Icon name="icon_import" />} onClick={scrollToTop} {...rest} />;
};

interface FloatButtonComp extends React.FC<FloatButtonProps> {
  Group: typeof FloatButtonGroup;
  BackTop: React.FC<any>;
}

const _FloatButton = FloatButton as FloatButtonComp;
_FloatButton.Group = FloatButtonGroup;
_FloatButton.BackTop = BackTop;

export default _FloatButton;
