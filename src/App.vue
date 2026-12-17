<script setup>
  import AngleContainer from '@/components/angleContainer.vue';
</script>


<template>
  <section class="bbtMenu">
    <AngleContainer 
      class="bbtMenu--header bbtMenu--header-left"
    >
      ПЛАШКА СЛЕВА    
    </AngleContainer>

    <AngleContainer 
      class="bbtMenu--header bbtMenu--header-right"
      direction="right"
    >
      ПЛАШКА СПРАВА
    </AngleContainer>

    <RouterView />
  </section>
</template>


<style scoped>
  .bbtMenu{
    position: relative;
    max-width: 100vw;
    max-height: 100vh;
    overflow: scroll;
    padding: 10px;
  }

  .bbtMenu--header {
    position: fixed;
    margin: 0 -20px;
    z-index: 9;
  }

  .bbtMenu--header-left { top: 0; left: 0; }
  .bbtMenu--header-right { top: 0; right: 0; }
</style>
