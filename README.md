# TriStateSwitch

A customizable Vue 3 component that implements a 3-state switch (toggle) with three distinct states: `true`, `false`, and `null` (indeterminate). Perfect for scenarios where you need to represent an intermediate or undefined state.

## Features

✨ **Three-State Support** - States: `true` (on), `false` (off), and `null` (indeterminate/mixed)
♿ **Fully Accessible** - ARIA labels and keyboard navigation support
⌨️ **Keyboard Navigation** - Arrow keys, Space, Enter, Home, and End key support
🎨 **Customizable Styling** - Support for custom colors and dark mode
🌓 **Dark Mode** - Built-in dark theme support
🔒 **Disabled State** - Optional disabled state for inactive switches
🎭 **Optional Indeterminate Mode** - Toggle between 2-state and 3-state behavior
✨ **Smooth Animations** - Elegant transitions for state changes
📦 **TypeScript Support** - Fully typed component

## Project Setup

### Install Dependencies

```sh
npm install
```

## Component Documentation

### Basic Usage

```vue
<template>
  <TriStateSwitch v-model="switchState" label="Enable Feature" />
</template>

<script setup lang="ts">
  import { ref } from "vue";
  import TriStateSwitch from "@/components/TriStateSwitch.vue";

  const switchState = ref(null); // null, true, or false
</script>
```

### Props

| Prop                | Type              | Default   | Description                                            |
| ------------------- | ----------------- | --------- | ------------------------------------------------------ |
| `modelValue`        | `boolean \| null` | `null`    | The current state of the switch (v-model compatible)   |
| `label`             | `string`          | `'label'` | The label text displayed next to the switch            |
| `disabled`          | `boolean`         | `false`   | Whether the switch is disabled                         |
| `color`             | `string`          | `'blue'`  | CSS color for the active state (any valid CSS color)   |
| `indeterminateMode` | `boolean`         | `true`    | Enable 3-state mode; set to `false` for 2-state toggle |
| `dark`              | `boolean`         | `false`   | Enable dark theme                                      |

### Events

| Event               | Payload           | Description                           |
| ------------------- | ----------------- | ------------------------------------- |
| `update:modelValue` | `boolean \| null` | Emitted when the switch state changes |

### Examples

#### Basic Switch with Label

```vue
<TriStateSwitch v-model="isEnabled" label="Dark Mode" />
```

#### Disabled Switch

```vue
<TriStateSwitch v-model="status" label="Feature" disabled />
```

#### Custom Color and Dark Mode

```vue
<TriStateSwitch v-model="permission" label="Admin Access" color="red" dark />
```

#### 2-State Toggle (No Indeterminate)

```vue
<TriStateSwitch
  v-model="checked"
  label="Accept Terms"
  :indeterminate-mode="false"
/>
```

### Keyboard Navigation

The component is fully keyboard accessible:

- **Space/Enter** - Toggle to next state
- **Arrow Right/Down** - Move to next state
- **Arrow Left/Up** - Move to previous state
- **Home** - Set to first state (off)
- **End** - Set to last state (on)

### Accessibility

The component includes proper ARIA attributes:

- `role="switch"` - Semantic switch role
- `aria-checked` - Reports current state (true/false/mixed)
- `aria-disabled` - Reports disabled state
- `aria-labelledby` - Links to associated label

## Development

### Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

### Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Run Storybook

View component stories and interactive documentation:

```sh
npm run storybook
```

Storybook will open at `http://localhost:6006`

### Build Storybook

```sh
npm run build-storybook
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## License

MIT

## Live Demo

https://tristateswitch.vercel.app
