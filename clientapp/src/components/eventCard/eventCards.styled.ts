import styled from '@emotion/styled';
import { Card, CardContent, Link } from '@mui/material';

export const StyledTextIconWrapper = styled('div')(() => {
  return {
    marginTop: 16,
    display: 'flex',
    alignItems: 'end',
    gap: 4,
  };
});

export const StyledEventLink = styled(Link)(() => {
  return {
    textDecoration: 'none',
  };
});

export const StyledEventCard = styled(Card)(() => {
  return {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gridAutoFlow: 'row',
    boxShadow: '0 16px 50px rgba(0, 0, 0, 0.1)', // <-- Added box shadow
    '&:hover': {
      backgroundColor: 'lightgrey',
    },
    '@media(max-width: 600px)': {
      display: 'flex',
      flexDirection: 'column',
    },
  } as const;
});

export const StyledCardContent = styled(CardContent)(() => {
  return {
    maxWidth: 500,
  };
});
