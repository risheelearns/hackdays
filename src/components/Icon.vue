<template>
  <HugeiconsIcon :icon="iconData" :size="size" :color="color" :strokeWidth="strokeWidth" />
</template>

<script>
import { HugeiconsIcon } from '@hugeicons/vue'
import * as allIcons from '@hugeicons/core-free-icons'

export default {
  name: 'Icon',
  components: { HugeiconsIcon },
  props: {
    name: { type: String, required: true },
    size: { type: Number, default: 20 },
    color: { type: String, default: 'currentColor' },
    strokeWidth: { type: Number, default: 1.5 }
  },
  computed: {
    iconData() {
      return allIcons[this.name] || allIcons['InformationCircleIcon']
    }
  }
}
</script>
