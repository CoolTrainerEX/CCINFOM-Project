/**
 * Used for the tab list in {@link AppComponent}
 *
 * @author Justin Ryan Uy
 * @see {@link AppComponent}
 */
export interface Tab {
  /**
   * Display text
   *
   * @author Justin Ryan Uy
   */
  display: string;

  /**
   * Route destination
   *
   * @author Justin Ryan Uy
   */
  route: string;
}
