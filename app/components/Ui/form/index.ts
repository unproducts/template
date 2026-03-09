/**
 * Form UI components integrated with Vee Validate.
 *
 * ## Custom form errors
 *
 * Vee Validate does not reliably surface **refinement** errors (e.g. Zod `.refine()`) on
 * specific fields, so validation messages from refinements can disappear or not show next
 * to the right field. Custom form errors let a parent form provide its own error messages
 * keyed by field name; those messages are shown by `FormMessage` in place of (or in
 * addition to) Vee Validate’s field errors.
 *
 * ### How it works
 *
 * 1. **Provide** – In the component that owns the form (e.g. your EditOrCreate page),
 *    create a ref keyed by field name and provide it with `CUSTOM_FORM_ERRORS_INJECTION_KEY`:
 *
 *    ```ts
 *    const customFormErrors = ref<Partial<Record<string, string | undefined>>>({});
 *    provide(CUSTOM_FORM_ERRORS_INJECTION_KEY, customFormErrors);
 *    ```
 *
 * 2. **Set errors** – When you run custom validation (e.g. after applying refinements),
 *    set messages by field name:
 *
 *    ```ts
 *    customFormErrors.value = {};
 *    refinements.forEach((r) => {
 *      if (!r.predicate(form.values)) {
 *        const path = r.options.path[0]; // e.g. 'onwardTransferCountries'
 *        customFormErrors.value[path] = r.options.message;
 *      }
 *    });
 *    ```
 *
 * 3. **Display** – Each `FormMessage` lives inside a `FormField` with a `name`. The
 *    form field composable `useFormField()` injects `customFormErrors`, resolves the
 *    current field name with `toValue(name)`, and exposes an `error` that is
 *    `customFormErrors.value[name] ?? useFieldError(name)`. So the message shown is
 *    the custom one for that field, or the normal Vee Validate error if no custom
 *    error is set.
 *
 * 4. **Reset** – Clear or reset `customFormErrors.value` (e.g. to `{}`) when starting
 *    a new validation pass or when the user fixes the form, so old refinement messages
 *    don’t stick around.
 *
 * ### Usage summary
 *
 * - Export: `CUSTOM_FORM_ERRORS_INJECTION_KEY` from this module.
 * - Provide: a `Ref<Partial<Record<string, string | undefined>>>` (e.g. a ref of object
 *   keyed by field names, values are error strings or undefined).
 * - Use: same form structure as usual; `FormField` + `FormItem` + `FormMessage`. Custom
 *   errors are merged by field name inside `useFormField`, so no extra props on
 *   `FormMessage` are required.
 */

export { default as FormControl } from './FormControl.vue';
export { default as FormDescription } from './FormDescription.vue';
export { default as FormItem } from './FormItem.vue';
export { default as FormLabel } from './FormLabel.vue';
export { default as FormMessage } from './FormMessage.vue';
export { FORM_ITEM_INJECTION_KEY, CUSTOM_FORM_ERRORS_INJECTION_KEY } from './injectionKeys';
export { Form, Field as FormField, FieldArray as FormFieldArray } from 'vee-validate';
