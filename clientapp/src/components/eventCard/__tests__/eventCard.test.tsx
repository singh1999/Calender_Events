import React from 'react';
import { render, screen } from '@testing-library/react';
import { EventCard } from '../eventCard';
import { formatDate } from '../../../helpers/formatDate';
import '@testing-library/jest-dom';

describe('EventCard', () => {
  const props = {
    url: 'https://example.com',
    imageUrl: 'https://example.com/image.jpg',
    imageText: 'Event Image',
    title: 'Sample Event',
    location: 'Oslo',
    start: '2025-09-10T10:00:00Z',
    end: '2025-09-10T12:00:00Z',
  };

  it('Render card', () => {
    render(<EventCard {...props} />);

    // Check link
    const link = screen.getByRole('link', { name: /sample event/i });
    expect(link).toHaveAttribute('href', props.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');

    // Check image
    const image = screen.getByRole('img', { name: props.imageText });
    expect(image).toHaveAttribute('src', props.imageUrl);
    expect(image).toHaveAttribute('alt', props.imageText);

    // Check title
    expect(screen.getByText(props.title)).toBeInTheDocument();

    // Check location
    expect(screen.getByText(props.location)).toBeInTheDocument();

    // Check dates using the real function
    const formattedDates = `${formatDate(props.start)} – ${formatDate(
      props.end
    )}`;
    expect(screen.getByText(formattedDates)).toBeInTheDocument();
  });
});
