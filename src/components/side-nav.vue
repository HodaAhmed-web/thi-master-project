<script>
import { mapActions, mapGetters } from "vuex";
import MetisMenu from "metismenujs/dist/metismenujs";
import { menuItems } from "./menu";
import ReactiveUser from "./reactiveUser/ReactiveUser";

export default {
  components: { ReactiveUser },
  data() {
    return {
      menuItems,
      currentUserRole: "",
      currentUserPermissions: {},
      isLtTechteam: false,
    };
  },
  watch: {
    getPassportData(data) {
      if (data && !data.active) {
        this.$bvModal.show("reactivePassportAccount");
      }
    },
  },
  mounted: function() {
    // eslint-disable-next-line no-unused-vars
    var menuRef = new MetisMenu("#side-menu");
    var links = document.getElementsByClassName("side-nav-link-ref");
    var matchingMenuItem = null;
    const paths = [];

    for (var i = 0; i < links.length; i++) {
      paths.push(links[i]["pathname"]);
    }
    var itemIndex = paths.indexOf(window.location.pathname);
    if (itemIndex === -1) {
      const strIndex = window.location.pathname.lastIndexOf("/");
      const item = window.location.pathname.substr(0, strIndex).toString();
      matchingMenuItem = links[paths.indexOf(item)];
    } else {
      matchingMenuItem = links[itemIndex];
    }

    if (matchingMenuItem) {
      matchingMenuItem.classList.add("active");
      var parent = matchingMenuItem.parentElement;

      /**
       * TODO: This is hard coded way of expading/activating parent menu dropdown and working till level 3.
       * We should come up with non hard coded approach
       */
      if (parent) {
        parent.classList.add("mm-active");
        const parent2 = parent.parentElement.closest("ul");
        if (parent2 && parent2.id !== "side-menu") {
          parent2.classList.add("mm-show");
          const parent3 = parent2.parentElement;
          if (parent3) {
            parent3.classList.add("mm-active");
            var childAnchor = parent3.querySelector(".has-arrow");
            var childDropdown = parent3.querySelector(".has-dropdown");
            if (childAnchor) childAnchor.classList.add("mm-active");
            if (childDropdown) childDropdown.classList.add("mm-active");
            const parent4 = parent3.parentElement;
            if (parent4 && parent4.id !== "side-menu") {
              parent4.classList.add("mm-show");
              const parent5 = parent4.parentElement;
              if (parent5 && parent5.id !== "side-menu") {
                parent5.classList.add("mm-active");
                const childanchor = parent5.querySelector(".is-parent");
                if (childanchor && parent5.id !== "side-menu") {
                  childanchor.classList.add("mm-active");
                }
              }
            }
          }
        }
      }
    }
  },
  computed: {
    ...mapGetters("authfack", [
      "currentEntity",
      "getUserPermissions",
      "getUserRole",
      "userDetails",
    ]),
    ...mapGetters("passport", ["getPassportData"]),
    packageType() {
      return this.currentEntity.package;
    },
    getTrimmedCompanyName() {
      const { currentEntity } = this;
      if (currentEntity && currentEntity.name)
        return currentEntity.name.length > 16
          ? `${currentEntity.name.slice(0, 16).trim()}...`
          : currentEntity.name;
      return "";
    },
    getCompanyName() {
      return this.currentEntity && this.currentEntity.name
        ? this.currentEntity.name
        : "";
    },
  },
  methods: {
    ...mapActions("passport", ["checkPassportStatus", "resetState"]),
    /**
     * Returns true or false if given menu item has child or not
     * @param item menuItem
     */
    hasItems(item) {
      return item.subItems !== undefined ? item.subItems.length > 0 : false;
    },
    onBackToPassport() {
      this.resetState();
      const passportId =
        JSON.parse(localStorage.getItem("userDetails")) &&
        JSON.parse(localStorage.getItem("userDetails")).passport_id;
      this.checkPassportStatus({ id: passportId });
    },
  },
  beforeMount() {
    this.resetState();
    this.currentUserRole = this.getUserRole?.name?.toLowerCase();
    this.currentUserPermissions = this.getUserPermissions;
    this.isLtTechteam = this.userDetails.email == "lt_techteam@visipoint.com";
  },
};
</script>
<template>
  <div id="sidebar-menu">
    <b-modal id="reactivePassportAccount" hide-footer hide-header size="lg">
      <ReactiveUser />
    </b-modal>
    <!-- Left Menu Start -->
    <div
      v-if="getCompanyName"
      class="company-name"
      v-b-tooltip
      id="companyName"
    >
      {{ getTrimmedCompanyName }} 
    </div>
    <b-tooltip
      v-if="getCompanyName && getCompanyName.length > 16"
      target="companyName"
      triggers="hover"
    >
      {{ getCompanyName }}
    </b-tooltip>
    <div class="h-line-company" v-if="getCompanyName"></div>

    <ul id="side-menu" class="metismenu list-unstyled">
      <template v-for="item in menuItems">
        <!-- Title <Ex. SYSTEM> -->
        <li
          class="menu-title"
          v-if="item.isTitle && currentUserRole == 'system admin'"
          :key="item.id"
        >
          {{ $t(item.label) }}
        </li>

        <li
          :class="{
            'disabled-list-item':
              packageType == 'Standalone' &&
              $t(item.label) != 'Sites & Devices' &&
              $t(item.label) != 'Passport Account' &&
              ($t(item.label) != 'Company Details' ||
                ($t(item.label) == 'Company Details' && !isLtTechteam)),
          }"
          v-if="
            (!item.isTitle &&
              !item.isLayout &&
              currentUserPermissions[item.acl_name] &&
              currentUserPermissions[item.acl_name].pivot &&
              currentUserPermissions[item.acl_name].pivot.allowed == 1) ||
              item.acl_name === 'passport'
          "
          :key="item.id"
        >
          <a
            v-if="hasItems(item)"
            href="javascript:void(0);"
            class="is-parent"
            :class="{ 'has-arrow': !item.badge, 'has-dropdown': item.badge }"
          >
            <span class="svg-icon" v-html="item.svg"></span>
            <!-- Side nav list with sub nav list (Ex. reporting)-->
            <span>{{ $t(item.label) }}</span>
            <span
              :class="
                `badge badge-pill badge-${item.badge.variant} float-right`
              "
              v-if="item.badge"
              >{{ $t(item.badge.text) }}</span
            >
          </a>
          <router-link
            :to="item.link"
            v-if="!hasItems(item)"
            class="side-nav-link-ref"
          >
            <!-- <i
              @click="
                $t(item.label) == 'Passport Account' && onBackToPassport()
              "
              :class="`bx ${item.icon}`"
              v-if="item.icon"
            ></i> -->
            <span
              class="svg-icon"
              v-html="item.svg"
              @click="
                $t(item.label) == 'Passport Account' && onBackToPassport()
              "
            ></span>

            <!-- Side nav list with no sub list (Ex. Users)-->
            <span
              @click="
                $t(item.label) == 'Passport Account' && onBackToPassport()
              "
              >{{ $t(item.label) }}</span
            >
            <span
              @click="
                $t(item.label) == 'Passport Account' && onBackToPassport()
              "
              :class="
                `badge badge-pill badge-${item.badge.variant} float-right`
              "
              v-if="item.badge"
              >{{ $t(item.badge.text) }}</span
            >
          </router-link>
          <ul v-if="hasItems(item)" class="sub-menu" aria-expanded="false">
            <li v-for="(subitem, index) of item.subItems" :key="index">
              <router-link
                :to="subitem.link"
                v-if="
                  !hasItems(subitem) &&
                    currentUserPermissions[subitem.acl_name] &&
                    currentUserPermissions[subitem.acl_name].pivot &&
                    currentUserPermissions[subitem.acl_name].pivot.allowed == 1
                "
                class="side-nav-link-ref"
                >{{ $t(subitem.label) }}
              </router-link>
              <a
                v-if="hasItems(subitem)"
                class="side-nav-link-a-ref has-arrow"
                href="javascript:void(0);"
                >{{ $t(subitem.label) }}</a
              >
              <ul
                v-if="hasItems(subitem)"
                class="sub-menu mm-collapse"
                aria-expanded="false"
              >
                <li
                  v-for="(subSubitem, index) of subitem.subItems"
                  :key="index"
                >
                  <router-link
                    :to="subSubitem.link"
                    class="side-nav-link-ref"
                    >{{ $t(subSubitem.label) }}</router-link
                  >
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </template>
    </ul>
  </div>
</template>
<style lang="scss">
#sidebar-menu {
  .active > span > svg.suchicon {
    fill: #103f5e;
  }

  .mm-active > span > svg.suchicon {
    fill: #103f5e;
  }

  svg {
    margin-right: 10.5px !important;
  }

  span {
    font-size: 14px !important;
    line-height: 28px !important;
    letter-spacing: 0.5px !important;
  }
}
.bs-tooltip-bottom .arrow::before {
  border-bottom-color: transparent;
}

.company-name {
  width: 156px !important;
  // height: 69px !important;
  // background-color: red;
  margin: 23px auto 19px 28px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 15px;
  line-height: 23px;
  align-items: center;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #103f5e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.h-line-company {
  // width: 250px;
  width: 100%;
  height: 1px;
  background-color: #707070;
  opacity: 0.15;
}

.vertical-collpsed .company-name,
.vertical-collpsed .h-line-company {
  display: none;
}

.metismenu {
  padding-top: 12px !important;
}
</style>
