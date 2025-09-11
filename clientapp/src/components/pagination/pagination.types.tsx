export type PaginationProps = {
  page: number;
  totalPages: number;
  loading: boolean;
  setPage: (page: number) => void;
};
