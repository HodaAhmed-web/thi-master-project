<script>
import { layoutComputed } from "@/state/helpers";
import Vertical from "./vertical";
import Horizontal from "./horizontal";
import socketEvents from "@/components/webSocket/socketEvents";

export default {
  components: { Vertical, Horizontal, socketEvents },
  data() {
    return {};
  },
  computed: {
    ...layoutComputed
  },
  methods: {},
};
</script>

<template>
  <div>
    <vertical v-if="layoutType === 'vertical'" :layout="layoutType">
      <slot />
    </vertical>

    <Horizontal v-if="layoutType === 'horizontal'" :layout="layoutType">
      <slot />
    </Horizontal>

    <socketEvents/>
  </div>
</template>
