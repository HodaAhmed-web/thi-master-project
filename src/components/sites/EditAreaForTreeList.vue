<script>
import { mapActions, mapGetters } from "vuex";
import { required, maxLength } from "vuelidate/lib/validators";

export default {
  name: "UpdateActionForm",
  props: ["site", "modal_id"],
  data() {
    return {
      siteJourneys: [],
      siteInfoLength: null,
      journey: null,
      originalSelectedJourney: null,
      showOptions: false,
      loginModeOptions: [
        { text: "Check in only", value: "checkIn_only", disabled: false },
        {
          text: "Sign in / Sign out",
          value: "signIn_signOut",
          disabled: false,
        },
      ],

      signOutModeOptions: [
        { text: "At midnight", value: "at_midnight" },
        { text: "After 24 hours", value: "after_24_hours" },
      ],
      applyJourneyToOptions: [
        { text: "All kiosks inside this area", value: 1 },
        { text: "Kiosks that inherit the journey from this area", value: 0 },
      ],
      // site: null,
      // siteId: null,
      area: { id: null, name: "Assigned As Parent" },
      areaId: null,
      areaOptions: [],
      siteOptions: [],
      form: {
        area: {
          name: null,
          description: null,
          // settings: {
          login_mode: "checkIn_only",
          auto_sign_out: false,
          sign_out_mode: "at_midnight",
          auto_sign_out_email_notification: 0,
          // },
        },
        applayAll: null,
      },
      submitted: false,
      regError: null,
      tryingToRegister: false,
      isRegisterError: false,
      registerSuccess: false,
      update: false,
      action: null,
      hasParent: false,
      areas: [],
      parentId: null,
      isLoading: true,
      areaModeOnMount: "",
    };
  },
  validations: {
    form: {
      area: {
        name: {
          required,
          maxLength: maxLength(20),
        },
        description: {
          maxLength: maxLength(255),
        },
        login_mode: {},
        auto_sign_out: {},
        sign_out_mode: {},
        auto_sign_out_email_notification: {},
      },
    },
    journey: { required },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", [
      "getLoading",
      "getAreas",
      "getSites",
      "getAreasMode",
      "getIsSignInOutMode",
      "getCountUsersSingnedIn",
    ]),
    // "getCountUsersSingnedIn",
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("journey", ["getJourneyList"]),
    disableBtn() {
      const { name } = this.form.area;
      // check if the modal is for update area we dimit btn for name and journey else we add site with area
      return (this.siteInfoLength
      ? name && this.journey
      : name && this.area && this.journey && this.site)
        ? false
        : true;
    },
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("editAreaInSite_" + this.modal_id);
    },
    getSites(sites) {
      // console.log(this.site);
      this.siteOptions = JSON.parse(JSON.stringify(sites));
      // return this.areaOptions;
    },
    site(site) {
      // this.$store.dispatch("sites/fetchAreasBySite", this.site.id);
      console.log(site);
    },
    getAreas(areas) {
      // console.log("watch", areas);
      this.areaOptions = JSON.parse(JSON.stringify(areas));
      return this.areaOptions.push({ id: null, name: "Assigned As Parent" });
    },
    /*
    area(area) {
      // console.log("watch area", area);
      if (area && area.id) this.checkSignInOutMode(area.id);
      else {
        // console.log(area.name)
        if (area.name == "Assigned As Parent") {
          this.loginModeOptions[1].disabled = false;
        }
        // const choiceFound = this.loginModeOptions.find(
        //   (item) => item.text == "Sign in / Sign out"
        // );
        // if (!choiceFound)
        //   this.loginModeOptions.push({
        //     text: "Sign in / Sign out",
        //     value: "signIn_signOut",
        //   });
      }
    },
    */
    journey(journey) {
      if (journey?.id !== this.originalSelectedJourney?.id) {
        this.showOptions = true;
        this.form.applayAll = 0;
      } else {
        this.showOptions = false;
        this.form.applayAll = null;
      }
    },
    getIsSignInOutMode(getIsSignInOutMode) {
      if (getIsSignInOutMode) {
        this.loginModeOptions[1].disabled = true;
        this.form.area.login_mode = "checkIn_only";
      } else {
        this.loginModeOptions[1].disabled = false;
      }
    },
  },
  methods: {
    ...mapActions("sites", [
      "updateArea",
      "createArea",
      "fetchSites",
      "fetchAllAreasInEntity",
      "checkSignInOutMode",
      "fetchCountUsersSingnedIn",
    ]),
    ...mapActions("journey", ["fetchJourneyList"]),
    async onSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.submitted = true;
      this.form.area.journey_id = this.journey.id;
      this.form.area.site_id = this.site.id;

      this.form.area.settings = {
        auto_sign_out: this.form.area.auto_sign_out ? 1 : 0,
        login_mode: this.form.area.login_mode,
        sign_out_mode: this.form.area.sign_out_mode,
        auto_sign_out_email_notification: this.form.area
          .auto_sign_out_email_notification
          ? 1
          : 0,
      };

      (await this.siteInfoLength)
        ? this.$emit("updateArea", {
            id: this.areaId,
            params: this.form,
          },this.modal_id)
        : ((this.form.area.parent_id = this.area.id),
          (this.form.area.site_id = this.site.id),
          this.$emit("createArea", {
            params: this.form,
          },this.modal_id));
    },
    requestAreas() {
      this.fetchJourneyList();
    },
    updateAreas() {
      this.$store.dispatch("sites/fetchAreasBySite", this.site.id);
    },
  },
  async beforeMount() {
    this.siteJourneys = this.getModalInfo?.journeys;
    this.siteInfoLength =
      this.getModalInfo && Object.keys(this.getModalInfo).length > 0
        ? true
        : false;
    await this.$store.dispatch("sites/fetchEntitySites");
    await this.fetchCountUsersSingnedIn(this.getModalInfo.id);
    await this.fetchJourneyList();

    let parentAreaId = this.getModalInfo?.parent_id;

    this.$store.dispatch("sites/fetchAreasBySite", this.site.id).then((res) => {
      let currentAreasInSite = res.data;

      //Get parent area if 'parent_id' field exist on current area
      if (parentAreaId) {
        currentAreasInSite.forEach((area) => {
          if (area.id == parentAreaId) {
            this.area = area;
          }
        });
      }
    });

    if (this.getModalInfo.settings[0].pivot.value == "checkIn_only") {
      await this.checkSignInOutMode({
        id: this.getModalInfo.id,
        action: "update",
      });
    }

    if (this.siteInfoLength) {
      const { id, name, description, journey_id } = this.getModalInfo;
      this.areaId = id;
      this.form.area.name = name;
      this.form.area.description = description;
      this.form.site_id = this.site.id;
      // journeys
      this.getJourneyList.length > 0 &&
        this.getJourneyList.map((journey) => {
          journey.id == journey_id
            ? (this.journey = this.originalSelectedJourney = journey)
            : "";
          console.log("journey", this.journey);
        });

      this.form.area.login_mode = this.getModalInfo.settings[0].pivot.value;
      this.form.area.auto_sign_out =
        this.getModalInfo.settings[1] &&
        this.getModalInfo.settings[1].pivot.value == "1";
      this.form.area.sign_out_mode = this.getModalInfo.settings[2]
        ? this.getModalInfo.settings[2].pivot.value
        : "at_midnight";
      this.form.area.auto_sign_out_email_notification =
        this.getModalInfo.settings[3] &&
        this.getModalInfo.settings[3].pivot.value == "1"
          ? true
          : false;
    }
    this.areaModeOnMount = this.getModalInfo.settings[0].pivot.value;
    this.isLoading = false;
  },
};
</script>

