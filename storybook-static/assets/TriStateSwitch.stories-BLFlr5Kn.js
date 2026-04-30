import{n as e}from"./chunk-BneVvdWh.js";import{a as t,d as n,g as r,h as i,i as a,m as o,o as s,r as c,s as l,t as u,u as d}from"./vue.esm-bundler-DXfBW_ZA.js";var f,p,m,h=e((()=>{u(),f=[`aria-checked`,`aria-disabled`,`disabled`],p={for:`switch-button`,id:`switch-label`},m=l({name:`TriStateSwitch`,__name:`TriStateSwitch`,props:{label:{type:String,default:`label`},disabled:{type:Boolean,default:!1},modelValue:{type:Boolean,default:null,validator:e=>e===null||typeof e==`boolean`},color:{type:String,default:`blue`,validator:e=>typeof CSS>`u`||typeof CSS.supports!=`function`?!0:CSS.supports(`color`,e)},indeterminateMode:{type:Boolean,default:!0},dark:{type:Boolean,default:!1}},emits:[`update:modelValue`],setup(e,{emit:l}){c(t=>({v07aefd2e:e.color}));let u=e,m=l,h=a(()=>u.indeterminateMode?[!1,null,!0]:[!1,!0]),g=o(h.value.indexOf(u.modelValue)>=0?h.value.indexOf(u.modelValue):+!!u.indeterminateMode),_=a(()=>h.value[g.value]);function v(){u.disabled||y(1)}function y(e){let t=h.value.length;g.value=(g.value+e+t)%t,m(`update:modelValue`,_.value)}function b(e){u.disabled||([`Enter`,` `,`ArrowRight`,`ArrowDown`].includes(e.key)?(e.preventDefault(),y(1)):[`ArrowLeft`,`ArrowUp`].includes(e.key)?(e.preventDefault(),y(-1)):e.key===`Home`?(e.preventDefault(),g.value=0,m(`update:modelValue`,_.value)):e.key===`End`&&(e.preventDefault(),g.value=h.value.length-1,m(`update:modelValue`,_.value)))}return n(()=>u.modelValue,e=>{let t=h.value.indexOf(e);g.value=t>=0?t:+!!u.indeterminateMode}),n(()=>u.indeterminateMode,()=>{let e=h.value.indexOf(u.modelValue);g.value=e>=0?e:+!!u.indeterminateMode}),(n,a)=>(d(),s(`div`,null,[t(`button`,{role:`switch`,"aria-checked":_.value===null?`mixed`:_.value?`true`:`false`,"aria-disabled":e.disabled?`true`:`false`,"aria-labelledby":`switch-label`,onClick:v,id:`switch-button`,type:`button`,class:i([`switch`,{indeterminate:_.value===null,on:_.value===!0,disabled:e.disabled===!0,dark:u.dark}]),onKeydown:b,tabindex:`0`,disabled:e.disabled},null,42,f),t(`label`,p,r(e.label),1)]))}})})),g=e((()=>{})),_,v=e((()=>{_=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n}})),y,b=e((()=>{h(),h(),g(),v(),y=_(m,[[`__scopeId`,`data-v-ef98f181`]]),m.__docgenInfo=Object.assign({displayName:m.name??m.__name},{name:`TriStateSwitch`,exportName:`default`,displayName:`TriStateSwitch`,description:``,tags:{},props:[{name:`label`,type:{name:`string`},defaultValue:{func:!1,value:`'label'`}},{name:`disabled`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`modelValue`,type:{name:`boolean | null`},defaultValue:{func:!1,value:`null`}},{name:`color`,type:{name:`string`},defaultValue:{func:!1,value:`'blue'`}},{name:`indeterminateMode`,type:{name:`boolean`},defaultValue:{func:!1,value:`true`}},{name:`dark`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}}],events:[{name:`update:modelValue`}],sourceFiles:[`C:/Users/gyous/Documents/projekty/tri-state-switch/src/components/TriStateSwitch.vue`]})})),x,S,C,w,T,E,D,O,k;e((()=>{b(),x={title:`Components/TriStateSwitch`,component:y,parameters:{docs:{description:{component:`TriStateSwitch is a three‑state toggle component that supports true, false, and null values. It is fully controlled via v-model, supports keyboard interactions, and includes an optional disabled mode. This component is useful for filters, permission matrices, and any UI that requires an indeterminate state.`}}},argTypes:{modelValue:{control:{type:`select`},options:[!0,!1,null]},disabled:{control:`boolean`}}},S=e=>({components:{TriStateSwitch:y},setup(){return{args:e}},template:`<TriStateSwitch v-bind="args" />`}),C=S.bind({}),C.args={modelValue:null,disabled:!1},w=S.bind({}),w.args={modelValue:!0,disabled:!1},T=S.bind({}),T.args={modelValue:!1,disabled:!1},E=S.bind({}),E.args={modelValue:null,disabled:!1},D=S.bind({}),D.args={modelValue:!0,disabled:!0},O=S.bind({}),O.args={modelValue:null,disabled:!0},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`args => ({
  components: {
    TriStateSwitch
  },
  setup() {
    return {
      args
    };
  },
  template: \`<TriStateSwitch v-bind="args" />\`
})`,...O.parameters?.docs?.source}}},k=[`Default`,`Checked`,`Unchecked`,`Indeterminate`,`DisabledChecked`,`DisabledIndeterminate`]}))();export{w as Checked,C as Default,D as DisabledChecked,O as DisabledIndeterminate,E as Indeterminate,T as Unchecked,k as __namedExportsOrder,x as default};