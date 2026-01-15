'use client'

import { cn } from '@/lib/utils'
import { Label } from '@radix-ui/react-label'
import React, { ComponentProps, useState } from 'react'
import { Controller, FieldValues, Path, useFormContext } from 'react-hook-form'
import { Input } from './input'
import { Button } from './button'
import { Eye, EyeClosed } from 'lucide-react'
import { FormItem } from './form'

type ControlledInputProps<T extends FieldValues> = {
  name: Path<T>
  label?: string
  containerClassName?: string
  icon?: React.ReactNode
} & ComponentProps<'input'>

const ControlledInput = <T extends FieldValues>({
  name,
  label,
  containerClassName,
  icon,
  type,
  ...props
}: ControlledInputProps<T>) => {
  const { control } = useFormContext()
  const [Type, setType] = useState<ComponentProps<'input'>['type']>(type || 'text')

  return (
    <div className={cn('w-full', containerClassName)}>
      {label && (
        <Label className="mb-2 text-sm" htmlFor={name}>
          {label}
        </Label>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <FormItem
              id={name + '-form-item-' + Type}
              className={cn(
                'flex items-center gap-1 px-2 py-1 rounded-md',
                'border border-gray-300',
                'focus-within:border-primary focus-within:ring-0', // remove ring
                error && 'border-destructive focus-within:border-destructive',
              )}
            >
              {icon && <span className="text-gray-400">{icon}</span>}
              <Input
                type={Type}
                id={name}
                data-slot="input"
                aria-invalid={!!error}
                {...field}
                {...props}
                className={cn(
                  'flex-1 !bg-transparent shadow-none !outline-none !ring-0 !border-none',
                  props.className,
                )}
              />
              {type === 'password' && (
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="cursor-pointer"
                  onClick={() => setType(Type === 'password' ? 'text' : 'password')}
                >
                  {Type === 'password' ? (
                    <Eye className="size-5" />
                  ) : (
                    <EyeClosed className="size-5" />
                  )}
                </Button>
              )}
            </FormItem>
            {error && <p className="text-destructive text-start text-sm mt-1">{error.message}</p>}
          </>
        )}
      />
    </div>
  )
}

export default ControlledInput
