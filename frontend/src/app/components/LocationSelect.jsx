"use client";

import { useFormSettings } from "@/utils/formSettings";

/**
 * Location dropdown used by every enquiry / popup form.
 * Cities come from the CMS (Form Settings). Drop-in replacement for the old "Place" text
 * input: it keeps the same `name` / `value` / `onChange` contract, so each form's existing
 * handlers and validation keep working untouched.
 *
 * Pass `cities` to override the CMS list for one form (e.g. a popup rule with its own list).
 */
export default function LocationSelect({
  name = "place",
  value = "",
  onChange,
  onBlur,
  cities,
  placeholder = "Select Location *",
  className = "form-control form-select",
  required = true,
  ariaLabel = "Location",
  ...rest
}) {
  const { cities: cmsCities } = useFormSettings();
  const options = Array.isArray(cities) && cities.length ? cities : cmsCities;

  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={className}
      required={required}
      aria-label={ariaLabel}
      autoComplete="address-level2"
      {...rest}
    >
      <option value="">{placeholder}</option>
      {options.map((city) => (
        <option key={city} value={city}>{city}</option>
      ))}
    </select>
  );
}
