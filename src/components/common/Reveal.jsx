import { useReveal } from '../../utils/useReveal';

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const [ref, isVisible] = useReveal();
  const Tag = as;
  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${delayClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
