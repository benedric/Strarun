import type { PaceValidationErrors, TargetTimeFields } from '../../types/pace'
import { Input } from '../common/Input'

export interface TargetTimeInputProps {
  value: TargetTimeFields
  errors: Pick<PaceValidationErrors, 'hours' | 'minutes' | 'seconds' | 'time'>
  onChange: (field: keyof TargetTimeFields, nextValue: string) => void
}

export function TargetTimeInput({
  value,
  errors,
  onChange,
}: TargetTimeInputProps) {
  return (
    <fieldset className="flex flex-col gap-2 border-0 p-0 m-0">
      <legend className="text-caption text-text-secondary mb-1">
        Target Finish Time (HH : MM : SS)
      </legend>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <Input
          label="Hours"
          type="text"
          inputMode="numeric"
          placeholder="0"
          value={value.hours}
          onChange={(event) => onChange('hours', event.target.value)}
          error={errors.hours}
          tabular
        />
        <Input
          label="Minutes"
          type="text"
          inputMode="numeric"
          placeholder="00"
          value={value.minutes}
          onChange={(event) => onChange('minutes', event.target.value)}
          error={errors.minutes}
          tabular
        />
        <Input
          label="Seconds"
          type="text"
          inputMode="numeric"
          placeholder="00"
          value={value.seconds}
          onChange={(event) => onChange('seconds', event.target.value)}
          error={errors.seconds}
          tabular
        />
      </div>

      {errors.time ? (
        <p role="alert" className="text-caption text-danger">
          {errors.time}
        </p>
      ) : null}
    </fieldset>
  )
}
