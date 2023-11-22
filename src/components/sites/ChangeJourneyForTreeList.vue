<script>
import { mapActions, mapGetters } from "vuex";
import { requiredIf } from "vuelidate/lib/validators";

export default {
  name: "ChangeJourney",
  props: ["modal_id", "journey", "parentAreaJourneyId"],
  validations: {
    currentJourney: {
      required: requiredIf(function() {
        return this.inherit ? false : true;
      }),
    },
    inherit: {},
  },
  data() {
    return {
      disableIfNoValueChange: true,
      filteredJourneyList: [],
      siteJourney: [],
      inherit: false,
      currentJourney: "",
      site: null,
      area: null,
      submitted: false,
      action: null,
      sites: [],
      areas: [],
    };
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", ["getSites", "getAreas"]),
    ...mapGetters("journey", ["getJourneyList"]),
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("changeJourney_");
    },
  },
  methods: {
    ...mapActions("journey", ["fetchJourneyList"]),
    requestAreas() {
      this.fetchJourneyList();
    },
    async onSubmit() {
      this.submitted = true;
      if (!this.inherit && !this.currentJourney) return;
      this.$emit(
        "changeKioskJourney",
        {
          kiosk_id: this.getModalInfo.id,
          journey_id: this.inherit
            ? this.parentAreaJourneyId
            : this.currentJourney.id,
          area_id: this.getModalInfo.area_id,
        },
        `changeJourney_${this.modal_id}`
      );
    },
  },
  beforeMount() {
    this.currentJourney = this.journey;
    if (this.journey.id == this.parentAreaJourneyId) {
      this.inherit = true;
    }
    this.getJourneyList.map((item) => {
      if (item.id == this.getModalInfo.journey_id) {
        this.currentJourney = { id: item.id, name: item.name };
      }
    });
    this.siteJourney = this.getModalInfo.journeys;
  },
};
</script>

<template>
  <div>
    <h4 class="allareakiosk-header">Change Journey</h4>
    <b-form-group class="users-notification">
      <b-form-checkbox
        name="check-button"
        :disabled="submitted"
        v-model="$v.inherit.$model"
        >Inherit journey from the assigned area</b-form-checkbox
      >
    </b-form-group>

    <div class="form-groups multi-inputs" v-if="!inherit">
      <!-- journey  -->
      <b-form-group style="margin-top: 16px;">
        <vp-multiselect
          id="jourey"
          v-model="$v.currentJourney.$model"
          title="Journey"
          :options="siteJourney"
          :show-labels="false"
          label="name"
          :allowEmpty="true"
          :showPlaceholderIcon="true"
          :disabled="submitted"
        />
      </b-form-group>
    </div>
    <div class="actionsline-inside"></div>
    <!-- action btns  -->
    <div class="actions-btns">
      <button
        class="submit-btn btn btn-primary add-submit"
        size="md"
        @click="onSubmit"
        :disabled="submitted || $v.$invalid || !$v.$anyDirty"
      >
        <i
          v-if="submitted"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        Change
      </button>
      <button
        :disabled="submitted"
        :class="{ 'cursor-stop': submitted }"
        class="btn btn-outline-danger cancel-reject"
        @click="$bvModal.hide('changeJourney_' + modal_id)"
      >
        Cancel
      </button>
    </div>
  </div>
</template>
<style lang="scss">
div[id*="changeJourney"] {
  div[class*="modal-content"] {
    position: absolute;
    border-radius: 26px;
    float: left;
    left: 50%;
    top: 50%;
    transform: translate(-50%, 30%);
    width: 579px !important;
    .cursor-stop {
      cursor: not-allowed;
    }
    div[class*="modal-body"] {
      // padding: 0px!important;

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
      .users-notification {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 188.5%;
        margin-left: 74px;
        // padding-left:19px;
        color: #787878;
        .custom-checkbox .custom-control-label::before {
          border: 3px solid #000000 !important;
          border-radius: 3px !important;
          height: 17px !important;
          width: 17px !important;
          background-size: cover !important;
          margin-top: 7px;
          margin-right: 20px !important;
        }
        .custom-control-input:checked ~ .custom-control-label::before {
          background: #000000;
          border-color: #000000;
        }
        .custom-checkbox
          .custom-control-input:checked
          ~ .custom-control-label::after {
          top: 9px;
        }
      }
      .multi-inputs {
        // padding:0px 36px;
        padding-right: 81px;
        margin-left: 41px;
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
// }
</style>
