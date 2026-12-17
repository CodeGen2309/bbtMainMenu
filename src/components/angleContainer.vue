<script setup>
import { ref } from 'vue';

const props = defineProps({
  direction: { default: 'left' }
})

const dirClass = ref(`angle-${props.direction}`)

</script>


<template>
  <div class="angle" :class="dirClass">
    <div class="angle--transformer">
      <div class="angle--content">
        <slot>Декоративный конетйнер</slot>
      </div>
    </div>
  </div>
</template>



<style>
.angle {}

.angle--transformer {
  background-color: white;
}

.angle-right .angle--transformer {
  transform: skewX(40deg);
}

.angle-right .angle--content {
  transform: skewX(-40deg);
}

.angle-left .angle--transformer{
  transform: skewX(-40deg);
}

.angle-left .angle--content {
  transform: skewX(40deg);
}

.angle--content {
  padding: 10px 30px;
}


</style>
