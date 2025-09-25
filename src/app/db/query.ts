/**
 * Query template
 *
 * @author Justin Ryan Uy
 */
export interface Query {
  /**
   * Query string
   *
   * @author Justin Ryan Uy
   */
  query: string;

  /**
   * Values bound to the query string
   *
   * @author Justin Ryan Uy
   */
  bindvalues?: unknown[];
}
