<script>
import { mapActions, mapGetters } from "vuex";
import { required } from "vuelidate/lib/validators";
import siteService from "@/services/sites.js";
export default {
  name: "UpdateActionForm",
  props: ["modal_id"],
  data() {
    return {
      site: null,
      siteJourney: [],
      sitesWithJourney: [],
      showKioskWarning: false,
      area: null,
      currentArea: null,
      areaId: null,
      areaOptions: [],
      loadingAreaOptions: null,
      submitted: false,
      update: false,
      action: null,
      sites: [],
      areas: [],
      parentId: null,
      isSignedInUsers: false,
      isLoading: true,
      disableBtn: null,
      form: {
        area: "",
        site: "",
        journey: "",
      },
    };
  },
  validations: {
    form: {
      area: { required },
      journey: { required },
      site: { required },
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", [
      "getLoading",
      "getSites",
      "getCountUsersSingnedIn",
    ]),
    ...mapGetters("grid", ["getSelectedRows", "getTableHeaders"]),
  },
  watch: {
    async "$v.form.site.$model"(site) {
      this.loadingAreaOptions = true;

      const { data } = await siteService.getAreasBysites(site.id);
      this.setAreaOptions(data);

      if (
        this.currentArea?.kioskCount > 0 &&
        this.currentArea?.parentSite.id != site.id
      )
        this.showKioskWarning = true;
      else this.showKioskWarning = false;
    },
    getModalState(state) {
      state && this.$bvModal.hide("moveArea_" + this.modal_id);
    },
  },
  methods: {
    ...mapActions("sites", [
      "moveArea",
      "fetchSites",
      "fetchAreasBySite",
      "fetchAreasBySiteWithoutSignOut",
      "fetchCountUsersSingnedIn",
    ]),
    setAreaOptions(areas) {
      this.areaOptions = JSON.parse(JSON.stringify(areas));
      this.areaOptions.push({ id: null, name: "Assigned as parent" });
      this.areaOptions = this.areaOptions.filter(
        (item) => item.id !== this.areaId
      );
      this.loadingAreaOptions = false;
    },
    async siteHandler(site) {
      this.form.area = "";
      this.form.journey = "";

      if (site?.id == this.form.site?.id) return;

      await this.fetchAreasBySiteWithoutSignOut({
        area_id: this.areaId,
        site_id: site.id,
      });

      if (!this.currentArea.parent_id) {
        if (site.id == this.currentArea.site_id) {
          this.area = "";
          this.disableBtn = true;
        }
      } else {
        const parentArea = this.getAreas.find(
          (parentArea) => parentArea.id == this.currentArea.parent_id
        );
        if (parentArea) {
          this.parentId = parentArea.id;
          this.form.area = parentArea;
        }
      }
      this.form.area = "";
      this.form.journey = "";
    },
    updateDisableBtn() {
      if (
        !this.currentArea.parent_id &&
        !this.area &&
        this.site.id == this.currentArea.site_id
      ) {
        this.disableBtn = true;
      } else {
        if (this.parentId && this.parentId == this.area?.id) {
          this.disableBtn = true;
        } else {
          this.disableBtn = false;
        }
      }
    },
    onSubmit() {
      if (this.$v.form.$invalid) return;
      this.submitted = true;
      this.$emit(
        "moveArea",
        {
          id: this.areaId,
          params: {
            area: {
              site_id: this.form.site.id,
              parent_id: this.form.area?.id || null,
              journey_id: this.form.journey.id,
            },
          },
        },
        `moveArea_ ${this.modal_id}`
      );
    },
  },
  async beforeMount() {
    this.currentArea = this.getModalInfo;

    this.siteJourney = this.getModalInfo?.parentSite?.journeys;

    this.form.site = this.getModalInfo?.parentSite;

    this.form.journey = this.getModalInfo?.journeys?.find(
      (journey) => journey.id == this.getModalInfo?.journey?.id
    );

    if (!this.currentArea.parent_id) {
      this.disableBtn = true;
    } else {
      //find parent area if current area is a child area
    }
    await this.fetchSites();
    const { id, site_id } = this.getModalInfo;
    this.areaId = id;
    // set site
    this.getSites.length > 0 &&
      this.getSites.map((site) => {
        site.id == site_id ? (this.site = site) : "";
      });

    this.sitesWithJourney = this.getSites?.filter(
      (site) => site.journeys?.length > 0
    );

    const areas = await this.fetchAreasBySiteWithoutSignOut({
      area_id: this.currentArea.id,
      site_id: this.site.id,
    });

    if (this.currentArea.parent_id) {
      this.form.area = areas?.data?.find(
        (area) => area.id == this.currentArea.parent_id
      );
    } else {
      this.form.area = { id: null, name: "Assigned as parent" };
      // { id: null, name: "Assigned as parent" }
    }

    await this.fetchCountUsersSingnedIn(this.areaId);
    //Check if theres signed in users in area
    if (
      this.getCountUsersSingnedIn &&
      this.currentArea.settings[0].pivot.value == "signIn_signOut"
    ) {
      this.isSignedInUsers = true;
    }
    this.isLoading = false;
  },
};
</script>

