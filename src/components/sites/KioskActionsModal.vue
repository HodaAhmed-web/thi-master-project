<template>
  <div>
    <div class="door-modal-header">
      <p>{{ modalHeader }}</p>
    </div>

    <div class="door-modal-content">
      <p>
        <!-- begin::Open door -->
        <template v-if="actionType == actions.open_door">
          Are you sure you want to <b>“Open”</b> the door connected to the kiosk
          “{{ kioskInfo.kiosk_name }}”?
        </template>
        <!-- end::Open door -->

        <!-- begin::restart app -->
        <template v-else-if="actionType == actions.restart_app">
          Are you sure you want to “Restart” VisiPoint application on the kiosk
          “{{ kioskInfo.kiosk_name }}”?
        </template>
        <!-- end::restart app -->

        <!-- begin::restart kiosk -->
        <template v-else-if="actionType == actions.restart_kiosk">
          Are you sure you want to <b>“Restart”</b> the kiosk “{{
            kioskInfo.kiosk_name
          }}”?
        </template>
        <!-- end::restart kiosk -->
      </p>
    </div>

    <hr class="separate-line" />

    <div class="door-modal-footer">
      <div class="d-flex justify-content-between">
        <button class="btn-action btn-action-open" @click="submitAction()">
          {{ btnValue }}
        </button>
        <button
          class="btn-action btn-action-cancel"
          @click="$bvModal.hide('kioskActions' + kioskInfo.mac_address)"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: ["actionType", "kioskInfo"],
  data() {
    return {
      btnValue: null,
      modalHeader: null,
      actions: {
        open_door: "open_door",
        restart_app: "restart_app",
        restart_kiosk: "restart_kiosk",
      },
    };
  },
  beforeMount() {
    switch (this.actionType) {
      case this.actions.open_door:
        this.modalHeader = "Open Door";
        this.btnValue = "Open";
        break;
      case this.actions.restart_app:
        this.modalHeader = "Restart App";
        this.btnValue = "Restart";
        break;
      case this.actions.restart_kiosk:
        this.modalHeader = "Restart Kiosk";
        this.btnValue = "Restart";
        break;
    }
  },
  methods: {
    ...mapActions("daemon", ["pushRestart", "restartApp", "openDoor"]),
    submitAction() {
      switch (this.actionType) {
        case this.actions.open_door:
          this.openDoor(this.kioskInfo);
          break;
        case this.actions.restart_app:
          this.restartApp(this.kioskInfo);
          break;
        case this.actions.restart_kiosk:
          this.pushRestart(this.kioskInfo);
          break;
      }
      this.$bvModal.hide("kioskActions" + this.kioskInfo.mac_address);
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep {
  .door-modal-header {
    font-family: "Lato";
    font-weight: 700;
    font-size: 17px;
    line-height: 20.4px;
    margin-bottom: 17px;
    margin-left: -10px;
  }

  .door-modal-content {
    width: 420px;
    color: #787878;
    p {
      font-family: "Lato";
      font-weight: 400;
      font-size: 17.5px;
      line-height: 33px;
      margin-bottom: 17px;
      text-align: center;
      padding-right: 10px;
      b {
        font-weight: 700;
      }
    }
  }

  .separate-line {
    margin-top: 25px;
    margin-bottom: 20px;
  }
  .door-modal-footer {
    width: 250px;
    margin: auto;
    .btn-action {
      width: 111px;
      height: 33px;
      border: none;
      border-radius: 26px;
      font-family: "Lato";
      font-weight: 400;
      line-height: 19.2px;
      text-align: center;
    }
    .btn-action.btn-action-open {
      background-color: #103f5e;
      color: #ffffff;
    }
    .btn-action.btn-action-cancel {
      border: 1px solid #f46a6a !important;
      color: #f46a6a;
      background-color: #ffffff;
    }
  }
}
</style>
