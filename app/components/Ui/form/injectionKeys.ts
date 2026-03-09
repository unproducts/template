import type { InjectionKey } from 'vue';

export const FORM_ITEM_INJECTION_KEY = Symbol() as InjectionKey<string>;
export const CUSTOM_FORM_ERRORS_INJECTION_KEY = Symbol('customFormErrors') as InjectionKey<Ref<Partial<Record<string, string | undefined>>>>;
