export interface NavItem {
  label: string;
  id: string;
  /** Set for items that open a file instead of scrolling to a section. */
  href?: string;
}
