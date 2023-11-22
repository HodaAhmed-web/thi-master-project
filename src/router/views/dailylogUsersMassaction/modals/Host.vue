<template>
  <div class="massction-host-modal">
    <div class="modal-header-group">
      <p class="title-text mb-3">
        {{ modalTitle }}
      </p>
      <svg
        class="close-modal-btn"
        @click="$bvModal.hide('host')"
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

    <p class="host-text-header">
      Select the host
    </p>
    <div class="d-flex">
      <svg
        v-if="!hideIcon"
        data-v-360da7f5=""
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="magnifier-icon"
      >
        <path
          data-v-360da7f5=""
          d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
          fill="#787878"
        ></path>
      </svg>
      <multiselect
        class="massaction-host-input"
        :options="hostOptions"
        v-model="hostModel.selectedHost.name"
        :label="userSearchLabel"
        trackBy="user_id"
        placeholder="Search by name, phone number or email"
        :show-labels="false"
        :multiple="false"
        @search-change="findHost"
        @open="hideIcon = true"
        @close="hideIcon = false"
        :disabled="!hostModel.select_host_permitted"
      />
    </div>

    <span
      v-if="hostModel.allow_no_host_select && !hostModel.select_host_permitted"
      class="host-note-no-users-available"
      ><b>Note:</b> No users available to be selected as a host.</span
    >
    <!-- <div class="host-error-no-users-available">
      <span >No users available to be selected as a host and you will not be able to sign the user in.</span>
    </div> -->

    <b-form-checkbox
      v-if="hostModel.allow_no_host_select"
      v-model="hostModel.no_host_selected"
      class="host-checkbox mb-4"
    >
      <span v-text="hostModel.hostMessage"></span>
    </b-form-checkbox>

    <button
      class="fillin-btn"
      @click="onSubmit"
      :disabled="
        (hostModel.isDirty && !modelTouched) ||
          (!hostModel.selectedHost.name &&
            !hostModel.no_host_selected &&
            hostModel.allow_no_host_select) ||
          (!hostModel.selectedHost.name && !hostModel.allow_no_host_select)
      "
    >
      {{ hostModel.isDirty && !hostModel.allAction ? "UPDATE" : "ADD" }}
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import { debounce } from "lodash";

export default {
  data() {
    return {
      modelTouched: false,
      hideIcon: false,
      hostOptions: [],
      hostModel: {},
      userSearchLabel: "userName_with_userType",
      findHost: "",
      regEmail: /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))$/,
      modalTitle: "",
    };
  },
  watch: {
    "hostModel.selectedHost.name": {
      handler(selectedHost, previousHostValue) {
        if (previousHostValue) this.modelTouched = true;
        if (selectedHost) {
          this.hostModel.no_host_selected = false;
          this.hostModel.selectedHost.id = selectedHost.user_id;
        }
      },
    },
    "hostModel.no_host_selected": {
      handler(currentValue, previousValue) {
        if (currentValue) {
          this.hostModel.selectedHost.name = null;
          this.hostModel.selectedHost.id = null;
        }
        if (previousValue && this.hostModel.allow_no_host_select)
          this.modelTouched = true;
      },
    },
  },
  methods: {
    ...mapActions("visit", ["hostsBySearch"]),
    async findHostName(val) {
      this.hostOptions = [];
      this.userSearchLabel = "userName_with_userType";
      if (val.length) {
        const params = {
          journey_flow_id: this.hostModel.journey_flow_id,
          search: val,
          //   user_ids: this.hostModel.user_ids,
          //   user_id: this.hostModel.user_id,
          [this.hostModel.host_user_ids ? "user_ids" : "user_id"]:
            this.hostModel.host_user_ids || this.hostModel.user_id,
          site_id: this.hostModel.site_id,
          user_type_id: this.hostModel.user_type_id,
        };

        await this.hostsBySearch(params).then((data) => {
          this.hostOptions = data.data;
        });
        let checkStringIsEmail = this.validateEmail(val);
        if (checkStringIsEmail) {
          this.userSearchLabel = "email";
        } else if (!isNaN(val)) {
          this.userSearchLabel = "phone";
        } else {
          this.userSearchLabel = "userName_with_userType";
        }
      }
    },
    validateEmail(email) {
      let isEmailForm = false;
      if (this.regEmail.test(email)) {
        isEmailForm = true;
      }
      return isEmailForm;
    },
    onSubmit() {
      this.hostModel.isDirty = true;
      if (this.hostModel.allAction)
        this.$emit(
          "massActionHostSubmt",
          Object.assign(this.hostModel, { allAction: false })
        );
      else this.$emit("hostSubmit", this.hostModel);
      this.$bvModal.hide("host");
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo"]),
    ...mapGetters("visit", ["getHostsBySearch"]),
  },
  beforeMount() {
    this.hostModel = JSON.parse(JSON.stringify(this.getModalInfo));
    if (
      this.hostModel.area &&
      this.hostModel.area.login_mode === "Sign In / Sign Out"
    ) {
      this.hostModel.hostMessage = "Sign in without host";
    } else if (
      this.hostModel.area &&
      this.hostModel.area.login_mode === "Check in only"
    ) {
      this.hostModel.hostMessage = "Check in without host";
    }

    this.modalTitle =
      this.hostModel.selectedHost.id || this.hostModel.no_host_selected
        ? "Update Host"
        : "Add Host";
  },
  created() {
    this.findHost = debounce(this.findHostName.bind(this), 500);
  },
};
</script>

