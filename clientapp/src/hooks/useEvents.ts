import { useEffect, useState } from 'react';
import { getEvents } from '../services/getEvents';
import { CalendarEvent } from '../services/getEvents/getEvents.types';

export const useEvents = (language: string, campus: string) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  console.log(campus);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      const data = await getEvents(
        50,
        language,
        campus === 'all' ? '' : campus
      );
      setEvents(data);
      setLoading(false);
    };

    loadEvents();
  }, [language, campus]);

  return { events, loading, setEvents };
};