<template>
  <div class="update-user-type-wrapper">
    <h4 class="allareakiosk-header">
      {{ siteInfoLength ? "Edit Area" : "Add Area" }}
    </h4>
    <b-spinner
      v-if="isLoading"
      variant="secondary"
      role="status"
      size="sm"
      class="modal-spinner"
    />
    <div v-else>
      <template v-if="siteJourneys && siteJourneys.length">
        <!-- sites  -->
        <div class="sities-con">
          <b-form-group>
            <vp-input
              v-model="site.name"
              :readOnly="true"
              label="Site"
              :disabled="true"
            />
          </b-form-group>
        </div>
        <div class="form-groups multi-inputs">
          <!-- name   -->
          <b-form-group>
            <vp-input
              id="name"
              v-model="$v.form.area.name.$model"
              label="Area Name"
              maxlength="20"
              :disabled="submitted"
              :invalid="submitted && $v.form.area.name.$error"
            />
            <div
              v-if="submitted && $v.form.area.$error"
              class="invalid-feedback"
            >
              <span v-if="submitted && !$v.form.area.name.required"
                >Name is required.</span
              >
              <span v-else-if="submitted && !$v.form.area.name.maxLength"
                >The maximum length is
                {{ $v.form.area.name.$params.maxLength.max }} characters</span
              >
            </div>

            <!-- v-if="getIsSignInOutMode && !siteInfoLength" -->
            <p
              style="width:379px"
              class="h5 mb-2 signinout-notes"
              v-if="getIsSignInOutMode && areaModeOnMount == 'checkIn_only'"
            >
              <b>Note: </b>
              This area can't have "Sign in / Sign out" mode because one of its
              parents or children has the same mode.
            </p>
          </b-form-group>
          <!-- desc  -->
          <b-form-group>
            <vp-textarea
              id="description"
              v-model="$v.form.area.description.$model"
              type="text"
              label="Description (Optional)"
              :disabled="submitted"
              maxlength="255"
            ></vp-textarea>
            <div
              v-if="submitted && $v.form.area.description.$error"
              class="invalid-feedback"
            >
              <span v-if="submitted && !$v.form.area.description.maxLength">
                The maximum length is
                {{ $v.form.area.description.$params.maxLength.max }} characters
              </span>
            </div>
          </b-form-group>
          <!-- area  -->
          <b-form-group>
            <vp-multiselect
              id="area"
              v-model="area"
              title="Area"
              :options="areaOptions"
              placeholder="Parent Area"
              :showLabels="false"
              label="name"
              :allowEmpty="true"
              :disabled="submitted"
              :showPlaceholderIcon="true"
            />
            <p class="signinout-notes" style="width:379px">
              <b>Note:</b> To change the area's parent, click the action “Move
              Area” from the “Sites & Kiosks” grid.
            </p>
          </b-form-group>

          <!-- journey  -->
          <b-form-group>
            <vp-multiselect
              id="journey"
              v-model="$v.journey.$model"
              :options="siteJourneys"
              :showPlaceholderIcon="true"
              title="Journey"
              :show-labels="false"
              label="name"
              :allowEmpty="true"
              :disabled="submitted"
              zIndex="2"
            />
          </b-form-group>

          <b-form-group
            label-cols-sm="4"
            label-cols-lg="12"
            id="applyJourneyTo"
            label="Apply journey to"
            label-for="applyJourneyTo"
            v-if="siteInfoLength && showOptions"
          >
            <div class="flex-row mb-5 ">
              <b-form-group
                class="custom-radios custom-activeRadio signout-mode"
                :disabled="submitted"
                v-slot="{ ariaDescribedbyThree }"
              >
                <b-form-radio-group
                  class="topPadding d-flex justify-content-between  flex-column"
                  style="height:70px;"
                  id="radio-group-3"
                  :options="applyJourneyToOptions"
                  :aria-describedby="ariaDescribedbyThree"
                  name="radio-optionsThree"
                  v-model="form.applayAll"
                ></b-form-radio-group>
              </b-form-group>
            </div>
          </b-form-group>

          <b-form-group
            label-cols-sm="12"
            label-cols-lg="12"
            style="margin-left:22px;"
            id="loginMode"
            label="Login Mode"
            label-for="loginMode"
            class="label-positionLogin"
          >
            <!-- <div class="flex-row mb-5"> -->
            <b-form-group
              class="custom-radios custom-activeRadio login-mode"
              :disabled="submitted"
              v-slot="{ ariaDescribedby }"
            >
              <b-form-radio-group
                id="radio-group-1"
                :options="loginModeOptions"
                :aria-describedby="ariaDescribedby"
                name="radio-options"
                v-model="$v.form.area.login_mode.$model"
                class="topPadding"
              ></b-form-radio-group>
            </b-form-group>
            <!-- </div> -->
          </b-form-group>

          <b-form-group
            label-cols-sm="12"
            label-cols-lg="12"
            style="margin-left:22px;"
            id="autoSignOut"
            label="Auto Sign out"
            label-for="autoSignOut"
            v-if="
              form.area.login_mode == 'signIn_signOut' &&
                (!getIsSignInOutMode || siteInfoLength)
            "
          >
            <!-- <div> -->
            <b-form-checkbox
              class="switch-gray radio-updateArea"
              :disabled="submitted"
              v-model="$v.form.area.auto_sign_out.$model"
              name="check-button"
              switch
            >
              <!-- <b>(Checked: {{ autoSignOut }})</b> -->
            </b-form-checkbox>
            <!-- </div> -->
          </b-form-group>

          <b-form-group
            id="signOutMode"
            label-for="signOutMode"
            v-if="
              form.area.login_mode == 'signIn_signOut' &&
                form.area.auto_sign_out &&
                (!getIsSignInOutMode || siteInfoLength)
            "
          >
            <div
              class="flex-row"
              style="margin-top:47px;margin-bottom:26px;margin-left: 27px;"
            >
              <b-form-group
                class="custom-radios custom-activeRadio signout-mode"
                :disabled="submitted"
                v-slot="{ ariaDescribedbyTwo }"
              >
                <b-form-radio-group
                  class="topPadding"
                  id="radio-group-2"
                  :options="signOutModeOptions"
                  :aria-describedby="ariaDescribedbyTwo"
                  name="radio-optionsTwo"
                  v-model="$v.form.area.sign_out_mode.$model"
                ></b-form-radio-group>
              </b-form-group>
            </div>
          </b-form-group>

          <b-form-group
            class="users-notification"
            v-if="
              form.area.login_mode == 'signIn_signOut' &&
                form.area.auto_sign_out
            "
          >
            <b-form-checkbox
              name="check-button"
              :disabled="submitted"
              v-model="$v.form.area.auto_sign_out_email_notification.$model"
              >Notify users by email when they are auto signed out from this
              area.</b-form-checkbox
            >
          </b-form-group>
        </div>
        <div
          class="ml-4 text-center"
          v-if="
            getCountUsersSingnedIn &&
              form.area.login_mode == 'checkIn_only' &&
              getModalInfo &&
              getModalInfo.settings &&
              getModalInfo.settings[0].pivot.value == 'signIn_signOut'
          "
        >
          <p style="width:391px" class="h5 mb-2 signinout-notes">
            <b>Note:</b>
            By changing the area’s login mode, the visit status of any signed in
            user will no longer be “Signed in“ or “Auto signed in“.
          </p>
        </div>
        <hr class="mr-5 mt-5" />
        <div class="actions-btns mt-4">
          <button
            :disabled="
              getLoading ||
                (!$v.form.$anyDirty && !$v.journey.$dirty) ||
                $v.form.$invalid ||
                $v.journey.$invalid
            "
            class="submit-btn btn btn-primary add-submit"
            size="md"
            @click="onSubmit"
          >
            <i
              v-if="getLoading"
              class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
            ></i>
            {{ siteInfoLength > 0 ? "Edit" : "Submit" }}
          </button>
          <button
            class="btn btn-outline-danger cancel-reject"
          :class="{ 'cursor-stop': submitted }"
            @click="$bvModal.hide('editAreaInSite_' + modal_id)"
            :disabled="submitted"
          >
            Cancel
          </button>
        </div>
      </template>
      <template v-else>
        <h3>No journeys are available to be assigned.</h3>
        <p>
          You will not be able to add a new area because there are no journeys
          available to be assigned to areas located inside {{ site.name }} site.
        </p>

        <button
          :disabled="submitted"
          @click="$bvModal.hide(`editAreaInSite_${getModalInfo.id}`)"
        >
          Okay
        </button>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
