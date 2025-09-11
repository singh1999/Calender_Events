import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FilterSelect } from '../filterSelect';

describe('FilterSelect', () => {
  const LANGUAGE_OPTIONS = [
    { label: 'All', value: 'all' },
    { label: 'English', value: 'en' },
    { label: 'Norwegian', value: 'no' },
  ];

  it('Renders filter dropdown', () => {
    const handleChange = jest.fn();
    render(
      <FilterSelect
        label="Norwegian"
        value="no"
        options={LANGUAGE_OPTIONS}
        onChange={handleChange}
      />
    );

    // Check label
    expect(screen.getByLabelText('Norwegian')).toBeInTheDocument();

    // Check selected value
    expect(screen.getByRole('combobox')).toHaveTextContent('Norwegian');

    // Open the select to see options
    fireEvent.mouseDown(screen.getByRole('combobox'));

    // Check all options by role
    LANGUAGE_OPTIONS.forEach((option) => {
      expect(
        screen.getByRole('option', { name: option.label })
      ).toBeInTheDocument();
    });
  });

  it('calls onChange when a new option is selected', () => {
    const handleChange = jest.fn();
    render(
      <FilterSelect
        label="Norwegian"
        value="no"
        options={LANGUAGE_OPTIONS}
        onChange={handleChange}
      />
    );

    // Open the select
    fireEvent.mouseDown(screen.getByRole('combobox'));

    // Click the second option
    fireEvent.click(screen.getByRole('option', { name: 'English' }));

    expect(handleChange).toHaveBeenCalledWith('en');
  });
});
