import TriStateSwitch from "../components/TriStateSwitch.vue";

export default {
  title: "Components/TriStateSwitch",
  component: TriStateSwitch,
  parameters: {
    docs: {
      description: {
        component:
          "TriStateSwitch is a three‑state toggle component that supports true, false, and null values. It is fully controlled via v-model, supports keyboard interactions, and includes an optional disabled mode. This component is useful for filters, permission matrices, and any UI that requires an indeterminate state.",
      },
    },
  },
  argTypes: {
    modelValue: {
      control: { type: "select" },
      options: [true, false, null],
    },
    disabled: {
      control: "boolean",
    },
  },
};

const Template = (args) => ({
  components: { TriStateSwitch },
  setup() {
    return { args };
  },
  template: `<TriStateSwitch v-bind="args" />`,
});

export const Default = Template.bind({});
Default.args = {
  modelValue: null,
  disabled: false,
};

export const Checked = Template.bind({});
Checked.args = {
  modelValue: true,
  disabled: false,
};

export const Unchecked = Template.bind({});
Unchecked.args = {
  modelValue: false,
  disabled: false,
};

export const Indeterminate = Template.bind({});
Indeterminate.args = {
  modelValue: null,
  disabled: false,
};

export const DisabledChecked = Template.bind({});
DisabledChecked.args = {
  modelValue: true,
  disabled: true,
};

export const DisabledIndeterminate = Template.bind({});
DisabledIndeterminate.args = {
  modelValue: null,
  disabled: true,
};
