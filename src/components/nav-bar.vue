<script>
import { mapActions, mapGetters } from "vuex";
import i18n from "../i18n";

export default {
  data() {
    return {
      isEmergencyAllowed: {},
    };
  },
  computed: {
    ...mapGetters("authfack", [
      "userDetails",
      "currentEntity",
      "getUserPermissions",
    ]),
    handleUserImage() {
      const {
        userDetails: { image },
        currentEntity,
      } = this;
      return image ? image.replace("entity_id", currentEntity.id) : null;
    },
    userFullName() {
      return this.userDetails &&
        this.userDetails.fullName &&
        this.userDetails.fullName.length > 14
        ? `${this.userDetails.fullName.slice(0, 12).trim()}...`
        : this.userDetails.fullName;
    },
  },
  methods: {
    ...mapActions("authfack", ["logout"]),
    redirectToEmergencyList() {
      if (this.currentEntity.package == "Cloud")
        window.location.href = `${process.env.VUE_APP_DOMAIN}/emergency-list`;
    },
    redirectToExpextedVisitors() {
      if (this.currentEntity.package == "Cloud")
        window.location.href = `${process.env.VUE_APP_DOMAIN}/add-expected-visitors`;
    },
    toggleMenu() {
      this.$parent.toggleMenu();
    },
    toggleRightSidebar() {
      this.$parent.toggleRightSidebar();
    },
    redirectLogin() {
      this.logout();
    },
    switchLanguage(lang) {
      localStorage.setItem('language', lang)
      i18n.locale = lang
    },
  },
  created() {
    if (
      this.currentEntity &&
      this.currentEntity.logo !== null &&
      this.currentEntity.logo !== ""
    ) {
      this.logoSrc = this.currentEntity.logo;
    }
  },
  beforeMount() {
    this.isEmergencyAllowed = this.getUserPermissions?.[
      "emergency"
    ]?.pivot?.allowed;
  },
};
</script>

