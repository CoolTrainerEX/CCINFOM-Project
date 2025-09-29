import { EntryClass } from "./entry-class";

/**
 * Utility data for handling `Database` entries
 *
 * @author Justin Ryan Uy
 * @see {@link EntryClass}
 */
export interface EntryData {
  /**
   * Table name
   *
   * @author Justin Ryan Uy
   * @see {@link Table}
   */
  table: string;

  /**
   * Column names to put in queries
   *
   * @author Justin Ryan Uy
   * @see {@link Column}
   */
  cols: {
    /**
     * `INSERT`
     *
     * @author Justin Ryan Uy
     */
    create: string[];

    /**
     * `SELECT`
     *
     * @author Justin Ryan Uy
     */
    read: string[];

    /**
     * `UPDATE`
     *
     * @author Justin Ryan Uy
     */
    update: string[];
  };

  /**
   * Gets a string of query columns
   *
   * @author Justin Ryan Uy
   * @param query Query columns to get
   * @returns String of query columns
   */
  columnString(query: keyof EntryData["cols"]): string;
}

/**
 * Initializes {@link EntryData} on an {@link EntryClass} if it is `undefined`
 *
 * @author Justin Ryan Uy
 * @param constructor Constructor class to initialize
 */
function initData(constructor: EntryClass) {
  constructor.data ??= {
    table: "",
    cols: { create: [], read: [], update: [] },
    columnString(query) {
      return this.cols[query].join(",");
    },
  };
}

/**
 * Class decorator to set the {@link EntryData.table} data
 *
 * @author Justin Ryan Uy
 * @param table Table name
 * @returns Class decorator to set the {@link EntryData.table} data
 */
export function Table(table: string) {
  return (constructor: EntryClass) => {
    initData(constructor);
    constructor.data.table = table;
  };
}

/**
 * Property decorator to set the {@link EntryData.cols} data
 *
 * @author Justin Ryan Uy
 * @param options Queries to put
 * @returns Property decorator to set the {@link EntryData.cols} data
 */
export function Column(
  options: Partial<Record<keyof EntryData["cols"], true>>,
) {
  return (target: EntryClass["prototype"], propertyKey: string) => {
    const c = target.constructor as EntryClass;

    initData(c);

    for (const option of Object.keys(options) as (keyof EntryData["cols"])[])
      if (options[option]) c.data.cols[option].push(propertyKey);
  };
}
