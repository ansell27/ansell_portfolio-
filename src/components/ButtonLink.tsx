import type { AnchorHTMLAttributes } from 'react';
import { useEffects } from '../hooks/useEffects';
import { useMagnetic } from '../hooks/useMagnetic';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { primary?: boolean };

/** Glass-style call-to-action link that is gently pulled toward the cursor. */
export default function ButtonLink({ primary, className = '', children, ...rest }: Props) {
  const { motionOk } = useEffects();
  const ref = useMagnetic<HTMLAnchorElement>(motionOk);
  return (
    <a ref={ref} className={`btn ${primary ? 'btn-primary' : ''} ${className}`} {...rest}>
      {children}
    </a>
  );
}
