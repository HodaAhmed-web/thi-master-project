<template>
  <!-- start::Sign in/Sign out user -->
  <div id="signInSignOut">
    <!-- start::Header -->
    <h5 class="text-center">Sign in/ Sign out</h5>
    <!-- end::Header -->

    <!-- start:: Site & Area selection -->
    <div class="d-flex justify-content-between">
      <!-- start::Site -->
      <multiselect
        class="site-multiselect"
        id="site"
        placeholder="Search Site"
        :show-labels="false"
        v-model="site"
        label="name"
        track-by="id"
        :allowEmpty="false"
        :options="currentSites"
      />
      <!-- end::Site -->

      <!-- start::Area -->
      <div class="spinner-border" role="status" v-if="areaLoading" />

      <multiselect
        class="area-multiselect"
        id="area"
        v-model="area"
        placeholder="Search Area"
        :show-labels="false"
        label="name"
        track-by="id"
        :allowEmpty="false"
        :options="currentAreas"
        :disabled="!site || areaLoading"
      />
      <!-- end::Area -->
    </div>
    <!-- end:: Site & Area selection -->

    <!-- start::Check if user will get signed out from another are -->
    <p
      class="h5 mb-2"
      style="color: #f46a6a; font-size: 14px"
      v-if="getHasVisit && area && !getLoader && !isDefaultUser"
    >
      <b-icon icon="info-circle-fill"></b-icon>
      {{ getCheckInMsg }}
    </p>
    <!-- start::Check if user will get signed out from another are -->

    <!-- start::Sign out user -->
    <!-- <p
      class="h5 mb-2"
      style="color: DODGERBLUE; font-size: 14px"
      v-if="
        area &&
          getStatusForArea &&
          !getStatusForArea.signedOut &&
          !getLoader &&
          !isDefaultUser
      "
    >
      <b-icon icon="info-circle"></b-icon> This user will be "Signed out" from
      this area.
    </p> -->
    <!-- end::Sign out user -->

    <!-- form wizred  -->
    <div class="compliance-wizred mt-1" v-if="area">
      <form-wizard
        color="#103F5E"
        step-size="xs"
        @on-complete="onSubmit"
        v-if="
          getStatusForArea &&
            (getStatusForArea.signedOut || isDefaultUser) &&
            !getLoader
        "
      >
        <!-- Step 1  -->
        <tab-content
          icon="mdi mdi-account-cog-outline"
          v-if="
            getStatusForArea && (getStatusForArea.signedOut || isDefaultUser)
          "
        >
          <div class="scan-wrapper py-2">
            <div class="form-group mb-3">
              <p class="text-muted font-weight-normal mb-1">
                Please Add The Following Information
              </p>
            </div>
            <!-- tempreture type -->
            <b-form-group
              label-cols-sm="5"
              label-cols-lg="5"
              label="Temperature Unit:"
              label-for="temperature"
              class="align-items-center input-wrapper no-wrap mb-2"
            >
              <div class="d-flex align-items-center">
                <b-form-radio v-model="scan.temperature_type" value="f"
                  >°F</b-form-radio
                >
                <b-form-radio
                  class="mx-3"
                  v-model="scan.temperature_type"
                  value="c"
                  >°C</b-form-radio
                >
              </div>
            </b-form-group>
            <!-- tempreture  -->
            <b-form-group
              label-cols-sm="5"
              label-cols-lg="5"
              :label="`Temperature: ${scan.temperature}`"
              label-for="temperature"
              class="align-items-center input-wrapper mb-2"
            >
              <div class="d-flex align-items-center">
                <b-slider
                  v-model="scan.temperature"
                  :min="scan.temperature_type == 'c' ? 35 : 95"
                  :max="scan.temperature_type == 'c' ? 40 : 100"
                  ticks
                  :indicator="false"
                  :step="0.1"
                  size="is-small"
                  :rounded="true"
                ></b-slider>
              </div>
            </b-form-group>
            <!-- mask  -->
            <b-form-group
              label-cols-sm="5"
              label-cols-lg="5"
              label="Has Mask?"
              label-for="mask"
              class="align-items-center input-wrapper"
            >
              <b-form-checkbox
                class="success"
                switch
                size="lg"
                v-model="mask_check"
              ></b-form-checkbox>
            </b-form-group>
          </div>
        </tab-content>
        <!-- Step 2  -->
        <!-- <tab-content
          v-for="(el, i) in complinaces"
          :key="i"
          icon="mdi mdi-account-details-outline"
          :before-change="() => beforeTabOneSwitch(el)"
        >
          <ComplianceForm :element="el" :index="i" />
          <span
            v-if="submitted != null && !submitted"
            style="color: #8b0000; font-size: 0.9rem"
            >* Please answer the following questions!
          </span>
        </tab-content> -->
        <!-- Step 3  -->
        <!-- <tab-content
          v-if="vaccine_pcr.flow_has_vaccien"
          icon="mdi mdi-account-check-outline"
        >
          <div class="scan-wrapper py-2">
            <DocumentForm
              :vaccine_pcr="vaccine_pcr"
              :submitted="submitted"
              :validation="$v"
              :default_walk_in="default_walk_in"
            />
          </div>
        </tab-content> -->
        <!-- <button class="btn btn-outline-primary px-5" slot="prev">Back</button>
        <button class="btn btn-primary px-5" slot="next">Next</button>
        <b-button
          class="w-lg"
          :disabled="getLoadingStatus"
          variant="primary"
          slot="finish"
        >
          <i
            v-if="getLoadingStatus"
            class="bx bx-hourglass bx-spin font-size-16 align-middle mr-2"
          ></i>
          {{
            getStatusForArea && (getStatusForArea.signedOut || isDefaultUser)
              ? "Check-in"
              : "Sign out"
          }}
        </b-button> -->
      </form-wizard>

      <!-- <button
        v-if="
          getStatusForArea &&
            !getStatusForArea.signedOut &&
            !getLoader &&
            !isDefaultUser
        "
        :disabled="getLoadingStatus"
        class="btn btn-primary px-5"
        style="float: right"
        @click="onSubmit"
      >
        <i
          v-if="getLoadingStatus"
          class="bx bx-hourglass bx-spin font-size-16 align-middle mr-2"
        ></i>
        Sign out
      </button> -->
    </div>
  </div>
  <!-- end::Sign in/Sign out user -->
