'use client';

import React from 'react';
import { FieldErrors, FieldValues, UseFormRegister } from 'react-hook-form';

interface PriceInputProps {
  id: string;
  label: string;
  currency?: 'LKR' | 'USD';
  disabled?: boolean;
  required?: boolean;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors;
}

const PriceInput: React.FC<PriceInputProps> = ({
  id,
  label,
  currency = 'LKR',
  disabled,
  required,
  register,
  errors,
}) => {
  const symbol = currency === 'LKR' ? 'Rs.' : '$';

  return (
    <div className="w-full relative">
      <span className="absolute top-5 left-3 text-neutral-700 font-medium text-sm">
        {symbol}
      </span>
      <input
        id={id}
        disabled={disabled}
        {...register(id, {
          required: required ? `${label} is required` : false,
          valueAsNumber: true,
          min: { value: 0, message: 'Price must be positive' },
        })}
        placeholder=" "
        type="number"
        step="0.01"
        className={`
          peer w-full p-4 pt-6 font-light bg-white border-2 rounded-md outline-none transition
          disabled:opacity-70 disabled:cursor-not-allowed
          ${currency === 'LKR' ? 'pl-10' : 'pl-8'}
          ${errors[id] ? 'border-rose-500' : 'border-neutral-300'}
          ${errors[id] ? 'focus:border-rose-500' : 'focus:border-primary-500'}
        `}
      />
      <label
        className={`
          absolute text-md duration-150 transform -translate-y-3 top-5 z-10 origin-[0]
          ${currency === 'LKR' ? 'left-10' : 'left-8'}
          peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
          peer-focus:scale-75 peer-focus:-translate-y-4
          ${errors[id] ? 'text-rose-500' : 'text-zinc-400'}
        `}
      >
        {label}
      </label>
      {errors[id] && (
        <p className="text-rose-500 text-xs mt-1">
          {errors[id]?.message as string}
        </p>
      )}
    </div>
  );
};

export default PriceInput;
