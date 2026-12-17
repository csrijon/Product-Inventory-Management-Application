import Svg, { Rect, Path } from 'react-native-svg';
// Same mark as react-web/public/favicon.svg
export default function Logo({ size = 44 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect width="32" height="32" rx="8" fill="#1056cf" />
      <Path
        fill="#fff"
        d="M24 10.8h-4.8c-.2-1.6-1.5-2.4-3.5-2.4-1.9 0-3.1.8-3.1 2.1 0 1.3 1 1.9 4.6 2.8 5.1 1.2 7.2 3 7.2 6.6 0 4.3-3.4 7-8.5 7-5.3 0-8.5-2.7-8.7-7.2h4.9c.2 2 1.6 3 3.9 3 2.1 0 3.5-.9 3.5-2.3 0-1.3-1.1-2-4.6-2.8-5-1.2-7.1-3-7.1-6.6 0-4 3.3-6.8 8-6.8 4.9 0 8 2.5 8.2 6.6Z"
      />
    </Svg>
  );
}
