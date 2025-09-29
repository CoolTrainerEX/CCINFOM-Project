/**
 * Interface enforcing entry constructors to contain static {@link EntryData}
 *
 * @author Justin Ryan Uy
 */
export interface EntryClass<T = unknown> {
  new (...args: any[]): T;
  data: EntryData<T>;
}

/**
 * Utility data for handling `Database` entries
 *
 * @author Justin Ryan Uy
 * @template T Entry type
 * @see {@link EntryClass}
 */
export interface EntryData<T = unknown> {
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
    create: (keyof T)[];

    /**
     * `SELECT`
     *
     * @author Justin Ryan Uy
     */
    read: (keyof T)[];

    /**
     * `UPDATE`
     *
     * @author Justin Ryan Uy
     */
    update: (keyof T)[];
  };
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
  return ({ constructor }: EntryClass["prototype"], propertyKey: string) => {
    initData(constructor);

    for (const option of Object.keys(options) as (keyof EntryData["cols"])[])
      if (options[option]) constructor.data.cols[option].push(propertyKey);
  };
}
