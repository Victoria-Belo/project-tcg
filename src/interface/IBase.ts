export interface IBase<T> {
  listOne(...args: any[]): Promise<T | null> | T | null;
  listAll(...args: any[]): Promise<T[]> | T[];
  listPerFilter(...args: any[]): Promise<T[]> | T[];
  createOne(...args: any[]): Promise<T> | T;
  deleteOne(...args: any[]): Promise<boolean> | boolean;
}
