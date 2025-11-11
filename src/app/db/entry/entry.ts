/**
 * Interface enforcing entry constructors to contain static {@link EntryData}
 *
 * @author Justin Ryan Uy
 */
export interface EntryClass<T extends object = object> {
  new (): T;
  data: EntryData<T>;
}

/**
 * Utility data for handling `Database` entries
 *
 * @author Justin Ryan Uy
 * @template T Entry type
 * @see {@link EntryClass}
 */
export interface EntryData<T extends object = object> {
  /**
   * Table name
   *
   * @author Justin Ryan Uy
   * @see {@link Table}
   */
  table: string;

  /**
   * Table joins
   *
   * @author Justin Ryan Uy
   * @see {@link Join}
   */
  join: {
    entry: EntryClass<any>;
    alias: keyof T;
    foreign_key: keyof T;
    primary_key: keyof any;
  }[];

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
function initData(constructor: EntryClass<any>) {
  constructor.data ??= {
    table: "",
    join: [],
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
export function Column<T extends object>(
  options: Partial<Record<keyof EntryData["cols"], true>>,
) {
  return ({ constructor }: T, propertyKey: keyof T) => {
    const c = constructor as EntryClass<T>;

    initData(c);

    for (const key in options) {
      if (!Object.hasOwn(options, key)) continue;

      const k = key as keyof typeof options;

      if (options[k]) c.data.cols[k].push(propertyKey);
    }
  };
}

/**
 * Property decorator to set the {@link EntryData.join} tables
 *
 * @author Justin Ryan Uy
 * @param entry Join entry type
 * @param foreign_key Foreign key to join
 * @param primary_key Primary key of join table
 * @returns Property decorator to set the {@link EntryData.join} tables
 */
export function Join<T extends object, F extends object>(
  entry: EntryClass<F>,
  foreign_key: keyof T,
  primary_key: keyof F,
) {
  return ({ constructor }: T, propertyKey: keyof T) => {
    const c = constructor as EntryClass<T>;

    initData(c);

    c.data.join.push({
      entry: entry,
      alias: propertyKey,
      foreign_key: foreign_key,
      primary_key: primary_key,
    });
  };
}
