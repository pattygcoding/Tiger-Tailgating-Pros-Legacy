// A template re-mounts on every navigation (unlike a layout), which lets the
// CSS `.route-fade` animation replay for the page-transition effect that
// previously used react-transition-group.
export default function Template({ children }) {
  return <div className="route-fade">{children}</div>;
}
