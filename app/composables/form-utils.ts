import { toTypedSchema } from '@vee-validate/zod';
import { useForm } from 'vee-validate';
import type { TemplateRef } from 'vue';
import type { ZodSchema } from 'zod';

/**
 * useSubForm
 *
 * Ideal state management composable for any subform.
 *
 * Philosophy:
 * - Validation is triggered when the form is submitted.
 * - The provided modelValue (model) will always be either `undefined` or a fully validated value of type T.
 * - The hasErrors boolean will always reflect whether there are any validation errors present in the form.
 * - If the model value is undefined, the form will use and show default initial values.
 */
export function useSubForm<T>(props: {
  model: Ref<Partial<T> | undefined>;
  hasErrors: Ref<boolean>;
  schema: ZodSchema<T>;
  defaultInitialValues: Partial<T>;
  hasValue: (values: Partial<T> | undefined | null) => boolean;
  previewFn: (values: Partial<T> | undefined | null) => string;
}) {
  const { model, hasErrors, schema, defaultInitialValues, previewFn } = props;
  const preview = ref('');

  const { errors, validate, setValues, handleSubmit, name, values } = useForm({
    validationSchema: toTypedSchema(schema),
    initialValues: model.value ?? defaultInitialValues,
  });

  const submit = handleSubmit((values) => {
    model.value = values as T;
  });
  const generatePreview = () => {
    preview.value = previewFn(model.value);
  };

  watchDeepImmediate(
    () => values,
    () => {
      hasErrors.value = !!errors.value && !values;
      if (!hasErrors.value) {
        submit();
        generatePreview();
      }
    }
  );

  watchDeepImmediate(model, () => {
    setValues(model.value ?? defaultInitialValues);
    generatePreview();
  });

  return {
    validate,
    preview,
  };
}

/**
 * useAccordionForm
 *
 * Philosophy:
 * - All accordion logic stays inside useAccordionForm.
 * - hasErrors is a shared ref; when useSubForm sets it to true, watchDeepImmediate(hasErrors) calls expandAccordion() → open on error.
 * - accordionModel controls which panel is open.
 * - validate() calls the subform’s validate() from the parent submit flow, and expands if invalid.
 * - reportErrors() opens the accordion on error.
 */
export type AccordionFormTemplateRef = { validate: () => Promise<{ valid: boolean }>; preview: string };
export function useAccordionForm(props: { formRef: TemplateRef<AccordionFormTemplateRef> | Ref<AccordionFormTemplateRef> }) {
  const accordionModel = ref<string | string[]>();
  const accordionKey = useId();
  const hasErrors = ref(false);
  const expandAccordion = () => {
    accordionModel.value = accordionKey;
  };

  const preview = computed(() => props.formRef.value?.preview ?? '');

  const validate = async () => {
    if (!props.formRef.value) {
      throw new Error('Form reference is not set');
    }
    const { valid } = await props.formRef.value.validate();
    if (!valid) {
      expandAccordion();
    }
  };

  const reportErrors = () => {
    expandAccordion();
  };

  watchDeepImmediate(hasErrors, () => {
    if (hasErrors.value) {
      reportErrors();
    }
  });

  return {
    accordionModel,
    accordionKey,
    preview,
    validate,
    expandAccordion,
    reportErrors,
    hasErrors,
  };
}

export const navigateToFirstInvalidAccordion = () => {
  if (import.meta.client) {
    nextTick(() => {
      const firstOpen = document.querySelector('[data-state="open"]');
      if (firstOpen) firstOpen.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
};
