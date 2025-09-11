import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';
import { useEventFilters } from '../../hooks/useEventFiltes';
import { useEvents } from '../../hooks/useEvents';
import { CardSkeleton } from '../../components/cardSkeleton/cardSkeleton';
import { FilterSelect } from '../../components/filterSelect';

import {
  StyledCardWrapper,
  StyledEvenListContainer,
  StyledFilterAndSortWrapper,
} from './calendarEventsList.styled';
import { Pagination } from '../../components/pagination';
import { EventCard } from '../../components/eventCard';

const LANGUAGE_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'English', value: 'en' },
  { label: 'Norwegian', value: 'no' },
];

const CAMPUS_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Oslo', value: 'oslo' },
  { label: 'Bergen', value: 'bergen' },
  { label: 'Stavanger', value: 'stavanger' },
  { label: 'Trondheim', value: 'trondheim' },
];

export const CalendarEventsList = () => {
  const {
    languageFilter,
    setLanguageFilter,
    campusFilter,
    setCampusFilter,
    sortOrder,
    setSortOrder,
    page,
    setPage,
  } = useEventFilters();

  const { events, loading } = useEvents(languageFilter, campusFilter);
  const pageSize = 5;

  const sortedEvents = [...events].sort((a, b) => {
    const aTime = new Date(a.start).getTime();
    const bTime = new Date(b.start).getTime();
    return sortOrder === 'asc' ? aTime - bTime : bTime - aTime;
  });

  const totalPages = Math.ceil(sortedEvents.length / pageSize);
  const paginatedEvents = sortedEvents.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <>
      <StyledEvenListContainer>
        <StyledFilterAndSortWrapper>
          <FilterSelect
            label="Filter by language"
            value={languageFilter}
            options={LANGUAGE_OPTIONS}
            onChange={(val) => setLanguageFilter(val)}
          />

          <FilterSelect
            label="Filter by campus"
            value={campusFilter}
            options={CAMPUS_OPTIONS}
            onChange={(val) => setCampusFilter(val)}
          />

          <FormControl>
            <FormLabel>Sort by Time</FormLabel>
            <RadioGroup
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              row
            >
              <FormControlLabel
                value="asc"
                control={<Radio />}
                label="Ascending"
              />
              <FormControlLabel
                value="desc"
                control={<Radio />}
                label="Descending"
              />
            </RadioGroup>
          </FormControl>
        </StyledFilterAndSortWrapper>
        {loading ? (
          <StyledCardWrapper>
            {[...Array(pageSize)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </StyledCardWrapper>
        ) : (
          <StyledCardWrapper>
            {paginatedEvents.map((event) => (
              <EventCard
                key={event.id}
                url={event.url}
                imageUrl={event.imageUrl}
                imageText={event.imageText}
                title={event.title}
                location={event.location}
                start={event.start}
                end={event.end}
              />
            ))}
          </StyledCardWrapper>
        )}
      </StyledEvenListContainer>
      <Pagination
        page={page}
        totalPages={totalPages}
        loading={loading}
        setPage={setPage}
      />
    </>
  );
};
