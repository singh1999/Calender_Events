import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export const useEventFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [languageFilter, setLanguageFilter] = useState<string>(
    searchParams.get('language') || 'all'
  );
  const [campusFilter, setCampusFilter] = useState<string>(
    searchParams.get('campus') || 'all'
  );
  const [sortOrder, setSortOrder] = useState<string>(
    searchParams.get('sort') || 'asc'
  );
  const [page, setPage] = useState<number>(
    parseInt(searchParams.get('page') || '1')
  );

  useEffect(() => {
    setPage(1);
  }, [languageFilter, campusFilter, sortOrder]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (languageFilter !== 'all') params.set('language', languageFilter);
    if (campusFilter !== 'all') params.set('campus', campusFilter);
    if (sortOrder !== 'asc') params.set('sort', sortOrder);
    if (page > 1) params.set('page', String(page));

    setSearchParams(params);
  }, [languageFilter, campusFilter, sortOrder, page, setSearchParams]);
  console.log(campusFilter);

  return {
    languageFilter,
    setLanguageFilter,
    campusFilter,
    setCampusFilter,
    sortOrder,
    setSortOrder,
    page,
    setPage,
  };
};