<template>
  <header id="page-topbar">
    <div class="navbar-header flex-row">
      <div class="d-flex navbar-inner">
        <!-- LOGO -->
        <div class="navbar-brand-box text-left">
          <div class="logo logo-dark">
            <span v-if="this.currentEntity.logo" class="logo-sm">
              <img
                src="@/assets/images/V.svg"
                class="unselectable-logo image-fluid"
              />
            </span>

            <span v-else class="logo-sm">
              <!-- <svg
                width="30"
                height="30"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M20.0001 0C8.9544 0 0 8.95453 0 20.0001C0 31.0458 8.9544 40 20.0001 40C31.0457 40 40 31.0458 40 20.0001C40 8.95453 31.0457 0 20.0001 0ZM23.9245 32.844H14.6473L16.6326 30.5453C19.2945 27.4642 20.4161 24.5309 19.9669 21.8273C19.3013 17.8178 15.3545 15.4678 15.3146 15.4446L14.0542 14.7173L14.8419 13.4935L19.199 6.68261C19.6126 6.03601 20.4722 5.8469 21.1189 6.26075C21.7656 6.67451 21.9546 7.53403 21.5407 8.18078L17.904 13.8659C19.4677 15.0812 22.074 17.6117 22.7047 21.3436C23.1842 24.1779 22.4384 27.1021 20.4873 30.064H23.9245C24.692 30.064 25.3146 30.6862 25.3146 31.4539C25.3146 32.2216 24.692 32.844 23.9245 32.844"
                  fill="#001C33"
                />
              </svg> -->
              <img
                src="@/assets/images/V.svg"
                class="unselectable-logo image-fluid"
              />
            </span>

            <span v-if="this.currentEntity.logo" class="logo-lg">
              <img
                :src="this.currentEntity.logo"
                class="unselectable-logo image-fluid"
              />
            </span>

            <span v-else class="logo-lg">
              <img src="@/assets/images/logo-lg.svg" class="unselectable" alt />
            </span>
          </div>
        </div>
        <button
          id="vertical-menu-btn"
          type="button"
          class="btn btn-sm px-3 font-size-16 header-item"
          @click="toggleMenu"
        >
          <i class="fa fa-fw fa-bars"></i>
        </button>
      </div>
      <div class="d-flex align-items-center top-menu-items">
        <!-- Check if emergency acl is allowed (emergency -> 2) -->
        <div
          v-if="isEmergencyAllowed"
          :style="{
            cursor:
              this.currentEntity.package == 'Cloud' ? 'pointer' : 'not-allowed',
          }"
          @click="redirectToEmergencyList"
          class="d-flex"
        >
          <svg
            width="22"
            height="20"
            viewBox="0 0 22 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.04636 5.39006C5.16395 5.50686 5.31446 5.56759 5.47439 5.56759C5.62961 5.56759 5.78012 5.50686 5.90242 5.39006C6.1376 5.15647 6.1376 4.77805 5.90242 4.54446L3.94571 2.60098C3.71053 2.36738 3.32954 2.36738 3.09435 2.60098C2.85917 2.83457 2.85917 3.21299 3.09435 3.44658L5.04636 5.39006Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M10.6724 3.94303C11.0063 3.94303 11.2744 3.67673 11.2744 3.34503V0.602666C11.2791 0.266294 11.0063 0 10.6724 0C10.3384 0 10.0703 0.266295 10.0703 0.597995V3.34503C10.075 3.67206 10.3431 3.94303 10.6724 3.94303Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M15.6153 5.55978C15.7706 5.55978 15.9211 5.49904 16.0434 5.38225L18.0001 3.43876C18.2353 3.20517 18.2353 2.82675 18.0001 2.59316C17.7649 2.35957 17.3839 2.35957 17.1487 2.59316L15.192 4.54132C14.9568 4.77491 14.9568 5.15333 15.192 5.38692C15.3096 5.50839 15.4601 5.55978 15.6153 5.55978Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M3.96986 10.0082C3.96986 9.67645 3.70175 9.41016 3.36779 9.41016H0.602063C0.268106 9.41016 0 9.67645 0 10.0082C0 10.3399 0.268106 10.6015 0.602063 10.6015H3.36779C3.69705 10.6015 3.96986 10.3399 3.96986 10.0082Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M16.6066 15.8928L16.6537 10.3287C16.6537 7.08643 13.9961 4.4375 10.7271 4.4375H10.6189C7.35461 4.4375 4.68766 7.07709 4.68766 10.3287L4.64062 15.8928M10.6189 6.31558C10.9529 6.31558 11.221 6.58187 11.221 6.91357C11.221 7.24527 10.9529 7.51157 10.6189 7.51157C9.05733 7.51157 7.78264 8.77763 7.78264 10.3287C7.78264 10.6604 7.51454 10.9267 7.18058 10.9267C6.84662 10.9267 6.57852 10.6604 6.57852 10.3287C6.57852 8.11891 8.38941 6.31558 10.6189 6.31558Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M20.485 9.40625H17.7193C17.3853 9.40625 17.1172 9.67254 17.1172 10.0042C17.1172 10.3359 17.3853 10.5976 17.7193 10.5976H20.485C20.8189 10.5976 21.087 10.3313 21.087 10.0042C21.087 9.67722 20.8189 9.40625 20.485 9.40625Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
            <path
              d="M17.8981 19.9978H3.45802C3.0488 19.9978 2.71484 19.6661 2.71484 19.2596V17.5077C2.71484 17.1012 3.0488 16.7695 3.45802 16.7695H17.8934C18.3026 16.7695 18.6366 17.1012 18.6366 17.5077V19.2596C18.6366 19.6707 18.3073 19.9978 17.8981 19.9978Z"
              :fill="
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
          </svg>
          <span
            class="emergency-list"
            :style="{
              color:
                $route.path == '/emergency-list' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E',
            }"
            >{{$t('Emergency List')}}</span
          >
        </div>
        <!-- <span class="emergency-list" style="cursor: pointer" @click="redirectToExpextedVisitors">Add Visits</span> -->

        <!-- Check if emergency acl is allowed -->
        <div v-if="isEmergencyAllowed" class="v-line"></div>

        <div
          :style="{
            cursor:
              this.currentEntity.package == 'Cloud' ? 'pointer' : 'not-allowed',
          }"
          @click="redirectToExpextedVisitors"
          class="add-visits d-flex"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 17 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.9145 19.4068C15.9145 19.3631 15.9591 19.323 15.9591 19.2794V19.2357C15.9591 19.192 16.0037 19.1083 16.0037 19.0646V0.764332C16.0037 0.680619 16.0037 0.636943 15.9591 0.593267V0.549591C15.9591 0.505915 15.9145 0.465878 15.9145 0.422202C15.9145 0.422202 15.9145 0.378526 15.8699 0.378526C15.8253 0.33485 15.8253 0.294814 15.7844 0.294814L15.7398 0.254777C15.6952 0.211101 15.6544 0.171065 15.6098 0.127389C15.5652 0.0837125 15.4797 0.0837125 15.4351 0.0436761H15.3905C15.3459 0.0436761 15.305 0 15.2604 0H15.2158H15.1712H0.862253C0.390244 0 0 0.382166 0 0.848044V19.1483C0 19.6142 0.390244 19.9964 0.86597 19.9964C1.3417 19.9964 1.73194 19.6142 1.73194 19.1483V1.5687H10.7076L5.93914 3.39582C5.5935 3.52321 5.37422 3.82166 5.37422 4.16015V15.6251C5.37422 15.9636 5.58978 16.2621 5.89454 16.3895L14.7847 19.7853H14.8702H14.9556H15.1303C15.2158 19.7853 15.2604 19.7853 15.3459 19.7416H15.3905C15.476 19.6979 15.5206 19.6979 15.606 19.6579L15.7807 19.4868C15.8253 19.4431 15.8253 19.4031 15.8662 19.4031C15.8699 19.4468 15.8699 19.4068 15.9145 19.4068Z"
              :fill="
                $route.path == '/add-expected-visitors' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E'
              "
            />
          </svg>
          <span
            class="add-visits"
            :style="{
              color:
                $route.path == '/add-expected-visitors' ||
                this.currentEntity.package == 'Standalone'
                  ? '#96ABB8'
                  : '#103F5E',
            }"
            >{{ $t('Add Visits') }}</span
          >
        </div>

        <div class="v-line-2"></div>

        <b-dropdown right variant="black" toggle-class="header-item">
          <template v-slot:button-content>
            <div class="d-flex align-items-center">
              <b-avatar
                style="margin-right: 20px !important"
                class="user-image mr-1"
                :text="userDetails.fullName && userDetails.fullName.charAt(0)"
                size="2.7em"
                :src="handleUserImage"
              >
              </b-avatar>
              <div class="d-none d-xl-inline-block ml-1 text-left">
                <p class="user-fullName mb-0">{{ userFullName }}</p>
                <!-- <span class="text-dark">{{ userDetails.email }}</span> -->
              </div>
              <!-- <i
                class="
                  mdi mdi-chevron-down
                  d-none d-xl-inline-block
                  font-weight-bold
                  ml-1
                  dropdown-icon
                "
              ></i> -->
              <svg
                style="margin-left: 12px"
                width="9"
                height="5"
                viewBox="0 0 9 5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M3.66772 4.64C3.75812 4.74474 3.87001 4.82877 3.99581 4.88637C4.12161 4.94396 4.25836 4.97377 4.39672 4.97377C4.53508 4.97377 4.6718 4.94396 4.7976 4.88637C4.9234 4.82877 5.03532 4.74474 5.12573 4.64L8.57272 0.809998C8.97272 0.362998 8.81571 0 8.21472 0H0.578698C-0.0213019 0 -0.179273 0.365998 0.220727 0.809998L3.66772 4.64Z"
                  fill="#636161"
                />
              </svg>
            </div>
          </template>
          <a
            onclick="openBilling()"
            class="dropdown-item d-flex align-items-center"
          >
            <i class="bx bx-dollar font-size-16 align-middle mr-1"></i>
            {{ $t('manage_billing') }}
            
          </a>
          <a
            @click="switchLanguage('ar')"
            class="dropdown-item d-flex align-items-center"
          >
            عربى
          </a>
          <a
            @click="switchLanguage('en')"
            class="dropdown-item d-flex align-items-center"
          >
            English
          </a>
          <b-dropdown-divider></b-dropdown-divider>
          <a
            @click="redirectLogin"
            class="dropdown-item text-danger d-flex align-items-center"
          >
            <i
              class="bx bx-log-in font-size-16 align-middle mr-1 text-danger"
            ></i>
            {{$t('Logout')}}
          </a>
        </b-dropdown>
      </div>
    </div>
  </header>
