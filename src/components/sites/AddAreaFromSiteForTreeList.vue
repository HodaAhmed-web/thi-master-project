<script>
import { mapActions, mapGetters } from "vuex";
import { required, maxLength } from "vuelidate/lib/validators";

export default {
  name: "UpdateActionForm",
  props: ["site"],
  data() {
    return {
      siteJourneys: [],
      loading: true,
      loadingAreas: false,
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
      siteOnMount: null,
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
      },
    },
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
      "getLoader",
    ]),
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
      state && this.$bvModal.hide("addAreaFromSite_" + this.site.id);
    },
    getAreas(areas) {
      this.areaOptions = JSON.parse(JSON.stringify(areas));
      return this.areaOptions.push({ id: null, name: "Assigned As Parent" });
    },
    area(area) {
      if (area && area.id)
        this.checkSignInOutMode({ id: area.id, action: "add" });
      else {
        if (area.name == "Assigned As Parent") {
          this.loginModeOptions[1].disabled = false;
        }
      }
    },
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
      "fetchAreasBySite",
    ]),
    ...mapActions("journey", ["fetchJourneyList"]),
    async onSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.submitted = true;
      this.form.area.journey_id = this.journey.id;
      this.form.area.site_id = this.siteOnMount.id;
      this.form.area.parent_id = this.area.id;
      this.form.area.settings = {
        auto_sign_out: this.form.area.auto_sign_out ? 1 : 0,
        login_mode: this.form.area.login_mode,
        sign_out_mode: this.form.area.sign_out_mode,
        auto_sign_out_email_notification: this.form.area
          .auto_sign_out_email_notification
          ? 1
          : 0,
      };
      this.$emit("createArea", {
        params: this.form,
      });
    },
    requestAreas() {
      this.fetchJourneyList();
    },
    async updateAreas() {
      this.loadingAreas = true;
      await this.fetchAreasBySite(this.siteOnMount.id);
      this.loadingAreas = false;
    },
  },
  async beforeMount() {
    this.siteJourneys = this.getModalInfo?.journeys;
    this.siteOnMount = this.site;
    await this.fetchJourneyList();
    await this.fetchSites();
    this.siteOptions = this.getSites;
    this.$store.dispatch("sites/fetchAreasBySite", this.site.id);
    this.loading = false;
  },
};
</script>

