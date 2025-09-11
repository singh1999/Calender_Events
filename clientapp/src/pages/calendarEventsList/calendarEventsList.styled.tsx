import styled from '@emotion/styled';

export const StyledEvenListContainer = styled('div')(() => {
  return {
    padding: '16px',
    gap: '16px',
    maxWidth: '1200px',
    margin: '60px auto 10px',
    display: 'flex',
    flexDirection: 'column',
  } as const;
});

export const StyledCardWrapper = styled('div')(() => {
  return {
    display: 'grid',
    gap: '16px',
  } as const;
});

export const StyledFilterAndSortWrapper = styled('div')(() => {
  return {
    display: 'flex',
    flexDirection: 'row',
    gap: '24px',
    alignItems: 'center',
    justifyContent: 'center',
    '@media(max-width: 600px)': {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr', // 2 columns on top row
      gridTemplateRows: 'auto auto', // two rows
      gap: '16px',
      '& > :nth-child(1)': {
        gridColumn: '1', // first item in first column
        gridRow: '1',
      },
      '& > :nth-child(2)': {
        gridColumn: '2', // second item in second column
        gridRow: '1',
      },
      '& > :nth-child(3)': {
        gridColumn: '1 / -1', // last item spans full width
        gridRow: '2',
      },
    },
  } as const;
});
