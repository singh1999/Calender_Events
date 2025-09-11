import React from 'react';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { FilterSelectProps } from './filterSelect.types';

export const FilterSelect = ({
  label,
  onChange,
  options,
  value,
}: FilterSelectProps) => {
  const id = `filter-select-${label.split(' ').join('_')}`;

  return (
    <FormControl>
      <InputLabel id={`${id}-label`}>{label}</InputLabel>
      <Select
        labelId={`${id}-label`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        label={label}
        sx={{ minWidth: 150 }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
