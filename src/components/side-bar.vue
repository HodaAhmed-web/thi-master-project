<script>
// import simplebar from "simplebar-vue";

import SideNav from "./side-nav";
import { layoutComputed } from "@/state/helpers";

export default {
  components: { SideNav },
  props: {
    isCondensed: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      required: true
    },
    width: {
      type: String,
      required: true
    }
  },
  computed: {
    ...layoutComputed
  },
  data() {
    return {
      settings: {
        minScrollbarLength: 60
      },
      widthss: this.$store ? this.$store.state.layout.layoutWidth : {} || {}
    };
  },
  methods: {},
  mounted() {
  },
  watch: {
    type: {
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          switch (newVal) {
            case "dark":
              document.body.setAttribute("data-sidebar", "dark");
              document.body.removeAttribute("data-topbar");
              document.body.removeAttribute("data-sidebar-size");
              break;
            case "light":
              document.body.setAttribute("data-topbar", "dark");
              document.body.removeAttribute("data-sidebar");
              document.body.removeAttribute("data-sidebar-size");
              document.body.classList.remove("vertical-collpsed");
              break;
            case "compact":
              document.body.setAttribute("data-sidebar-size", "small");
              document.body.setAttribute("data-sidebar", "dark");
              document.body.classList.remove("vertical-collpsed");
              document.body.removeAttribute("data-topbar", "dark");
              break;
            case "icon":
              document.body.setAttribute("data-keep-enlarged", "true");
              document.body.classList.add("vertical-collpsed");
              document.body.setAttribute("data-sidebar", "dark");
              document.body.removeAttribute("data-topbar", "dark");
              break;
            case "colored":
              document.body.setAttribute("data-sidebar", "colored");
              document.body.removeAttribute("data-keep-enlarged");
              document.body.classList.remove("vertical-collpsed");
              document.body.removeAttribute("data-sidebar-size");
              break;
            default:
              document.body.setAttribute("data-sidebar", "dark");
              break;
          }
        }
      }
    },
    width: {
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          switch (newVal) {
            case "boxed":
              document.body.setAttribute("data-layout-size", "boxed");
              break;
            case "fluid":
              document.body.setAttribute("data-layout-mode", "fluid");
              document.body.removeAttribute("data-layout-size");
              break;
            default:
              document.body.setAttribute("data-layout-mode", "fluid");
              break;
          }
        }
      }
    },
    isCondensed: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.$nextTick(() => {
            this.$refs.sidenav.$el.classList.remove('ps');
          })
        }
      }
    }
  }
};
</script>

<template>
  <!-- ========== Left Sidebar Start ========== -->
  <div class="vertical-menu">
    <perfect-scrollbar v-if="!isCondensed" :settings="settings" class="h-1002" style="height: 100%; overflow: scroll;">
      <SideNav />
    </perfect-scrollbar>

    <perfect-scrollbar ref="sidenav" v-else class="h-1003">
      <SideNav />
    </perfect-scrollbar>
  </div>
  <!-- Left Sidebar End -->
</template>

<style lang="scss">
.vertical-menu{
  // overflow: auto;
  // overflow-x: auto;
  top:90px!important;
  margin-left:27px;
  margin-bottom:24px;
  width: 233px!important;
  // right: 500px;
  border-radius: 8px;
}
#sidebar-menu ul li a{
  font-family: 'Lato'!important;
font-style: normal;
font-weight: 500!important;
font-size: 14px!important;
line-height: 28px!important;
align-items: center;
letter-spacing: 0.5px!important;
color: rgba(0, 0, 0, 0.38)!important;
}
a.side-nav-link-ref.router-link-exact-active.router-link-active.active span {
  font-family: 'Lato'!important;
font-style: normal;
font-weight: 700!important;
font-size: 14px!important;
line-height: 28px!important;

align-items: center!important;
letter-spacing: 0.5px!important;

color: #103F5E!important;
}
a.is-parent.has-arrow.mm-active.mm-collapsed span {
  font-family: 'Lato'!important;
font-style: normal;
font-weight: 700!important;
font-size: 14px!important;
line-height: 28px!important;

align-items: center!important;
letter-spacing: 0.5px!important;

color: #103F5E!important; 
}
a.is-parent.has-arrow.mm-active span {
  font-family: 'Lato'!important;
font-style: normal;
font-weight: 700!important;
font-size: 14px!important;
line-height: 28px!important;

align-items: center!important;
letter-spacing: 0.5px!important;

color: #103F5E!important; 
}
#sidebar-menu ul li ul.sub-menu{
 
a.side-nav-link-ref.router-link-exact-active.router-link-active.active {
  font-family: 'Lato'!important;
font-style: normal!important;
font-weight: 400!important;
font-size: 14px!important;
line-height: 28px!important;


letter-spacing: 0.5px;

color: #103F5E!important;
}

}

</style>