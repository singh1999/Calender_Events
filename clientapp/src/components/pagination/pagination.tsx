import { Stack, Button, Typography } from '@mui/material';
import { PaginationProps } from './pagination.types';

export const Pagination = ({
  page,
  totalPages,
  loading,
  setPage,
}: PaginationProps) => {
  const handlePrevious = () => {
    setPage(Math.max(page - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    setPage(Math.min(page + 1, totalPages));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Stack direction="row" justifyContent="center" spacing={2}>
      <Button
        variant="outlined"
        disabled={page === 1 || loading}
        onClick={handlePrevious}
      >
        Previous
      </Button>
      <Typography>
        Page {page} of {totalPages}
      </Typography>
      <Button
        variant="outlined"
        disabled={page === totalPages || loading}
        onClick={handleNext}
      >
        Next
      </Button>
    </Stack>
  );
};
