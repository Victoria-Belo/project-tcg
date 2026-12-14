export interface IBase<T> {
  listOne(...args: any[]): Promise<T>;
 listAll(...args: any[]): Promise<
    T[] | {
      data: T[];
      meta: {
        totalItems: number;
        currentPage: number;
        itemsPerPage: number;
        totalPages: number;
      };
    }
  >;
  createOne(...args: any[]): Promise<T> | T;
  deleteOne(...args: any[]): Promise<boolean> | boolean;
}