<template>
  <div class="update-user-type-wrapper">
    <h4 class="allareakiosk-header">Move Area</h4>

    <b-spinner
      v-if="isLoading"
      variant="secondary"
      role="status"
      size="sm"
      class="modal-spinner"
    />
    <div v-else>
      <div class="form-groups multi-inputs">
        <!-- site  -->
        <b-form-group>
          <vp-multiselect
            id="site"
            v-model="$v.form.site.$model"
            :options="sitesWithJourney"
            title="Site"
            :showLabel="false"
            label="name"
            :allowEmpty="false"
            :disabled="isSignedInUsers || submitted"
            :showPlaceholderIcon="true"
            @deselect="siteHandler"
            @select="siteHandler"
            zIndex="4"
          />
        </b-form-group>
        <!-- area  -->
        <b-form-group>
          <vp-multiselect
            id="area"
            v-model="$v.form.area.$model"
            title="Area"
            :options="areaOptions"
            placeholder="Parent Area"
            :showLabels="false"
            label="name"
            :allowEmpty="true"
            :showPlaceholderIcon="true"
            :disabled="
              !site || isSignedInUsers || submitted || loadingAreaOptions
            "
            :isLoading="loadingAreaOptions"
            zIndex="3"
            @input="updateDisableBtn()"
          />
        </b-form-group>
        <p v-if="isSignedInUsers" class="notes">
          <b>Note: </b>You can only move this area, if there are no users signed
          into it.
        </p>
        <!-- Journey -->
        <b-form-group>
          <vp-multiselect
            id="jourey"
            v-model="$v.form.journey.$model"
            title="Journey"
            :options="siteJourney"
            placeholder="Journey"
            :show-labels="false"
            label="name"
            :allowEmpty="true"
            :showPlaceholderIcon="true"
            :disabled="!site || isSignedInUsers || submitted"
            zIndex="2"
          />
          <p v-if="showKioskWarning" class="notes vp-mt-8">
            <b>Note: </b>The kiosks located inside this area will apply the
            selected journey.
          </p>
        </b-form-group>
      </div>
      <div class="actionsline-inside"></div>
      <div class="actions-btns">
        <button
          :disabled="
            submitted ||
              isSignedInUsers ||
              $v.form.$invalid ||
              !$v.form.$anyDirty
          "
          class="submit-btn btn btn-primary add-submit"
          size="md"
          @click="onSubmit"
        >
          <i
            v-if="submitted"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          Move
        </button>
        <button
          class="btn btn-outline-danger cancel-reject"
          :disabled="submitted"
          :class="{ 'cursor-stop': submitted }"
          @click="$bvModal.hide('moveArea_' + modal_id)"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
::v-deep {
  .cursor-stop {
    cursor: not-allowed;
  }
  .notes {
    width: 376px;
    font-family: "Lato";
    font-size: 14px;
    font-weight: 400;
    line-height: 23.5px;
    letter-spacing: 0.25px;
    color: #939393;
    margin-left: 15px;
    margin-top: -10px;
    b {
      font-weight: 700;
    }
  }

  .modal-spinner {
    width: 30px;
    height: 30px;
    top: 10px;
    position: relative;
    left: 231px;
    margin-bottom: 40px;
  }
}
</style>

<style lang="scss">
div[id*="moveArea"] {
  div[class*="modal-content"] {
    width: 579px;
    margin-top: 100px;
    margin-bottom: 50px;
    border-radius: 26px;
    // position: absolute;
    // float: left;
    // left: 50%;
    // top: 50%;
    // transform: translate(-50%, 30%);
    div[class*="modal-body"] {
      padding: 0px !important;
      .update-user-type-wrapper {
        padding: 41px 0px 0px 46px;

        h4.allareakiosk-header {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          color: #000000;
          margin: 0px auto 51px 0px;
        }
        .multi-inputs {
          padding: 0px 36px;
          input#area,
          input#journey,
          input#site {
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */

              letter-spacing: 0.25px;

              color: rgba(0, 0, 0, 0.87);

              opacity: 0.8;
            }
          }
        }

        .actionsline-inside {
          background: #707070;
          height: 1px;
          opacity: 0.15;
          margin-top: 43px;
          margin-bottom: 20px;
          margin-right: 36px !important;
        }
        .actions-btns {
          margin-right: 36px;
          // background: red;
          margin-bottom: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          .submit-btn {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
            color: #ffffff !important;
            margin-right: 15px !important;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .cancel-reject {
            margin-left: 15px;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
          }
        }
      }
    }
  }
}
</style>
