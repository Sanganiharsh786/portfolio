// Scroll-reveal disabled — render children as-is, no on-scroll animation.
// Kept as a pass-through wrapper so existing `delay`/`as`/`className` props
// used across the app still work.
export default function Reveal({ children, className = "", as: Tag = "div" }) {
  return <Tag className={className}>{children}</Tag>;
}
