import type {
  Props as UPopconfirmProps,
  Emits as UPopconfirmEmits,
  Slots as UPopconfirmSlots,
} from './UPopconfirm.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';


declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UPopconfirm?: UiloComponentDefault<UPopconfirmProps, UPopconfirmEmits, UPopconfirmSlots>;
  }
}
