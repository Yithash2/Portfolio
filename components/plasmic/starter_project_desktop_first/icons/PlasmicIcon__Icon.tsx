/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type IconIconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function IconIcon(props: IconIconProps) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 135 101"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "m9 69 2.227 6.773L18 78l-6.773 2.227L9 87l-2.227-6.773L0 78l6.773-2.227zm71 24 .99 3.01L84 97l-3.01.99L80 101l-.99-3.01L76 97l3.01-.99zm8-4 .99 3.01L92 93l-3.01.99L88 97l-.99-3.01L84 93l3.01-.99zM30 10l1.485 4.515L36 16l-4.515 1.485L30 22l-1.485-4.515L24 16l4.515-1.485zm83-10 2.227 6.773L122 9l-6.773 2.227L113 18l-2.227-6.773L104 9l6.773-2.227zm13 22 2.227 6.773L135 31l-6.773 2.227L126 40l-2.227-6.773L117 31l6.773-2.227z"
        }
      ></path>

      <circle cx={"65"} cy={"55"} r={"38"} fill={"currentColor"}></circle>
    </svg>
  );
}

export default IconIcon;
/* prettier-ignore-end */
