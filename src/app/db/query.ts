import { EntryClass } from "./entry/entry";

export interface Query<T extends object = object> {
  entry: EntryClass<T>;
  clause?: `WHERE ${string}`;
  bindValues?: unknown[];
}