::v-deep {
  .signinout-notes {
    padding-left: 20px;
    font-family: "Lato";
    line-height: 24px;
    letter-spacing: 0.25px;
    font-size: 14px;
    color: #939393;
    font-weight: 400;
    margin-top: 8px;
    margin-bottom: -3px !important;
    b {
      font-weight: 700;
    }
  }
  .cursor-stop {
    cursor: not-allowed;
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
// .topPadding {
//   padding-top: 0.8rem;
// }

// .update-user-type-wrapper {
//   select {
//     word-wrap: normal;
//     display: block;
//     width: 100%;
//     height: calc(1.5em + 0.94rem + 2px);
//     padding: 0.47rem 0.75rem;
//     font-size: 0.8125rem;
//     font-weight: 400;
//     line-height: 1.5;
//     color: #495057;
//     background-color: #fff;
//     background-clip: padding-box;
//     border: 1px solid #ced4da;
//     border-radius: 0.25rem;
//   }
//   .header {
//     background-color: #f8f8fb;
//     padding: 1% 0px;
//     margin-bottom: 5%;
//   }
//   .form-groups {
//     padding-bottom: 1%;
//     margin-bottom: 40px;
//     .x-position {
//       background-position: top calc(0.375em + 0.235rem) right
//         calc(0.375em + 0.535rem) !important;
//     }
//   }
//   .modal-title {
//     text-align: center;
//     font-size: 19px;
//     font-weight: 700;
//   }
//   .input-label {
//     width: 400px;
//   }
// }
// .modal-content .modal-body {
//   padding: 0px !important;
// }
// p.area-header {
//   font-family: "Lato";
//   font-style: normal;
//   font-weight: 700;
//   font-size: 17px;
//   line-height: 20px;

//   color: #000000;
// }
</style>
<style lang="scss">
// .custom-activeRadio .custom-radio .custom-control-label span {
//   padding-left: 0px !important;
// }
// .topPadding {
//   margin-top: 10px !important;
// }
// div#editAreaInSite_ {
//     background: red;

//     div#editAreaInSite____BV_modal_content_ {
//     background: yellow;
//     // width: 597px!important;
//     position: absolute;
//   // float: left;
//   // left: 50%;
//   // top: 50%;
//   // transform: translate(-50%, 5%);
//     div#editAreaInSite____BV_modal_body_ {
//      padding:0px!important;
//       .update-user-types-wrapperr{
//         padding: 41px 0px 0px 46px;
//         h4.allareakiosk-header {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 17px;
//     line-height: 20px;
//     color: #000000;
//     margin: 0px auto 51px 0px;

// }
// .sities-con{
//   padding:0px 36px;
//   input#site {
//   background: #f2f2f2!important;
//   &::placeholder{
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: rgba(0, 0, 0, 0.87);

// opacity: 0.8;
//   }
// }
//   .multiselect__tags{
//       height:55px!important;
//       background: #f2f2f2!important;
//       border-radius: 4px!important;
//           border: none!important;
//           display: flex;
//       align-items: center;
//       .multiselect__single{
//         background: #f2f2f2!important;
//         font-family: 'Lato';
//         font-style: normal;
//         font-weight: 700!important;
//         font-size: 16px!important;
//         line-height: 17px!important;
//         width: 100px!important;
//         letter-spacing: 0.25px;
//         /* Input text */
//         color: rgba(0, 0, 0, 0.87)!important;
//         opacity: 0.8;
//       }
//       .multiselect__placeholder {
//         font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 16px!important;
// line-height: 17px!important;
// padding-left:10px;

// letter-spacing: 0.25px;

// color: #787878!important;
//       }
//     }
// }
// .multi-inputs {
//   padding:0px 36px;
//   input#name {
//     height: 55px;
//     background: #F2F2F2;
// border-radius: 4px;
// border: none;
// outline: none;
// font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// position: relative;
// letter-spacing: 0.25px;
// color: rgba(0, 0, 0, 0.87);
// // opacity: 0.8;
// padding-left:20px;
// transition: .6s!important;
// &::placeholder{

//   font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 17px;
// letter-spacing: 0.25px;

// color: rgba(96, 96, 96, 0.87);
// // opacity: 0!important;
// opacity: 0.8;
// }
// &:focus::placeholder{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 12px!important;
// line-height: 17px!important;
// letter-spacing: 0.25px;
// z-index: 99999;
// color: #103F5E!important;
// transform: translate(0px,-19px);
// opacity: 0.8;
// }

// }
// textarea.form-control {
//   background: #f2f2f2 !important;
//   border-radius: 4px;
//   border: none !important;
//  height:105px;
// }
// textarea::placeholder {
//   font-family: "Lato";
//   font-style: normal;
//   font-weight: 400;
//   font-size: 16px;
//   line-height: 17px;
//   padding-left: 5px;
//   // padding-top: 15px;
//   letter-spacing: 0.25px;

//   color: rgba(96, 96, 96, 0.87);

//   opacity: 0.8;
// }

// .multiselect__tags{
//       height:55px!important;
//       background: #f2f2f2!important;
//       border-radius: 4px!important;
//           border: none!important;
//           display: flex;
//       align-items: center;
//       .multiselect__single{
//         background: #f2f2f2!important;
//         font-family: 'Lato';
//         font-style: normal;
//         font-weight: 700!important;
//         font-size: 16px!important;
//         line-height: 17px!important;
//         width: 200px!important;
//         letter-spacing: 0.25px;
//         /* Input text */
//         color: rgba(0, 0, 0, 0.87)!important;
//         opacity: 0.8;
//       }
//       .multiselect__placeholder {
//         font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 16px!important;
// line-height: 17px!important;
// padding-left:10px;

// letter-spacing: 0.25px;

// color: #787878!important;
//       }
//     }
//     input#area,input#journey {
//   background: #f2f2f2!important;
//   &::placeholder{
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: rgba(0, 0, 0, 0.87);

// opacity: 0.8;
//   }
// }
// label#loginMode__BV_label_ {
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// letter-spacing: 0.25px;
// color: #787878;
// }
// .custom-activeRadio .custom-radio .custom-control-label span {
//     padding-left: 20px !important;
//     padding-right: 10px!important;
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 17px;
// letter-spacing: 0.25px;
// color: rgba(96, 96, 96, 0.87);
// opacity: 0.8;
// }
// .custom-activeRadio .custom-radio .custom-control-input:checked ~ .custom-control-label span {
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// /* Main Button */

// color: #103F5E;

// opacity: 0.8;
// }

// label#autoSignOut__BV_label_ {
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: #787878;
// }
// .users-notification{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 188.5%;
// // padding-left:19px;
// color: #787878;
// .custom-checkbox .custom-control-label::before {
//     border: 3px solid #9f9f9f !important;
//     border-radius: 3px !important;
//     height: 17px !important;
//     width: 17px !important;
//     background-size: cover !important;
//     margin-top: 7px;
//     margin-right: 20px!important;
// }
// .custom-control-input:checked ~ .custom-control-label::before{
//   background: #757575;
//   border-color:#757575;
// }
// .custom-checkbox .custom-control-input:checked ~ .custom-control-label::after {
//   top:9px;
// }

// }
// }
// .actionsline-inside {
//     background: #707070;
//     height: 1px;
//     opacity: 0.15;
//     margin-top: 43px;
//     margin-bottom: 20px;
//     margin-right: 36px!important;
// }
// .actions-btns {
//     margin-right: 36px;
//     // background: red;
//     margin-bottom: 21px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     .submit-btn{
//       font-family: "Lato";
//     font-style: normal;
//     font-weight: 400!important;
//     font-size: 16px!important;
//     line-height: 19px!important;
//     text-align: center;
//     color: #FFFFFF!important;
//     margin-right: 15px!important;
//     width: 111px!important;
//     height: 33px!important;
//     border-radius: 16px!important;
//     display: flex;
//     align-items: center;
//     justify-content: center;
// }
// .cancel-reject {
//   margin-left:15px;
//     width: 111px!important;
//     height: 33px!important;
//     border-radius: 16px!important;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 400!important;
//     font-size: 16px!important;
//     line-height: 19px!important;
//     text-align: center;

// }
// }

//       }
// }
// }
// }
</style>
