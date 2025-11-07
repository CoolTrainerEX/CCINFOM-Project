import { EntryClass } from "./entry/entry";

export interface Query<T = unknown> {
  entry: EntryClass<T>;
  clause?: `WHERE ${string}`;
  bindValues?: unknown[];
}
