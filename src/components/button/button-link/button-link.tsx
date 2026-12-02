import clsx from "clsx";
import NextLink, { LinkProps as NextLinkProps } from "next/link";
import { AnchorHTMLAttributes } from "react";

import { ButtonVariant, getButtonBaseClassnames, getButtonVariantClasses } from "../utils";

interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps>, NextLinkProps {
  variant?: ButtonVariant;
  isFullWidth?: boolean;
  shouldOpenInNewWindow?: boolean;
}

/**
 * A link that looks like a button. It renders next/link itself rather than the styled
 * Link component, whose text colours would override the button's on hover.
 */
export function ButtonLink(props: ButtonLinkProps) {
  const {
    children,
    variant = "primary",
    className,
    isFullWidth,
    shouldOpenInNewWindow,
    ...rest
  } = props;

  const externalProps = shouldOpenInNewWindow
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <NextLink
      {...externalProps}
      {...rest}
      className={clsx(
        getButtonBaseClassnames({ isFullWidth }),
        getButtonVariantClasses({ variant }),
        className
      )}
    >
      {children}
    </NextLink>
  );
}
