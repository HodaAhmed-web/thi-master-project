<template>
  <Layout>
    <AlertFoundActiveSession />
    <h6 class="page-header-title">Timesheet</h6>

    <section>
      <div class="timesheet-grid">
        <!-- begin::years select -->
        <vp-multiselect
          class="year-multiselect"
          v-model="yearValue"
          track-by="year"
          label="year"
          placeholder="Year"
          :options="yearDataSource"
          :searchable="false"
          selectLabel=""
          deselectLabel=""
          zIndex="6"
        />
        <!-- end::years select -->

        <!-- begin::months select -->
        <vp-treeselect
          v-model="monthsValue"
          :options="monthsDataSource"
          placeholder="Month"
          label="Month"
          width="415"
        />
        <!-- end::months select -->

        <!-- begin::Sites dropdown -->
        <vp-treeselect
          v-model="sitesValue"
          :options="sites"
          placeholder="Site"
          label="Site"
          width="415"
          @input="updateUsertypesList"
        />
        <!-- end::Sites dropdown -->

        <!-- start::Site note -->
        <p
          v-if="sitesValue.length && !userTypes.length && !getLoaderStatus"
          class="site-note"
        >
          <b>Note:</b> No user types are permitted to enter the selected sites,
          please check again.
        </p>
        <!-- end::Site note -->

        <!-- begin::UserType select -->
        <vp-treeselect
          v-model="userTypeValue"
          :options="userTypes"
          placeholder="User Type"
          label="User Type"
          width="415"
          :isLoading="getLoaderStatus"
          :disabled="
            sitesValue.length <= 0 ||
              getLoaderStatus ||
              (sitesValue.length && !userTypes.length)
          "
        />
        <!-- end::UserType select -->

        <!-- Generate Button -->
        <div class="generate">
          <button
            class=" btn generatebutton-default"
            type="submit"
            :class="{
              'disabled-cursor':
                !yearValue ||
                !monthsValue.length ||
                !sitesValue.length ||
                !userTypeValue.length,
            }"
            @click="onGenerateClick"
            :disabled="
              !yearValue ||
                !monthsValue.length ||
                !sitesValue.length ||
                !userTypeValue.length
            "
          >
            Generate
          </button>
        </div>
        <!-- Generate Button -->
      </div>
    </section>
  </Layout>
</template>

<script>
import Layout from "../../../layouts/main";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import moment from "moment";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
import { mapActions, mapGetters } from "vuex";

export default {
  title: "Timesheet",
  data() {
    let currentYear = moment();
    const yearDataSource = [
      { year: currentYear.year() },
      { year: currentYear.subtract(1, "year").year() },
      { year: currentYear.subtract(1, "year").year() },
      { year: currentYear.subtract(1, "year").year() },
      { year: currentYear.subtract(1, "year").year() },
      { year: currentYear.subtract(1, "year").year() },
    ];

    return {
      isValidForm: false,
      yearValue: null,
      monthsValue: [],
      sitesValue: [],
      userTypeValue: [],
      sites: [],
      userTypes: [],
      monthsDataSource: [],
      yearDataSource,
    };
  },
  components: {
    Layout,
    AlertFoundActiveSession,
  },
  watch: {
    getSitesUserTypes(userTypeList) {
      this.userTypes = userTypeList?.map((userType) => {
        if (userType?.children?.length <= 0) {
          delete userType.children;
        }
        return userType;
      });
    },
  },
  methods: {
    ...mapActions("timesheet", ["fetchSitesUserTypes"]),

    async updateUsertypesList(sitesIds) {
      //clear selections on user type treelist
      this.userTypeValue = [];

      //fetch new user type
      if (sitesIds?.length) {
        await this.fetchSitesUserTypes(sitesIds);
      }
    },
    addTag(newTag) {
      const tag = {
        name: newTag,
        code: newTag.substring(0, 2) + Math.floor(Math.random() * 10000000),
      };
      this.options.push(tag);
      this.value.push(tag);
    },
    async onGenerateClick() {
      setTimeout(() => {
        localStorage.removeItem("dx-timesheet-pivotgrid-storing");
      }, 0);
      await this.$store.dispatch("timesheet/prepareTimesheet", {
        year: this.yearValue.year,
        months: this.monthsValue,
        siteIds: this.sitesValue,
        userTypeIds: this.userTypeValue,
      });
      this.$emit("timesheetDataSubmit");
    },
  },
  mounted() {
    setTimeout(() => {
      this.monthsDataSource = [
        { id: 1, label: "January" },
        { id: 2, label: "February" },
        { id: 3, label: "March" },
        { id: 4, label: "April" },
        { id: 5, label: "May" },
        { id: 6, label: "June" },
        { id: 7, label: "July" },
        { id: 8, label: "August" },
        { id: 9, label: "September" },
        { id: 10, label: "October" },
        { id: 11, label: "November" },
        { id: 12, label: "December" },
      ];
    }, 0);
    this.$store.dispatch("sites/fetchSites", true).then((res) => {
      //Format sites list to match treeview (label,children)
      const sites = res.data;
      const sitesList =
        sites && sites.length > 0
          ? sites.map((site) => {
              return Object.assign(site, { label: site.name });
            })
          : [];
      this.sites = sitesList?.filter(site => site.areas_count > 0);
    });
  },
  computed: {
    ...mapGetters("timesheet", ["getSitesUserTypes", "getLoaderStatus"]),
    yearValidationState() {
      return this.yearValue ? true : false;
    },
  },
  created() {
    this.treeBoxValue = [];
  },
};
</script>

<style lang="scss">
.site-note {
  font-family: "Lato";
  font-size: 14px;
  font-weight: 400;
  line-height: 23px;
  letter-spacing: 0.25px;
  color: #939393e0;
  width: 415px;
  margin-top: -8px;
}
.usertype-multiselect-container {
  position: relative;
}
.unique-wizard-spinner {
  width: 23px;
  height: 23px;
  position: absolute;
  left: 360px;
  bottom: 17px;
}
.dx-field-label {
  height: 100vh !important;
}
.page-header-title {
  margin: 28px auto 20px 9px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  color: #495057;
}
.timesheet-grid {
  position: relative;
  background-color: white;
  padding-top: 47px;
  padding-left: 39px;
  border-radius: 8px;
  min-height: 60vh;
  height: fit-content;
  padding-bottom: 150px;
  .vue-treeselect svg {
    fill: #999;
  }
}

.generate {
  position: absolute;
  bottom: 80px;
  background: #ffff;
  .generatebutton-default {
    background: #103f5e;
    border-radius: 18.5px;
    width: 151px;
    height: 37px;
    border: none;
    font-family: "Lato";
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 17px;
    text-align: center;
    letter-spacing: 0.25px;
    color: #ffffff;
  }
}
.empty-con {
  background: #ffffff;
  height: 50px;
}

.disabled-cursor {
  cursor: not-allowed;
}
</style>
