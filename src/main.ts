import { ElLoading } from "element-plus";
import "element-plus/es/components/loading/style/css";
import "element-plus/theme-chalk/base.css";
import { createApp } from "vue";
import App from "./App.vue";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const app = createApp(App).use(ElLoading).mount("#app");