</template>
<style lang="scss">
.navbar-header .dropdown.show .header-item {
  background: #ffff !important;
}
img.unselectable-logo {
  // width: 161px;
  height: 34px;
}
</style>

<style lang="scss" scoped>
#page-topbar {
  left: 26px;
  right: 26px;
  border-radius: 8px;
}
.user-fullName {
  font-family: "Lato" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 19px !important;
  color: #495057 !important;
  width: 122px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.emergency-list {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 28px;
  letter-spacing: 0.5px;
  margin-left: 12px !important;
  color: #103f5e;
}

.add-visits {
  // position: absolute;
  width: 110px;
  height: 28px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 28px;
  /* identical to box height, or 175% */
  letter-spacing: 0.5px;
  color: #103f5e;
  margin-left: 11px !important;
}

.v-line {
  width: 1px;
  height: 30px;
  margin-right: 37px;
  margin-left: 37px;
  opacity: 0.08;
  // border: 1px solid #000000;
  background-color: #000000;
}

.v-line-2 {
  width: 1px;
  height: 73px;
  margin-right: 31px;
  margin-left: 34px;
  opacity: 0.08;
  // border: 1px solid #000000;
  background-color: #000000;
}

.navbar-inner,
.navbar-header {
  align-items: center;
}
.logo-lg-style {
  height: 40px;
  object-fit: contain;
  width: 140px;
}
.dropdown-icon {
  font-size: 1.4rem;
}

.top-menu-items svg {
  margin-top: 3px;
}
</style>
