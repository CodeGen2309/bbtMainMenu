<script setup>
import { menuStore } from "@/stores/menu";
import { onMounted, ref, toRaw } from 'vue';


const menuList = ref([
  {
    ID: "538",
    NAME: "Строительные материалы",
    SORT: "500",
    DEPTH_LEVEL: "1",
    ITEMS: [],
  }
]);


const activeMenu = ref({
  ID: "538",
  NAME: "Строительные материалы",
  SORT: "500",
  DEPTH_LEVEL: "1",

  ITEMS: [
    {
      ID: 170369,
      NAME: "Интернет-магазин",
      CODE: "",
      SORT: 100,
      DETAIL_PICTURE: 246975,
      MENU_ITEM_LINK: "",
      PICTURE_FILE: ""
    }
  ]
});


onMounted(async () => {
  menuList.value = await menuStore.getMenu();
  activeMenu.value = menuList.value.items[1]
})
</script>



<template>
<section class="bbtMenu">
  <div class="bbtMenu--item" v-for="item in activeMenu.ITEMS" :key="item.id">
    <p class="bbtMenu--itemTitle">{{ item.NAME }}</p>
    <img class="bbtMenu--itemImg" :src="item.PICTURE_FILE" alt="">
  </div>
</section>
</template>



<style scoped>
  .bbtMenu {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    padding: 40px;
  }

  .bbtMenu--item {
    margin: 20px;
  }

  .bbtMenu--itemImg {
    width: 300px; height: 300px;
    object-fit: cover;
    box-shadow: 1px 1px 5px rgba(0, 0, 0, .3);
  }
</style>
