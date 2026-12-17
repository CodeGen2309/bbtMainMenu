import apirator from "@/lib/apirator";
import { reactive } from "vue";

const state = reactive({
   items: []
})


export const menuStore = {
   async getMenu() {
      if (state.items.length != 0) { return state }
      state.items = await apirator.getMenuItems().then(res => res.json())
      return state
   }
}