<template>
  <div class="update-user-types-wrapperr">
    <h4 class="allareakiosk-header">
      Add Area
    </h4>
    <b-spinner
      v-if="loading"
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
              v-model="siteOnMount.name"
              :readOnly="true"
              label="Site"
              :disabled="true"
            />
          </b-form-group>
        </div>
        <div class=" multi-inputs ">
          <!-- name   -->
          <b-form-group>
            <vp-input
              id="name"
              v-model="form.area.name"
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
          </b-form-group>
          <!-- desc  -->
          <b-form-group>
            <vp-textarea
              id="description"
              v-model="form.area.description"
              type="text"
              label="Description (Optional)"
              maxlength="255"
              :disabled="submitted"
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
              :options="areaOptions"
              :show-labels="false"
              width="422"
              :showPlaceholderIcon="true"
              title="Parent Area"
              label="name"
              :allowEmpty="true"
              :disabled="loadingAreas || submitted"
              zIndex="3"
            />
          </b-form-group>
          <p
            class="h5 mb-2 signinout-notes"
            v-if="getIsSignInOutMode && !siteInfoLength"
          >
            <template
              v-if="area && area.id && area.loginMode == 'Sign In / Sign Out'"
            >
              <b>Note: </b>
              The selected area has a “Sign in / Sign out“ login mode and none
              of its sub areas should have the same mode.
            </template>

            <template v-else-if="area && area.id">
              <b>Note: </b>
              One of the parents of the selected area has a "Sign in / Sign out"
              login mode and none of its sub areas should have the same mode.
            </template>
          </p>

          <!-- journey  -->
          <b-form-group>
            <vp-multiselect
              id="journey"
              v-model="journey"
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
            <div class="flex-row mb-3">
              <b-form-group
                class="custom-radios custom-activeRadio signout-mode"
                v-slot="{ ariaDescribedbyThree }"
              >
                <b-form-radio-group
                  class="topPadding"
                  :disabled="submitted"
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
              :disabled="submitted"
              class="custom-radios custom-activeRadio login-mode"
              v-slot="{ ariaDescribedby }"
            >
              <b-form-radio-group
                id="radio-group-1"
                :options="loginModeOptions"
                :aria-describedby="ariaDescribedby"
                name="radio-options"
                v-model="form.area.login_mode"
                class="topPadding"
              ></b-form-radio-group>
            </b-form-group>
            <!-- </div> -->
          </b-form-group>
          <p
            class="h5 mb-2"
            style="color: #f46a6a; font-size: 14px"
            v-if="
              getCountUsersSingnedIn > 0 &&
                form.area.login_mode == 'checkIn_only' &&
                getModalInfo &&
                getModalInfo.setting &&
                getModalInfo.setting[0].pivot.value == 'signIn_signOut'
            "
          >
            <b-icon icon="info-circle-fill"></b-icon>
            There are {{ getCountUsersSingnedIn }} active visits in this area,
            their statuses will no longer be “Signed in“ or “Auto signed in“.
          </p>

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
              :disabled="submitted"
              class="switch-gray radio-updateArea"
              v-model="form.area.auto_sign_out"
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
              class="flex-row "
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
                  v-model="form.area.sign_out_mode"
                ></b-form-radio-group>
              </b-form-group>
            </div>
          </b-form-group>

          <b-form-group
            style="margin-left:27px;"
            class="users-notification"
            :disabled="submitted"
            v-if="
              form.area.login_mode == 'signIn_signOut' &&
                form.area.auto_sign_out
            "
          >
            <b-form-checkbox
              name="check-button"
              v-model="form.area.auto_sign_out_email_notification"
              >Notify users by email when they are auto signed out from this
              area.</b-form-checkbox
            >
          </b-form-group>
        </div>
        <div class="actionsline-inside"></div>
        <div class="actions-btns">
          <button
            :disabled="getLoading || disableBtn || submitted"
            class="submit-btn btn btn-primary add-submit"
            size="md"
            @click="onSubmit"
          >
            <i
              v-if="getLoading"
              class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
            ></i>
            Add
          </button>
          <button
            class="btn btn-outline-danger cancel-reject"
            :class="{ 'cursor-stop': submitted }"
            :disabled="submitted"
            @click="$bvModal.hide('addAreaFromSite_' + site.id)"
          >
            Cancel
          </button>
        </div>
      </template>
      <template v-else>
        <h3 class="noJourney-area">
          No journeys are available to be assigned.
        </h3>
        <p class="notAble-area">
          You will not be able to add a new area because there are no journeys
          available to be assigned to areas located inside "{{ site.name }}"
          site.
        </p>
        <div class="actionsline-inside2"></div>
        <div class="okay-area-container">
          <button
            class="okay-area"
            :disabled="submitted"
            @click="$bvModal.hide(`addAreaFromSite_${getModalInfo.id}`)"
          >
            Okay
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cursor-stop {
  cursor: not-allowed;
}
.topPadding {
  padding-top: 0.8rem;
}
.update-user-type-wrapper {
  select {
    word-wrap: normal;
    display: block;
    width: 100%;
    height: calc(1.5em + 0.94rem + 2px);
    padding: 0.47rem 0.75rem;
    font-size: 0.8125rem;
    font-weight: 400;
    line-height: 1.5;
    color: #495057;
    background-color: #fff;
    background-clip: padding-box;
    border: 1px solid #ced4da;
    border-radius: 0.25rem;
  }
  .header {
    background-color: #f8f8fb;
    padding: 1% 0px;
    margin-bottom: 5%;
  }
  .form-groups {
    padding-bottom: 1%;
    margin-bottom: 40px;
    .x-position {
      background-position: top calc(0.375em + 0.235rem) right
        calc(0.375em + 0.535rem) !important;
    }
  }
  .modal-title {
    text-align: center;
    font-size: 19px;
    font-weight: 700;
  }
  .input-label {
    width: 400px;
  }
}

::v-deep {
  .signinout-notes {
    width: 376px;
    font-family: "Lato";
    line-height: 24px;
    letter-spacing: 0.25px;
    font-size: 14px;
    color: #939393;
    font-weight: 400;
    b {
      font-weight: 700;
    }
  }
  .custom-checkbox .custom-control-label {
    width: 359px;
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
</style>
<syle lang="scss">

</syle>
