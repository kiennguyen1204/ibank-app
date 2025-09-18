import React from 'react';
import Svg, { Mask, Path, Defs } from 'react-native-svg';

const VirtualCardMaskIcon = ({ width = 327, height = 204 }) => (
  <Svg width={width} height={height} viewBox="0 0 327 204" fill="none">
    <Defs>
      <Mask
        id="mask0_386_2465"
        maskUnits="userSpaceOnUse"
        x="24"
        y="26"
        width="327"
        height="204">
        <Path
          d="M336.783 26H38.2174C30.3653 26 24 32.2557 24 39.9726V216.027C24 223.744 30.3653 230 38.2174 230H336.783C344.635 230 351 223.744 351 216.027V39.9726C351 32.2557 344.635 26 336.783 26Z"
          fill="#DAEBFF"
        />
      </Mask>
    </Defs>
  </Svg>
);

export default VirtualCardMaskIcon;
