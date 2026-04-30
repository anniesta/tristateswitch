<template>
  <div>
    <button
      role="switch"
      :aria-checked="stateValue === null ? 'mixed' : stateValue ? 'true' : 'false'"
      :aria-disabled="disabled ? 'true' : 'false'"
      aria-labelledby="switch-label"
      @click="handleClick"
      id="switch-button"
      type="button"
      class="switch"
      :class="{
        indeterminate: stateValue === null,
        on: stateValue === true,
        disabled: disabled === true,
        dark: props.dark,
      }"
      @keydown="handleKeyDown"
      tabindex="0"
      :disabled="disabled"
    ></button>
    <label for="switch-button" id="switch-label">{{ label }}</label>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { PropType } from 'vue'

defineOptions({
  name: 'TriStateSwitch',
})

const props = defineProps({
  label: { type: String, default: 'label' },
  disabled: { type: Boolean, default: false },
  modelValue: {
    type: Boolean as PropType<boolean | null>,
    default: null,
    validator: (value: boolean | null) => value === null || typeof value === 'boolean',
  },
  color: {
    type: String,
    default: 'blue',
    validator: (value: string) => {
      if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return true
      return CSS.supports('color', value)
    },
  },
  indeterminateMode: { type: Boolean, default: true },
  dark: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const states = computed(() => {
  return props.indeterminateMode ? [false, null, true] : [false, true]
})
const currentStateIndex = ref(
  states.value.indexOf(props.modelValue) >= 0
    ? states.value.indexOf(props.modelValue)
    : props.indeterminateMode
      ? 1
      : 0,
)
const stateValue = computed(() => {
  return states.value[currentStateIndex.value]
})

function handleClick() {
  if (props.disabled) return
  changeState(1)
}

function changeState(delta: number) {
  const length = states.value.length
  currentStateIndex.value = (currentStateIndex.value + delta + length) % length
  emit('update:modelValue', stateValue.value)
}

function handleKeyDown(event: KeyboardEvent) {
  if (props.disabled) return

  const forwardKeys = ['Enter', ' ', 'ArrowRight', 'ArrowDown']
  const backwardKeys = ['ArrowLeft', 'ArrowUp']

  if (forwardKeys.includes(event.key)) {
    event.preventDefault()
    changeState(1)
  } else if (backwardKeys.includes(event.key)) {
    event.preventDefault()
    changeState(-1)
  } else if (event.key === 'Home') {
    event.preventDefault()
    currentStateIndex.value = 0
    emit('update:modelValue', stateValue.value)
  } else if (event.key === 'End') {
    event.preventDefault()
    currentStateIndex.value = states.value.length - 1
    emit('update:modelValue', stateValue.value)
  }
}

watch(
  () => props.modelValue,
  (newValue) => {
    const result = states.value.indexOf(newValue)
    currentStateIndex.value = result >= 0 ? result : props.indeterminateMode ? 1 : 0
  },
)

watch(
  () => props.indeterminateMode,
  () => {
    const result = states.value.indexOf(props.modelValue)
    currentStateIndex.value = result >= 0 ? result : props.indeterminateMode ? 1 : 0
  },
)
</script>

<style scoped>
.switch {
  --track-bg: lightgray;
  --thumb-bg: gray;
  --track-on: color-mix(in srgb, v-bind('color') 70%, black 30%);
  --track-on-hover-shadow: color-mix(in srgb, v-bind('color') 13%, transparent);

  background-color: var(--track-bg);
  width: 50px;
  height: 16px;
  border-radius: 20px;
  border: none;
  padding: 0;
  cursor: pointer;
  margin: 0px 10px 0px 0px;
  transition: background-color 0.6s ease;
}
.switch.dark {
  --track-bg: #333;
  --thumb-bg: #999;
  --track-on: color-mix(in srgb, v-bind('color') 90%, white 10%);
  --track-on-hover-shadow: color-mix(in srgb, v-bind('color') 20%, transparent);
}
.switch::before {
  content: '';
  display: block;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: var(--thumb-bg);
  transform: translateY(-3px);
  transition:
    transform 0.6s ease,
    background-color 0.6s ease;
  -webkit-box-shadow: 0px 0px 10px -1px rgba(0, 0, 0, 0.92);
  box-shadow: 0px 0px 10px -1px rgba(0, 0px, 0, 0.92);
}

.switch:hover::before {
  -webkit-box-shadow:
    0px 0px 0px 2px rgba(0, 0, 0, 0.13),
    0px 0px 0px 4px rgba(0, 0, 0, 0.15),
    0px 0px 0px 6px rgba(0, 0, 0, 0.13);
  box-shadow:
    0px 0px 0px 2px rgba(0, 0, 0, 0.13),
    0px 0px 0px 4px rgba(0, 0, 0, 0.15),
    0px 0px 0px 6px rgba(0, 0, 0, 0.13);
}
.switch.indeterminate::before {
  transform: translateY(-3px) translateX(14px);
  content: '?';
  color: black;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family:
    'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana,
    sans-serif;
  font-weight: bold;
  transition:
    transform 0.6s ease,
    background-color 0.6s ease;
}

.switch.on {
  background-color: var(--track-on);
}
.switch.on:hover::before {
  -webkit-box-shadow:
    0px 0px 0px 2px var(--track-on-hover-shadow),
    0px 0px 0px 4px var(--track-on-hover-shadow),
    0px 0px 0px 6px var(--track-on-hover-shadow);
  box-shadow:
    0px 0px 0px 2px var(--track-on-hover-shadow),
    0px 0px 0px 4px var(--track-on-hover-shadow),
    0px 0px 0px 6px var(--track-on-hover-shadow);
}
.switch.on::before {
  transform: translateY(-3px) translateX(28px);
  background-color: v-bind('color');
  content: '';
  transition:
    transform 0.6s ease,
    background-color 0.6s ease;
}
.switch.disabled {
  background-color: #666;
}
.switch.disabled::before {
  background-color: #444;
  color: gray;
  box-shadow: none;
  -webkit-box-shadow: none;
  cursor: not-allowed;
}
.switch.disabled:hover::before {
  box-shadow: none;
  -webkit-box-shadow: none;
  cursor: not-allowed;
}
</style>
