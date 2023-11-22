<script>
import { mapActions, mapGetters } from "vuex";
// import Multiselect from "vue-multiselect";
import { required, email } from "vuelidate/lib/validators";
import moment from "moment";

export default {
  name: "SiteActionForm",
  // components: { Multiselect },
  data() {
    return {
      siteInfoLength: null,
      siteId: null,
      // timezone: null,
      form: {
        site: {
          name: "",
          reception_email: "",
          entity_id: "",
          timezone: "",
        },
      },
      timezoneObject: null,
      submitted: false,
      areas_count: 0,
    };
  },
  validations: {
    form: {
      site: {
        reception_email: { required, email },
        name: { required },
        timezone: { required },
      },
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("authfack", ["currentEntity"]),
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("addSite_");
    },
  },
  methods: {
    ...mapActions("sites", ["updateSite", "createNewSite"]),
    onSubmit() {
      this.$v.$touch();
      if (this.$v.$invalid) return;

      this.submitted = true;
      this.siteInfoLength
        ? this.$emit("updateSite", {
            id: this.siteId,
            params: this.form,
          })
        : this.$emit("createNewSite", {
            params: this.form,
          });
    },
  },
  beforeMount() {
    this.areas_count = this.getModalInfo?.areas_count;
    this.timezoneObject = moment.tz.names();
    // set site data
    this.form.site.entity_id = this.currentEntity.id;
    this.siteInfoLength =
      this.getModalInfo && Object.keys(this.getModalInfo).length > 0;
    if (this.getModalInfo && Object.keys(this.getModalInfo).length > 0) {
      const { id, name, timezone, reception_email } = this.getModalInfo;
      this.form.site.name = name;
      this.form.site.reception_email = reception_email;
      this.siteId = id;
      timezone && (this.form.site.timezone = timezone);
    }
  },
};
</script>

<template>
  <div class="site-action-form">
    <h4 class="allareakiosk-header">
      {{ siteInfoLength > 0 ? "Edit Site" : "Add Site" }}
    </h4>
    <p
      v-if="!areas_count"
      class="vp-width-415 text-center vp-ml-35 vp-mb-24 vp-color-grey-2 vp-font-size-16"
    >
      To be able to add areas inside this site, make sure there are journeys
      available to assign.
    </p>
    <div class="form-groups site-addedit">
      <!-- name   -->
      <b-form-group class="site-name" id="siteName">
        <vp-input
          v-model="$v.form.site.name.$model"
          label="Site Name"
          width="415"
          maxlength="20"
          :disabled="submitted"
        />
      </b-form-group>

      <!-- Email Reception Address  -->
      <b-form-group class="contact-email" id="email">
        <vp-input
          v-model="$v.form.site.reception_email.$model"
          label="Contact Email"
          width="415"
          :disabled="submitted"
          :invalid="submitted && $v.form.site.reception_email.$error"
        />
      </b-form-group>

      <!-- timezone  -->
      <b-form-group class="timezone-input" id="timezone">
        <vp-multiselect
          id="timezone"
          v-model="$v.form.site.timezone.$model"
          title="Time Zone"
          :options="timezoneObject"
          :showLabels="false"
          :allowEmpty="true"
          :showPlaceholderIcon="true"
          dropDownStyle="relative"
          :showOptionsBorder="true"
          :disabled="submitted"
        />
      </b-form-group>
    </div>
    <div class="line-customization"></div>
    <div
      class="d-flex justify-content-center align-items-center allpopup-btns "
    >
      <button
        :disabled="
          submitted || $v.form.site.$invalid || !$v.form.site.$anyDirty
        "
        class="submit-btn btn btn-primary  approval-btn"
        size="md"
        @click="onSubmit"
      >
        <i
          v-if="submitted"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        {{ siteInfoLength > 0 ? "Edit" : "Add" }}
      </button>
      <button
        class="btn btn-outline-danger cancellation-btn "
        :class="{ 'cursor-stop': submitted }"
        @click="$bvModal.hide('addSite_')"
        :disabled="submitted"
      >
        Cancel
      </button>
    </div>
  </div>
</template>
<style lang="scss">
.cursor-stop {
  cursor: not-allowed;
}
div#addSite_ {
  // background: red;
  div#addSite____BV_modal_content_ {
    width: 579px;
    position: absolute;
    border-radius: 26px;
    float: left;
    left: 50%;
    top: 50%;
    transform: translate(-50%, 10%);
    div#addSite____BV_modal_body_ {
      .multiselect__content-wrapper {
        max-height: 120px !important;
      }
      padding: 0px !important;
      .site-action-form {
        padding: 41px 46px 0px 46px;
        h4.allareakiosk-header {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          color: #000000;
          margin: 0px auto 51px 0px;
        }
        .form-group {
          margin-bottom: 14px;
        }
        .form-groups.site-addedit {
          // padding: 0px 36px;
          width: 416px;
          margin: auto;
          input#siteName {
            width: 415px;
            height: 55px;
            background: #f2f2f2;
            border-radius: 4px;
            border: none;
            outline: none;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            position: relative;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87);
            opacity: 0.8;
            padding-left: 20px;
            transition: 0.6s !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 400;
              font-size: 16px;
              line-height: 17px;
              letter-spacing: 0.25px;

              color: rgba(96, 96, 96, 0.87);
            }
            &:focus::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700 !important;
              font-size: 12px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px;
              z-index: 99999;
              color: #103f5e !important;
              transform: translate(0px, -19px);
            }
          }

          input#email {
            width: 415px;
            height: 55px;
            background: #f2f2f2;
            border-radius: 4px;
            border: none;
            outline: none;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            position: relative;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87);
            opacity: 0.8;
            padding-left: 20px;
            transition: 0.6s !important;
            &::placeholder {
              z-index: 99999;
              font-family: "Lato" !important;
              font-style: normal;
              font-weight: 400 !important;
              font-size: 16px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px !important;

              color: rgba(96, 96, 96, 0.87) !important;
            }
            &:focus::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700 !important;
              font-size: 12px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px !important;
              z-index: 99999;
              color: #103f5e !important;
              transform: translate(0px, -19px);
              // opacity: 0.8;
            }
          }
          input#timezone {
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              letter-spacing: 0.25px;
              color: rgba(0, 0, 0, 0.87);
              opacity: 0.8;
            }
          }
        }
        .line-customization {
          height: 1px;
          opacity: 0.15;
          background: #707070;
          width: 488px;
          margin: 37px auto 20px auto;
          // margin-top: 37px;
          // margin-bottom: 20px;
        }
        .allpopup-btns {
          margin-bottom: 21px;
          // padding-right: 46px;
          button.submit-btn.btn.btn-primary.approval-btn {
            justify-content: center !important;
            background: #103f5e !important;
            border-radius: 16.6275px;
            width: 111px;
            height: 33px;
            margin-right: 15px;
            display: flex;
            align-items: center;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
            color: #ffffff;
          }
          button.btn.btn-outline-danger.cancellation-btn {
            margin-left: 15px !important;
            width: 111px;
            height: 33px;
            border: 1.5px solid #f46a6a !important;
            border-radius: 16.6275px !important;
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

<style scoped>
p {
  font-family: "lato";
}
</style>
