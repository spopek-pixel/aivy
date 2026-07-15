import { motion } from 'framer-motion';

const variants = {
  up: { y: 28, x: 0 },
  left: { y: 0, x: 36 },
  right: { y: 0, x: -36 },
  none: { y: 0, x: 0 },
};

export default function Reveal({
  as = 'div',
  direction = 'up',
  delay = 0,
  duration = 0.7,
  className,
  children,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;
  const offset = variants[direction] ?? variants.up;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
