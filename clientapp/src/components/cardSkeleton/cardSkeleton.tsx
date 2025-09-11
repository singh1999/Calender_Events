import React from 'react';
import { CardMedia, Skeleton } from '@mui/material';
import {
  StyledCardContent,
  StyledEventCard,
} from '../eventCard/eventCards.styled';

export const CardSkeleton = () => {
  return (
    <StyledEventCard>
      <CardMedia>
        <Skeleton variant="rectangular" height={180} />
      </CardMedia>
      <StyledCardContent>
        <Skeleton variant="text" width="60%" height={32} />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="50%" />
      </StyledCardContent>
    </StyledEventCard>
  );
};
