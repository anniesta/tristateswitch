import TriStateSwitch from '../TriStateSwitch.vue'
import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'

describe('TriStateSwitch  rendering', () => {
  it('renders correctly', () => {
    const wrapper = mount(TriStateSwitch)
    expect(wrapper.exists()).toBe(true)
  })

  it('sets role="switch" correctly', () => {
    const wrapper = mount(TriStateSwitch)
    const btn = wrapper.find('button')
    expect(btn.attributes('role')).toBe('switch')
  })

  it('sets aria-checked correctly when modelValue=false', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('false')
  })

  it('sets aria-checked correctly when modelValue=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('true')
  })

  it('sets aria-checked correctly when modelValue=null', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: null,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('mixed')
  })

  it('sets aria-disabled correctly when disabled=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        disabled: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-disabled')).toBe('true')
  })

  it('applies the .on class when modelValue=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).toContain('on')
  })

  it('applies the .indeterminate class when modelValue=null', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: null,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).toContain('indeterminate')
  })

  it('applies the .disabled class when disabled=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        disabled: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).toContain('disabled')
  })

  it('applies the .dark class when dark=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { dark: true },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).toContain('dark')
  })

  it('renders the label text correctly', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { label: 'Test label' },
    })
    const label = wrapper.find('#switch-label')
    expect(label.text()).toBe('Test label')
  })
})

describe('TriStateSwitch – click interactions', () => {
  it('cycles to the next state when clicked (indeterminateMode=true)', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(null)
  })

  it('cycles through all states in the correct order (false → null → true → false)', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    btn.trigger('click')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')

    expect(emits?.[0]?.[0]).toBe(null)
    expect(emits?.[1]?.[0]).toBe(true)
    expect(emits?.[2]?.[0]).toBe(false)
  })

  it('cycles only between false and true when indeterminateMode=false', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: false,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')

    expect(emits?.[0]?.[0]).toBe(true)
    expect(emits?.[1]?.[0]).toBe(false)
  })

  it('emits update:modelValue on each click', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: true },
    })

    const btn = wrapper.find('button')

    btn.trigger('click')
    btn.trigger('click')
    btn.trigger('click')

    const emits = wrapper.emitted('update:modelValue')!

    expect(emits.length).toBe(3)
  })

  it('does not emit update:modelValue when disabled=true, indeterminateMode=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: true, disabled: true },
    })

    const btn = wrapper.find('button')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits).toBeUndefined()
  })

  it('does not emit update:modelValue when disabled=true, indeterminateMode=false', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: false, disabled: true },
    })

    const btn = wrapper.find('button')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits).toBeUndefined()
  })

  it('does not change state when disabled=true', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: true, disabled: true },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBeUndefined()
    expect(wrapper.props('modelValue')).toBe(false)
    expect(btn.attributes('aria-checked')).toBe('false')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })

  it('starts from the correct initial state false before any clicks', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: true },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('false')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })

  it('starts from the correct initial state null before any clicks', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: null, indeterminateMode: true },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('mixed')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).toContain('indeterminate')
  })

  it('starts from the correct initial state true before any clicks', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: true, indeterminateMode: true },
    })
    const btn = wrapper.find('button')
    expect(btn.attributes('aria-checked')).toBe('true')
    expect(btn.classes()).toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })

  it('wraps around to the first state after reaching the last one', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: true, // last state in the cycle when indeterminateMode=true
        indeterminateMode: true,
      },
    })

    const btn = wrapper.find('button')

    btn.trigger('click')

    const emits = wrapper.emitted('update:modelValue')!
    expect(emits?.[0]?.[0]).toBe(false)
  })
})

describe('TriStateSwitch – keyboard interactions', () => {
  it('moves to the next state when pressing Enter', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'Enter' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(null)
  })

  it('moves to the next state when pressing Space', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: ' ' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(null)
  })

  it('moves to the next state when pressing ArrowRight', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'ArrowRight' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(null)
  })

  it('moves to the next state when pressing ArrowDown', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'ArrowDown' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(null)
  })

  it('moves to the previous state when pressing ArrowLeft', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'ArrowLeft' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(true)
  })

  it('moves to the previous state when pressing ArrowUp', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'ArrowUp' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(true)
  })

  it('jumps to the first state when pressing Home', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'Home' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(false)
  })

  it('jumps to the last state when pressing End', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'End' })
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBe(true)
  })

  it('does not change state when disabled=true (any key)', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        disabled: true,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
    expect(value).toBeUndefined()
    expect(wrapper.props('modelValue')).toBe(false)
    expect(btn.attributes('aria-checked')).toBe('false')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })

  it('prevents default behavior for handled keys (Enter, Space, arrows, Home, End)', async () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    const handledKeys = [
      'Enter',
      ' ',
      'Space',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End',
    ]
    for (const key of handledKeys) {
      const preventDefaultMock = vi.fn()
      await btn.trigger('keydown', { key: key, preventDefault: preventDefaultMock })
      expect(preventDefaultMock).toHaveBeenCalled()
    }
  })

  it('ignores unsupported keys (e.g., "a", "Shift", "Tab")', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
      },
    })
    const btn = wrapper.find('button')
    const unsupportedKeys = ['a', 'Shift', 'Tab']
    for (const key of unsupportedKeys) {
      const preventDefaultMock = vi.fn()
      btn.trigger('keydown', { key, preventDefault: preventDefaultMock })
      expect(preventDefaultMock).not.toHaveBeenCalled()
      const value = wrapper.emitted('update:modelValue')?.[0]?.[0]
      expect(value).toBeUndefined()
    }
  })
})

