import { FieldContextKey, useFieldError, useIsFieldDirty, useIsFieldTouched, useIsFieldValid } from 'vee-validate';
import { computed, inject, toValue } from 'vue';
import { CUSTOM_FORM_ERRORS_INJECTION_KEY, FORM_ITEM_INJECTION_KEY } from './injectionKeys';

export function useFormField() {
  const fieldContext = inject(FieldContextKey);
  const fieldItemContext = inject(FORM_ITEM_INJECTION_KEY);
  const customFormErrors = inject(CUSTOM_FORM_ERRORS_INJECTION_KEY, ref<Partial<Record<string, string | undefined>>>({}));

  if (!fieldContext) throw new Error('useFormField should be used within <FormField>');

  const { name } = fieldContext;
  const id = fieldItemContext;
  const _error = useFieldError(name);
  const error = computed(() => {
    const resolvedName = toValue(name) as string;
    const customError = customFormErrors?.value?.[resolvedName];
    return customError ?? _error.value;
  });

  const fieldState = {
    valid: useIsFieldValid(name),
    isDirty: useIsFieldDirty(name),
    isTouched: useIsFieldTouched(name),
    error,
  };

  return {
    id,
    name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
}
