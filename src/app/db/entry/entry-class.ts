import { EntryData } from "./entry-data";

/**
 * Interface enforcing entry constructors to contain static {@link EntryData}
 *
 * @author Justin Ryan Uy
 */
export interface EntryClass<T = unknown> {
  new (...args: any[]): T;
  data: EntryData<T>;
}
