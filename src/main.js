import 'devextreme/dist/css/dx.common.css';
import 'devextreme/dist/css/dx.material.blue.light.css'; // dx.light.css
import "viewerjs/dist/viewer.css";
import Vue from "vue";
import { BootstrapVue, BootstrapVueIcons } from "bootstrap-vue";
import Vuelidate from "vuelidate";
import VueRouter from "vue-router";
import router from "./router/index";
import Scrollspy from "vue2-scrollspy";
import store from "@/state/store";
import App from "./App.vue";
import i18n from "./i18n";
import { Table, Datepicker, Tabs, Slider } from 'buefy';
import JsonExcel from "vue-json-excel";
import Toast from "vue-toastification";
import moment from 'vue-moment';
import momentTimezone from 'moment-timezone'
import Collapsible from 'vue-collapsible-component';
import BootstrapVueTreeview from 'bootstrap-vue-treeview'
import VueTextareaAutosize from 'vue-textarea-autosize'
import VueQrcode from '@chenfengyuan/vue-qrcode';
import ImageUploader from 'vue-image-upload-resize';
import titleMixin from './utils/mixins/titleMixin';
import DatePicker from "vue2-datepicker";
import VueTimepicker from 'vue2-timepicker'
import Multiselect from "vue-multiselect";
import Viewer from "v-viewer";
import PerfectScrollbar from 'vue2-perfect-scrollbar'
import 'vue2-perfect-scrollbar/dist/vue2-perfect-scrollbar.css'
import { MdTable, MdContent, MdRipple, MdField, MdButton, MdSwitch } from 'vue-material/dist/components'
import 'vue2-timepicker/dist/VueTimepicker.css'
// import { defineAsyncComponent } from 'vue'
import VpInput from "@/components/sharedComponents/form/Input.vue"
import VpMultiselect from "@/components/sharedComponents/form/Multiselect.vue"
import VpTreeselect from "@/components/sharedComponents/form/Treeselect.vue"
import VpTextarea from "@/components/sharedComponents/form/Textarea.vue"
import VpSwitch from "@/components/sharedComponents/form/Switch.vue"
import VpPageLoader from "@/components/sharedComponents/PageLoader.vue"
import VpMassActionTable from "@/components/sharedComponents/massaction/Table.vue"
import VpEditor from "@/components/sharedComponents/form/Editor.vue"
import VpQuillEditor from "@/components/sharedComponents/form/QuillEditor.vue"
import Editor from '@tinymce/tinymce-vue';

// socket.io
import VueSocketio from 'vue-socket.io';

Vue.use(new VueSocketio({
  // debug: true,
  connection: process.env.VUE_APP_GRID_SYNC_URL,
  vuex: {
    store,
    actionPrefix: "SOCKET_",
    mutationPrefix: "SOCKET_"
  }
})
);

// import the styles
import 'vue-collapsible-component/lib/vue-collapsible.css';
import "vue-toastification/dist/index.css";
import "@/design/index.scss";
import 'vue-material/dist/vue-material.min.css'


//Global components
Vue.component('VpPageLoader', VpPageLoader)

//Form components
Vue.component('VpInput', VpInput)
Vue.component('VpMultiselect', VpMultiselect)
Vue.component('VpTextarea', VpTextarea)
Vue.component('VpSwitch', VpSwitch)
Vue.component('VpTreeselect',VpTreeselect)
Vue.component('editor',Editor)
Vue.component('VpEditor',VpEditor)
Vue.component('VpQuillEditor',VpQuillEditor)

//Mass action
Vue.component('VpMassActionTable', VpMassActionTable)

Vue.use(VueRouter);
Vue.use(Scrollspy);
const VueScrollTo = require("vue-scrollto");
Vue.use(VueScrollTo);
Vue.config.productionTip = false;
Vue.use(BootstrapVue);
Vue.use(BootstrapVueIcons);
Vue.use(Toast);
Vue.use(moment, {
  momentTimezone
});
Vue.use(Collapsible);
Vue.use(BootstrapVueTreeview);
// buefy components
Vue.use(Table);
Vue.use(Datepicker);
Vue.use(DatePicker);
Vue.use(VueTimepicker);
Vue.component('multiselect', Multiselect);
Vue.use(Tabs);
Vue.use(Slider);
Vue.use(Vuelidate);
Vue.use(require("vue-chartist"));
Vue.use(VueTextareaAutosize);
Vue.use(ImageUploader);
Vue.use(Viewer);
Vue.use(PerfectScrollbar);
Vue.use(MdTable);
Vue.use(MdContent);
Vue.use(MdRipple);
Vue.use(MdField);
Vue.use(MdButton);
Vue.use(MdSwitch);
Vue.component("downloadExcel", JsonExcel);
Vue.component('VueQrcode', VueQrcode);
Vue.mixin(titleMixin);
Vue.use(i18n);



Vue.config.productionTip = false

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");