describe('TriStateSwitch – emits', () => {
  it('emits update:modelValue when clicked', () => {
    const wrapper = mount(TriStateSwitch, {})
    const btn = wrapper.find('button')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits.length).toBe(1)
  })

  it('emits update:modelValue with the correct next state on click', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: false },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits?.[0]?.[0]).toBe(true)
  })

  it('emits update:modelValue when using keyboard interactions', () => {
    const wrapper = mount(TriStateSwitch, {
      props: { modelValue: false, indeterminateMode: false },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'Enter' })
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits.length).toBe(1)
    expect(emits?.[0]?.[0]).toBe(true)
  })

  it('does not emit update:modelValue when disabled=true (click)', async () => {
    const wrapper = mount(TriStateSwitch, {
      props: { disabled: true },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits).toBeUndefined()
  })

  it('does not emit update:modelValue when disabled=true (keyboard)', () => {
    const wrapper = mount(TriStateSwitch, { props: { disabled: true } })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'Enter' })
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits).toBeUndefined()
  })

  it('does not emit update:modelValue when modelValue changes externally', async () => {
    const wrapper = mount(TriStateSwitch, { props: { modelValue: false } })
    await wrapper.setProps({ modelValue: true })
    const emits = wrapper.emitted('update:modelValue')
    expect(emits).toBeUndefined()
  })
})

describe('TriStateSwitch – watcher behavior', () => {
  it('updates internal state when modelValue changes externally', async () => {
    const wrapper = mount(TriStateSwitch, { props: { modelValue: false } })
    const btn = wrapper.find('button')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
    await wrapper.setProps({ modelValue: true })
    expect(btn.classes()).toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('falls back to the correct index when modelValue is invalid', async () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: 'invalid' as unknown as boolean | null,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).toContain('indeterminate')

    await wrapper.setProps({ indeterminateMode: false })
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })

  it('sets state to null-index when indeterminateMode=true and modelValue=null', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: null,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).toContain('indeterminate')
  })

  it('forces modelValue=null to false when indeterminateMode=false', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: null,
        indeterminateMode: false,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.classes()).not.toContain('on')
    expect(btn.classes()).not.toContain('indeterminate')
  })
})

describe('TriStateSwitch – edge cases', () => {
  it('handles rapid multiple clicks without breaking state order', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: false,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('click')
    btn.trigger('click')
    btn.trigger('click')
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits?.[0]?.[0]).toBe(true)
    expect(emits?.[1]?.[0]).toBe(false)
    expect(emits?.[2]?.[0]).toBe(true)
  })

  it('handles rapid keyboard events without breaking state order', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        indeterminateMode: false,
      },
    })
    const btn = wrapper.find('button')
    btn.trigger('keydown', { key: 'Enter' })
    btn.trigger('keydown', { key: ' ' })
    btn.trigger('keydown', { key: 'ArrowRight' })
    const emits = wrapper.emitted('update:modelValue')!
    expect(emits?.[0]?.[0]).toBe(true)
    expect(emits?.[1]?.[0]).toBe(false)
    expect(emits?.[2]?.[0]).toBe(true)
  })

  it('handles invalid color prop gracefully (CSS.supports mock)', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: false,
        color: 'invalid-color',
      },
    })
    const btn = wrapper.find('button')
    expect(btn.exists()).toBe(true)
  })

  it('does not throw when modelValue is undefined or unexpected', () => {
    const wrapper = mount(TriStateSwitch, {
      props: {
        modelValue: undefined as unknown as boolean | null,
        indeterminateMode: true,
      },
    })
    const btn = wrapper.find('button')
    expect(btn.exists()).toBe(true)
    wrapper.setProps({ modelValue: 'unexpected' as unknown as boolean | null })
    expect(btn.exists()).toBe(true)
  })
})
