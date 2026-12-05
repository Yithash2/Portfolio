/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type Icon3IconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function Icon3Icon(props: Icon3IconProps) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 341 107"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M11.474 107H322.95a18.07 18.07 0 0 0 12.764-5.28A18.03 18.03 0 0 0 341 88.973V35.338a18 18 0 0 0-5.287-12.747 18.05 18.05 0 0 0-12.764-5.28H134.073a2.66 2.66 0 0 1-2.656-2.653v-2.53A12.12 12.12 0 0 0 123.92.923 12.2 12.2 0 0 0 119.273 0H12.143a12.16 12.16 0 0 0-8.586 3.552A12.13 12.13 0 0 0 0 12.128v83.413c0 3.039 1.209 5.953 3.36 8.103A11.48 11.48 0 0 0 11.475 107"
        }
      ></path>
    </svg>
  );
}

export default Icon3Icon;
/* prettier-ignore-end */
