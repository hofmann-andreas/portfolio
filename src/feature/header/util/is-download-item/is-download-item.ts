import { NavItem } from "../../types/header";

export const isDownloadItem = (navItem: NavItem): boolean => {
  const { options } = navItem;
  return Boolean(options?.isDownload && options.href && options.fileName);
};
