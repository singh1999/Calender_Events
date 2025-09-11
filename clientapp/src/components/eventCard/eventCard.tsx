import React from 'react';
import { formatDate } from '../../helpers/formatDate';
import { CardMedia, Typography } from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import EventIcon from '@mui/icons-material/Event';
import {
  StyledCardContent,
  StyledEventCard,
  StyledEventLink,
  StyledTextIconWrapper,
} from './eventCards.styled';
import { EventCardProps } from './eventCard.types';
export const EventCard = ({
  url,
  imageUrl,
  imageText,
  title,
  location,
  start,
  end,
}: EventCardProps) => {
  return (
    <StyledEventLink href={url} target="_blank" rel="noreferrer">
      <StyledEventCard>
        <CardMedia component="img" image={imageUrl} alt={imageText} />
        <StyledCardContent>
          <Typography variant="h6">{title}</Typography>
          <StyledTextIconWrapper>
            <PlaceIcon />
            <Typography variant="body2" color="text.secondary">
              {location}
            </Typography>
          </StyledTextIconWrapper>

          <StyledTextIconWrapper>
            <EventIcon />
            <Typography variant="caption" color="text.secondary">
              {formatDate(start)} – {formatDate(end)}
            </Typography>
          </StyledTextIconWrapper>
        </StyledCardContent>
      </StyledEventCard>
    </StyledEventLink>
  );
};
