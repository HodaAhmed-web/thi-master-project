<script>
import Multiselect from "vue-multiselect";
import { mapActions, mapGetters } from "vuex";

export default {
  name: "massactionSignin",
  title: "Mass action signin",
  data() {
    return {
      area: "",
      site: "",
      usersId: [],
    };
  },
  components: { Multiselect },
  methods: {
    ...mapActions("sites", ["fetchSites", "fetchAreasHaskiosks"]),
    onSiteSelect(selectedSite) {
      this.area = "";
      selectedSite && this.fetchAreasHaskiosks(selectedSite.id);
    },
    submitHandler() {
      if (this.site?.id && this.area?.id) {
        this.$emit("massActionSigninHandler", {
          area_id: this.area.id,
          site_id: this.site.id,
          site_name: this.site.label
        });
      }
    },
  },
  computed: {
    ...mapGetters("sites", ["getSites", "getAreas", "getLoading"]),
  },
  async beforeMount() {
    await this.fetchSites();
  },
};
</script>

<template>
  <div>
    <!-- start::modal-header -->
    <div class="d-flex justify-content-between w-75 modal-header-container">
      <h4 class="modal-title">Sign in / Sign out</h4>
      <svg
        style="float: right; margin-right: 33px"
        @click="$bvModal.hide('signinMassaction')"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z"
          fill="#F46A6A"
        />
      </svg>
    </div>
    <!-- end::modal-header -->

    <!-- start::modal-content -->
    <div class="site-area-container d-flex flex-row justify-content-center">
      <!-- start::site section -->
      <div>
        <!-- start::site search icon -->
        <svg
          data-v-360da7f5=""
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="search-svg"
          :class="{ 'disabled-opacity': getLoading }"
        >
          <path
            data-v-360da7f5=""
            d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
            fill="#787878"
          />
        </svg>
        <!-- end::site search icon -->

        <!-- start::site custom label -->
        <span
          class="custom-label"
          :class="{ 'disabled-opacity': getLoading }"
          v-if="site"
          >Site</span
        >
        <!-- end::site custom label -->

        <!-- start::site multiselect -->
        <multiselect
          class="site-select"
          id="site"
          :loading="getLoading && !site"
          style="width: 199px; margin-right: 17px"
          v-model="site"
          :options="getSites"
          placeholder="Search Site"
          :show-labels="false"
          label="name"
          :allowEmpty="false"
          @select="onSiteSelect"
          :disabled="getLoading"
        />
        <!-- end::site multiselect -->
      </div>
      <!-- end::site section -->

      <!-- start::area section-->
      <div>
        <!-- start::area search icon -->
        <svg
          data-v-360da7f5=""
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="search-svg"
          :class="{ 'disabled-opacity': getLoading || !site }"
        >
          <path
            data-v-360da7f5=""
            d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
            fill="#787878"
          />
        </svg>
        <!-- end::area search icon -->

        <!-- start::area custom label -->
        <span
          class="custom-label"
          :class="{ 'disabled-opacity': getLoading }"
          v-if="area"
          >Area</span
        >
        <!-- end::area custom label -->

        <!-- start::area multiselect -->
        <multiselect
          class="area-select"
          :loading="getLoading"
          id="area"
          style="width: 199px"
          v-model="area"
          :options="getAreas"
          placeholder="Search Area"
          :show-labels="false"
          label="name"
          :allowEmpty="false"
          :disabled="getLoading || !site"
        />
        <!-- end::area multiselect -->
      </div>
      <!-- end::area section -->
    </div>
    <!-- end::modal-header -->

    <!-- start::modal footer -->
    <!-- start::submit button -->
    <button
      @click="submitHandler"
      v-b-modal="'pageLoader'"
      :disabled="!site || !area"
      class="continue-btn"
    >
      CONTINUE
    </button>
    <!-- end::submit button -->
    <!-- end::modal footer -->
  </div>
</template>

<style lang="scss" scoped>
::v-deep {
  .site-select,
  .area-select {
    .multiselect__spinner {
      z-index: 20 !important;
    }
    .multiselect__spinner::after,
    .multiselect__spinner::before {
      border-top-color: #103f5e;
    }
  }
  .multiselect__tags {
    height: 55px !important;
    background: #f2f2f2 !important;
    border-radius: 4px !important;
    border: none !important;
    display: flex;
    align-items: center;
    white-space: nowrap;
    // margin-left: 30px;

    .multiselect__spinner {
      background: #f2f2f2 !important;
      margin-top: 10px;
      opacity: 1;
      color: black;
      z-index: 5;
    }
    .multiselect__single {
      background: #f2f2f2 !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 17px !important;
      width: 120px !important;
      letter-spacing: 0.25px;
      color: rgba(0, 0, 0, 0.87);
      margin-top: 20px;
      margin-left: 35px;
      opacity: 0.8;
      overflow: hidden;
      display: inline-block;
    }
    .multiselect__placeholder {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 17px !important;
      margin-left: 30px;
      letter-spacing: 0.25px;
      opacity: 0.8;
      color: rgba(96, 96, 96, 0.87) !important;
    }
  }
  .multiselect__input {
    background-color: #f2f2f2 !important;
    font-size: 16px !important;
    margin-left: 27px;
  }
  .continue-btn {
    border: 0;
    height: 44px;
    width: 415px;
    border-radius: 22px;
    background: #103f5e;
    font-family: "Lato";
    font-size: 16px;
    font-weight: 700;
    line-height: 17px;
    letter-spacing: 0.25px;
    text-align: center;
    color: #ffffff;
    // margin-top: 40px;
    // margin-bottom:17px;
    margin: 40px auto 17px -4px;
  }
  .continue-btn:disabled {
    opacity: 0.4 !important;
  }
  .site-area-container {
    width: auto;
  }

  .modal-header-container {
    margin-left: 144px;
    margin-bottom: 35px;
    margin-top: -5px;
    .modal-title {
      text-align: center;
    }
  }
  .custom-label {
    position: absolute;
    margin-left: 48px;
    margin-top: 9px;
    z-index: 2;
    color: #103f5e;
    font-size: 12px;
    opacity: 0.8;
    font-family: "Lato";
    font-weight: 700;
    font-style: normal;
    line-height: 17px;
    letter-spacing: 0.25px;
    opacity: 0.8;
  }
  .search-svg {
    position: absolute;
    z-index: 55;
    margin: 20px 15px;
  }
  .disabled-opacity {
    opacity: 0.4;
  }
}
#signinMassaction___BV_modal_content_ {
  border-radius: 26px;
}
</style>
