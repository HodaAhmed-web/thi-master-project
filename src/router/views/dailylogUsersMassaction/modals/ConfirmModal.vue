<template>
  <div class="massaction-confirm-modal">
    <template v-if="action_ids.indexOf(3) >= 0 && action_ids.indexOf(4) >= 0">
      <div class="confirm-modal-title">User Signed in/out</div>
      <div class="confirm-modal-body">
        Some users were successfully <b>"Signed in"</b> to "{{
          `${this.site_name} - ${this.area_name}`
        }}" and others were <b>"Signed out"</b>.
      </div>
    </template>

    <template v-else-if="action_ids.indexOf(1) >= 0">
      <div class="confirm-modal-title">User Checked in</div>
      <div class="confirm-modal-body">
        Users were successfully <b>"Checked in"</b> to "{{
          `${this.site_name} - ${this.area_name}`
        }}".
      </div>
    </template>

    <template v-else-if="action_ids.indexOf(3) >= 0">
      <div class="confirm-modal-title">User Signed in</div>
      <div class="confirm-modal-body">
        Users were successfully <b>"Signed in"</b> to "{{
          `${this.site_name} - ${this.area_name}`
        }}".
      </div>
    </template>

    <template v-else-if="action_ids.indexOf(4) >= 0">
      <div class="confirm-modal-title">User Signed out</div>
      <div class="confirm-modal-body">
        Users were successfully <b>"Signed out"</b> from "{{
          `${this.site_name} - ${this.area_name}`
        }}".
      </div>
    </template>
    <hr class="confirm-modal-divider" />
    <button @click="redirectToDashboard" class="confirm-modal-btn">
      Okay
    </button>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      modalTitle: "",
      modalBody: "",
      area_name: "",
      site_name: "",
      action_ids: [],
    };
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo"]),
  },
  methods: {
    redirectToDashboard() {
      window.location.href = "/";
      this.$bvModal.hide("redirectModal");
    },
  },
  beforeMount() {
    this.site_name = this.getModalInfo.site_name;
    this.area_name = this.getModalInfo.area_name;
    this.action_ids = this.getModalInfo.result?.map(result=> parseInt(result));
  },
};
</script>

<style lang="scss">
.massaction-confirm-modal {
  .confirm-modal-title {
    font-family: "Lato";
    font-size: 17px;
    font-weight: 700;
    line-height: 20px;
    letter-spacing: 0em;
    text-align: left;
  }
  .confirm-modal-body {
    color: #787878;
    font-family: "Lato";
    font-size: 16px;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 0em;
    text-align: center;
    margin: 40px 0;
  }
  .confirm-modal-btn {
    background-color: #103f5e;
    color: #ffffff;
    font-family: "Lato";
    font-size: 16px;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 0em;
    border: 0;
    border-radius: 24px;
    width: 112px;
    height: 33px;
    margin-top: 20px;
    margin-left:145px;
}
  .confirm-modal-divider {
    margin: 0;
  }
}
</style>
