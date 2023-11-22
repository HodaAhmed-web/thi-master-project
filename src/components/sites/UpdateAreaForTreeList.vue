<script>
import { mapActions, mapGetters } from "vuex";
import { required, maxLength } from "vuelidate/lib/validators";
import Multiselect from "vue-multiselect";

export default {
  name: "UpdateActionForm",
  components: { Multiselect },
  data() {
    return {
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
      site: null,
      siteId: null,
      area: "",
      areaId: null,
      areaOptions: [{ id: null, name: "Assigned As Parent" }],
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
      state && this.$bvModal.hide("addAreaGeneral_");
    },
    getSites(sites) {
      this.siteOptions = JSON.parse(JSON.stringify(sites));
      // return this.areaOptions;
    },
    site(site) {
      this.$store.dispatch("sites/fetchAreasBySite", site.id);
    },
    getAreas(areas) {
      // console.log("watch", areas);
      this.areaOptions = JSON.parse(JSON.stringify(areas));
      return this.areaOptions.push({ id: null, name: "Assigned As Parent" });
    },
    area(area) {
      // console.log("watch area", area);
      if (area && area.id) this.checkSignInOutMode({id:area.id,action:'add'});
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
    journey(journey) {
      // console.log("journey changed");
      if (journey.id !== this.originalSelectedJourney.id) {
        this.showOptions = true;
        this.form.applayAll = 0;
      } else {
        this.showOptions = false;
        this.form.applayAll = null;
      }
    },
    getIsSignInOutMode(getIsSignInOutMode) {
      console.log("getIsSignInOutMode", getIsSignInOutMode);
      if (getIsSignInOutMode) {
        this.loginModeOptions[1].disabled = true;
        // Object.assign(this.loginModeOptions[1],{disabled:true});
        this.form.area.login_mode = "checkIn_only";
        // }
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
      this.submitted = true;
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }
      this.form.area.journey_id = this.journey.id;
      // this.form.applayAll = truei;
      this.form.area.settings = {
        auto_sign_out: this.form.area.auto_sign_out ? 1 : 0,
        login_mode: this.form.area.login_mode,
        sign_out_mode: this.form.area.sign_out_mode,
        auto_sign_out_email_notification: this.form.area
          .auto_sign_out_email_notification
          ? 1
          : 0,
      };
      // console.log("this.form", this.form, this.areaId);
      (await this.siteInfoLength)
        ? this.updateArea({
            id: this.areaId,
            params: this.form,
          }).then(async() => {
            await this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
          })
        : ((this.form.area.parent_id = this.area.id),
          (this.form.area.site_id = this.site.id),
          this.createArea({
            params: this.form,
          })).then(async() => {
            await this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
          });
      // setTimeout(async () => {
      //   await this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
      // }, 500);
    },
    requestAreas() {
      this.fetchJourneyList();
    },
  },
  beforeMount() {
    // console.log("getAreas", this.getAreas);
    // console.log("getmodalinfo", this.getModalInfo);
    // if (
    //   !this.getAreasMode ||
    //   (this.getModalInfo.setting &&
    //     this.getModalInfo.setting[0].pivot.value == "signIn_signOut")
    // )
    //   this.loginModeOptions.push({
    //     text: "Sign in / Sign out",
    //     value: "signIn_signOut",
    //   });
    // get areas by site id
    // this.fetchAllAreasInEntity();
    // this.$store.dispatch("sites/fetchAllAreasInEntity");
    this.$store.dispatch("sites/fetchEntitySites");
    this.fetchJourneyList();

    this.siteInfoLength =
      this.getModalInfo && Object.keys(this.getModalInfo).length > 0
        ? true
        : false;

    if (this.siteInfoLength) {
      // this.fetchCountUsersSingnedIn(this.getModalInfo.id);
    }
    if (this.siteInfoLength) {
      // console.log("gg", this.getModalInfo);
      if (this.getModalInfo.setting[0].pivot.value == "checkIn_only")
        this.checkSignInOutMode({id:this.getModalInfo.id,action:'add'});
      const { id, name, description, journey_id, site } = this.getModalInfo;
      // console.log(this.getModalInfo);
      this.areaId = id;
      this.form.area.name = name;
      this.form.area.description = description;
      this.form.site_id = site.id;
      // journeys
      this.getJourneyList.length > 0 &&
        this.getJourneyList.map((journey) => {
          journey.id == journey_id
            ? (this.journey = this.originalSelectedJourney = journey)
            : "";
          console.log("journey", this.journey);
        });

      this.form.area.login_mode = this.getModalInfo.setting[0].pivot.value;
      this.form.area.auto_sign_out =
        this.getModalInfo.setting[1] &&
        this.getModalInfo.setting[1].pivot.value == "1";
      this.form.area.sign_out_mode = this.getModalInfo.setting[2]
        ? this.getModalInfo.setting[2].pivot.value
        : "at_midnight";
      this.form.area.auto_sign_out_email_notification =
        this.getModalInfo.setting[3] &&
        this.getModalInfo.setting[3].pivot.value == "1"
          ? true
          : false;
    }
  },
};
</script>

<template>
  <div class="update-user-types-wrapperr">
    <h4 class="allareakiosk-header">
      {{ siteInfoLength ? "Edit Area" : "Add Area" }}
    </h4>
    <!-- sites  -->
    <div class="sities-con">
    <b-form-group>
      <multiselect
        id="site"
        v-model="site"
        :options="siteOptions"
        placeholder="Site"
        :show-labels="false"
        label="name"
        :allowEmpty="true"
      />
    </b-form-group>
  </div>
    <div class="form-groups multi-inputs">
      <!-- name   -->
      <b-form-group>
        <b-form-input
          id="name"
          v-model="form.area.name"
          type="text"
          placeholder="Area Name"
          :class="{
            'is-invalid': submitted && $v.form.area.name.$error,
            'cursor-stop':form.area.name && form.area.name.length >=20
          }"
          maxlength="20"
        ></b-form-input>
        <div v-if="submitted && $v.form.area.$error" class="invalid-feedback">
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
        <b-form-textarea
          id="description"
          v-model="form.area.description"
          type="text"
          placeholder="Description"
          :class="{
            'is-invalid x-position':
              submitted && $v.form.area.description.$error,
          }"
        ></b-form-textarea>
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
        <multiselect
          id="area"
          v-model="area"
          :options="areaOptions"
          placeholder="Parent Area"
          :show-labels="false"
          label="name"
          :allowEmpty="true"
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
          
            The selected area has a “Sign in / Sign out“  login mode and none of its sub
            areas should have the same mode.
          </template
        >

        <template v-else-if="area && area.id">
            <b>Note: </b>
            One of the parents of the selected area has a "Sign in / Sign out"
            login mode and none of its sub areas should have the same mode.
        </template>
      </p>

      <!-- journey  -->
      <b-form-group>
        <multiselect
          id="journey"
          v-model="journey"
          :options="getJourneyList"
          placeholder="Journey"
          :show-labels="false"
          label="name"
          :allowEmpty="true"
          @open="requestAreas"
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
              class="topPadding "
             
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
        There are {{ getCountUsersSingnedIn }} active visits in this area, their
        statuses will no longer be “Signed in“ or “Auto signed in“.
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
        style="margin-left:15px;"
        label-for="signOutMode"
        v-if="
          form.area.login_mode == 'signIn_signOut' &&
            form.area.auto_sign_out &&
            (!getIsSignInOutMode || siteInfoLength)
        "
      >
        <div class="flex-row " style="margin-top:47px;margin-bottom:26px;margin: left 12px;">
          <b-form-group
          style="margin-left:12px;"
            class="custom-radios custom-activeRadio signout-mode"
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
        v-if="
          form.area.login_mode == 'signIn_signOut' && form.area.auto_sign_out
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
        :disabled="getLoading || disableBtn"
        class="submit-btn btn btn-primary add-submit"
        size="md"
        @click="onSubmit"
      >
        <i
          v-if="getLoading"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        {{ siteInfoLength > 0 ? "Update" : "Add" }}
      </button>
      <button
        class="btn btn-outline-danger cancel-reject"
        @click="$bvModal.hide('addAreaGeneral_')"
      >
        Cancel
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
::v-deep{
  .cursor-stop {
    cursor: not-allowed;
  }
  .signinout-notes{
    width:376px;
    font-family: 'Lato';
    line-height: 24px;
    letter-spacing: 0.25px;
    font-size: 14px;
    color:#939393;
    font-weight: 400;
    b{
      font-weight: 700;
    }
  }
}
</style>
<style lang="scss">
div#addAreaGeneral_ {
    // background: red;
    
    div#addAreaGeneral____BV_modal_content_ {
    // background: yellow;
    width: 597px!important;
    position: absolute;
  // float: left;
  // left: 50%;
  // top: 50%;
  // transform: translate(-50%, 5%);
    div#addAreaGeneral____BV_modal_body_ {
     padding:0px!important;
 
      .update-user-types-wrapperr{
        padding: 41px 0px 0px 46px;
        h4.allareakiosk-header {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 17px;
    line-height: 20px;
    color: #000000;
    margin: 0px auto 51px 0px;

}
.multiselect{
  width: 415px;
}
.sities-con{
  width: 415px;
  padding:0px 36px;
  input#site {
  background: #f2f2f2!important;
  &::placeholder{
    font-family: 'Lato';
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
  .multiselect__tags{
      height:55px!important;
      background: #f2f2f2!important;
      border-radius: 4px!important;
          border: none!important;
          display: flex;
      align-items: center;
      .multiselect__single{
        background: #f2f2f2!important;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700!important;
        font-size: 16px!important;
        line-height: 17px!important;
        width: 300px!important;
        letter-spacing: 0.25px;
        /* Input text */
        color: rgba(0, 0, 0, 0.87)!important;
        opacity: 0.8;
      }
      .multiselect__placeholder {
        font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 16px!important;
line-height: 17px!important;
padding-left:10px;

letter-spacing: 0.25px;

color: #787878!important;
      }
    }
}
.multi-inputs {
  padding:0px 36px;
  input#name {
    width: 415px;
    height: 55px;
    background: #F2F2F2;
border-radius: 4px;
border: none;
outline: none;
font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
position: relative;
letter-spacing: 0.25px;
color: rgba(0, 0, 0, 0.87);
// opacity: 0.8;
padding-left:20px;
transition: .6s!important;
&::placeholder{
  
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;

color: rgba(96, 96, 96, 0.87);
// opacity: 0!important;
opacity: 0.8;
}
&:focus::placeholder{
  font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 12px!important;
line-height: 17px!important;
letter-spacing: 0.25px;
z-index: 99999;
color: #103F5E!important;
transform: translate(0px,-19px);
opacity: 0.8;
}

}
textarea.form-control {
  width: 415px;
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
 height:105px;
}
textarea::placeholder {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  padding-left: 5px;
  // padding-top: 15px;
  letter-spacing: 0.25px;

  color: rgba(96, 96, 96, 0.87);

  opacity: 0.8;
}

.multiselect__tags{
      height:55px!important;
      background: #f2f2f2!important;
      border-radius: 4px!important;
          border: none!important;
          display: flex;
      align-items: center;
      .multiselect__single{
        background: #f2f2f2!important;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700!important;
        font-size: 16px!important;
        line-height: 17px!important;
        width: 300px!important;
        letter-spacing: 0.25px;
        /* Input text */
        color: rgba(0, 0, 0, 0.87)!important;
        opacity: 0.8;
      }
      .multiselect__placeholder {
        font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 16px!important;
line-height: 17px!important;
padding-left:10px;

letter-spacing: 0.25px;

color: #787878!important;
      }
    }
    input#area,input#journey {
      width: 415px;
  background: #f2f2f2!important;
  &::placeholder{
    font-family: 'Lato';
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
label#loginMode__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-bottom:27px;
letter-spacing: 0.25px;
color: #787878;
margin-top: 34px;
}
.custom-activeRadio .custom-radio .custom-control-label span {
    padding-left: 20px !important;
    padding-right: 10px!important;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: rgba(96, 96, 96, 0.87);
    opacity: 0.8;
  
}
.custom-control.custom-control-inline.custom-radio:first-child {
margin-right: 60px;

}
.custom-activeRadio .custom-radio .custom-control-input:checked ~ .custom-control-label span {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

/* Main Button */

color: #103F5E;

opacity: 0.8;
}

label#autoSignOut__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-bottom: 14px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

color: #787878;
}
.users-notification{
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 188.5%;
// padding-left:19px;
color: #787878;
.custom-checkbox .custom-control-label{
  width:359px;
}
.custom-checkbox .custom-control-label::before {
    border: 3px solid #000000!important;
    border-radius: 3px !important;
    height: 17px !important;
    width: 17px !important;
    background-size: cover !important;
    margin-top: 7px;
    margin-right: 20px!important;
}
.custom-control-input:checked ~ .custom-control-label::before{
  background: #000000;
  border-color:#000000;
}
.custom-checkbox .custom-control-input:checked ~ .custom-control-label::after {
  top:9px;
}

}
}
.actionsline-inside {
    background: #707070;
    height: 1px;
    opacity: 0.15;
    margin-top: 43px;
    margin-bottom: 20px;
    width: 488px;
}
.actions-btns {
    margin-right: 36px;
    // background: red;
    margin-bottom: 21px;
    display: flex;
    align-items: center;
    justify-content: center;
    .submit-btn{
      font-family: "Lato";
    font-style: normal;
    font-weight: 400!important;
    font-size: 16px!important;
    line-height: 19px!important;
    text-align: center;
    color: #FFFFFF!important;
    margin-right: 15px!important;
    width: 111px!important;
    height: 33px!important;
    border-radius: 16px!important;
    display: flex;
    align-items: center;
    justify-content: center;
}
.cancel-reject {
  margin-left:15px;
    width: 111px!important;
    height: 33px!important;
    border-radius: 16px!important;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400!important;
    font-size: 16px!important;
    line-height: 19px!important;
    text-align: center;
    
}
}

      }
}
}
}
</style>