<style lang="scss">
.massction-host-modal {
  .host-text-header {
    margin-bottom: 15px;
    font-family: "Lato";
    font-size: 16px;
    font-weight: 400;
    color: #787878;
  }
  .fillin-btn {
    background: #103f5e;
    height: 44px;
    width: 405px;
    border-radius: 22px;
    border: 0;
    color: #fff;
    font-family: "Lato";
    font-size: 16px;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 0em;
    text-align: center;
    margin-top: 40px;
    margin-bottom: 17px;
  }
  .fillin-btn:disabled {
    background-color: #96abb8;
  }
  .modal-header-group {
    display: flex;
    justify-content: space-between;
    width: 250px;
    // text-align: center;
    margin: 15px auto 30px 167px;
    .title-text {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 17px;
      line-height: 20px;
      text-align: center;
      color: #000000;
    }
  }
  .multiselect__tags {
    width: 405px !important;
    height: 55px !important;
    background: #f2f2f2 !important;
    border-radius: 4px !important;
    border: none !important;
    display: flex;
    align-items: center;
    .multiselect__spinner {
      background: #f2f2f2 !important;
      margin-top: 10px;
      opacity: 1;
      color: black;
      z-index: 5;
    }

    .multiselect__placeholder {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 17px !important;
      padding-left: 10px;
      letter-spacing: 0.25px;
      opacity: 0.8;
      color: rgba(96, 96, 96, 0.87) !important;
    }
  }
  .massaction-host-input {
    .multiselect__content-wrapper {
      width: 415px !important;
    }
    .multiselect__single {
      margin-left: 40px;
      margin-top: 4px;
      width: 100% !important;
    }
    .multiselect__placeholder {
      margin-left: 40px;
    }
    .multiselect__select {
      display: none;
    }
    .multiselect__input {
      background: transparent !important;
    }
    .multiselect__single {
      background: #f2f2f2 !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 17px !important;
      width: 327px !important;
      letter-spacing: 0.25px;
      color: rgba(0, 0, 0, 0.87);

      opacity: 0.8;
    }
    .multiselect__placeholder {
      margin-left: 33px !important;
    }
  }
  .host-checkbox {
    position: relative;
    top: 28px;
    width: 220px;
    padding-bottom: 0 !important;
    // margin: auto;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0.25px;
    color: #666666;
    mix-blend-mode: normal;
    width: 300px;
    span {
      position: relative;
      bottom: 2px;
      right: -10px;
    }
  }
  .custom-control-label {
    width: 220px !important;
    margin-left: 25px !important;
  }
  .magnifier-icon {
    position: absolute;
    margin-left: 20px;
    margin-top: 20px;
    z-index: 99;
  }

  .host-note-no-users-available {
    margin-top: 8px;
    margin-left: 54px;
    color: var(--939393, #939393);
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    letter-spacing: 0.25px;
  }

  .host-error-no-users-available {
    width: 376px !important;
    margin-left: 58px;
    margin-top: 8px;
    color: var(--f-46-a-6-a, #f46a6a);
    text-align: center;
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 19px; /* 135.714% */
    letter-spacing: 0.25px;
  }

  .is-invalid {
    border: 1.5px solid #f46a6a !important;
    border-radius: 4px;
  }
}
</style>