</template>

<script>
import Multiselect from "vue-multiselect";
import { FormWizard, TabContent } from "vue-form-wizard";
import { mapActions, mapGetters } from "vuex";
import moment from "moment";

export default {
  props: ["signInSignOutData"],
  data() {
    return {
      site: "",
      area: "",
      mask_check: false,
      currentSites: [],
      currentAreas: [],
      areaLoading: false,
      defaultUser: false,
      complinaces: null,
      scan: {
        temperature: null,
        temperature_type: "c",
        has_mask: 0,
        area_id: null,
        data_type_id: null,
      },
      visit: {
        user_id: null,
        entity_id: null,
        scan_data_type_id: null,
        timezone: null,
      },
    };
  },
  components: {
    Multiselect,
    FormWizard,
    TabContent,
  },
  methods: {
    ...mapActions("sites", [
      "fetchEntitySites",
      "fetchAreasHaskiosks",
      "checkUserHasVisitInArea",
      "fetchAreaCompliances",
      "fetchAreaDocument",
      "fetchStatusForArea",
    ]),
  },
  computed: {
    ...mapGetters("sites", [
      "getSites",
      "getAreas",
      "getCheckInMsg",
      "getHasVisit",
      "getLoader",
      "getStatusForArea",
      "getCompliances",
      "getAreaDocuments",
    ]),
    ...mapGetters("dailyLogbook", ["getScanDataTypes", "getLoadingStatus"]),
  },
  async mounted() {
    console.log(this.signInSignOutData);
    await this.fetchEntitySites(); // => sites/getSites
    this.isDefaultUser = this.signInSignOutData.user.is_default_user;
  },
  watch: {
    // getCompliances(comps) {
    //   console.log(comps);
    // },
    getAreaDocuments(docs) {
      console.log(docs);
    },
    getSites(sites) {
      this.currentSites = JSON.parse(JSON.stringify(sites));
    },
    getAreas(areas) {
      this.currentAreas = areas;
      this.areaLoading = false;
    },
    async site(site) {
      this.areaLoading = true;
      site && this.fetchAreasHaskiosks(site.id);
      this.area = null;
      this.submitted = null;
    },
    area() {
      if (this.area && this.area.id) {
        this.checkUserHasVisitInArea({
          user_id:
            this.signInSignOutData.user.id || this.signInSignOutData.user_id,
          area_id: this.area.id,
        });

        this.getScanDataTypes.length > 0 &&
          this.getScanDataTypes.map((scan) => {
            scan.name == "Checked in"
              ? ((this.visit.scan_data_type_id = scan.id),
                (this.scan.data_type_id = scan.id))
              : "check out";
          });

        this.scan.area_id = this.area && this.area.id ? this.area.id : "";

        this.visit.user_id =
          this.signInSignOutData.user.id || this.signInSignOutData.user_id;

        this.visit.entity_id = this.signInSignOutData.entity_id;

        // set time zone
        let userTimezone = moment.tz.guess();
        this.visit.timezone = moment()
          .tz(userTimezone)
          .format("YYYY-MM-DD hh:mm:ss");
        if (this.area && this.area.id) {
          this.fetchStatusForArea({
            area_id: this.area.id,
            user_id:
              this.signInSignOutData.user.id || this.signInSignOutData.user_id,
          });
        }

        this.fetchAreaCompliances({
          area_id: this.area.id,
          user_id: this.signInSignOutData.user_id,
        });

        this.fetchAreaDocument({
          area_id: this.area.id,
          user_id: this.signInSignOutData.user_id,
        });
      }
    },
    getCompliances(data) {
      const convertComplinaces = JSON.parse(JSON.stringify(data));
      this.complinaces =
        convertComplinaces.length > 0
          ? convertComplinaces.map((complinace) => {
              return {
                name: complinace.name,
                id: complinace.id,
                answer: complinace.form_metadata.data
                  ? complinace.form_metadata.data
                  : complinace.form_metadata.questions,
              };
            })
          : [];
      if (this.getStatusForArea && !this.getStatusForArea.signedOut) {
        this.complinaces = [];
      }
    },
  },
};
</script>

<style>
.site-multiselect {
  width: 40%;
}
.area-multiselect {
  width: 40%;
}

#signInSignOut.header-font {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 17px !important;
  line-height: 19px !important;
}
</style>
