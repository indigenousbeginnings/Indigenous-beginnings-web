import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type Props = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
  labelClassName?: string;
};

export function Input({
  label,
  hint,
  error,
  className,
  labelClassName,
  id,
  ...props
}: Props) {
  const inputId = id || props.name || label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className={cn("text-base font-semibold text-charcoal", labelClassName)}
      >
        {label}
        {props.required ? (
          <span className="text-cedar" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <input
        id={inputId}
        className={cn(
          "tap-target w-full rounded-md border border-line bg-parchment px-4 text-base text-charcoal placeholder:text-muted/80",
          "focus:border-cedar focus:ring-2 focus:ring-cedar/25",
          error && "border-danger",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        {...props}
      />
      {hint && !error ? (
        <p id={`${inputId}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${inputId}-error`} className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextAreaProps = ComponentProps<"textarea"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextArea({
  label,
  hint,
  error,
  className,
  id,
  ...props
}: TextAreaProps) {
  const inputId = id || props.name || label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-base font-semibold text-charcoal">
        {label}
        {props.required ? (
          <span className="text-cedar" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <textarea
        id={inputId}
        className={cn(
          "min-h-32 w-full rounded-md border border-line bg-parchment px-4 py-3 text-base text-charcoal placeholder:text-muted/80",
          "focus:border-cedar focus:ring-2 focus:ring-cedar/25",
          error && "border-danger",
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        {...props}
      />
      {hint && !error ? (
        <p id={`${inputId}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${inputId}-error`} className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type SelectProps = ComponentProps<"select"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Select({
  label,
  hint,
  error,
  className,
  id,
  children,
  ...props
}: SelectProps) {
  const inputId = id || props.name || label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-base font-semibold text-charcoal">
        {label}
        {props.required ? (
          <span className="text-cedar" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <select
        id={inputId}
        className={cn(
          "tap-target w-full rounded-md border border-line bg-parchment px-4 text-base text-charcoal",
          "focus:border-cedar focus:ring-2 focus:ring-cedar/25",
          error && "border-danger",
          className,
        )}
        aria-invalid={Boolean(error)}
        {...props}
      >
        {children}
      </select>
      {hint && !error ? (
        <p className="text-sm text-muted">{hint}</p>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
