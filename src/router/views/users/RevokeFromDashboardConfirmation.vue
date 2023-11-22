<template>
  <div class="revoke-confirm-modal">
    <div class="confirm-modal-title">User Revoked from Dashboard</div>
    <div class="confirm-modal-body">
      Users were successfully <b>“Revoked”</b> from accessing this dashboard.
    </div>

    <hr class="confirm-modal-divider" />

    <div style="width: fit-content " class="mx-auto">
      <button @click="onConfirmHandler" class="confirm-modal-btn">
        Okay
      </button>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    onConfirmHandler() {
      window.location.href = "/users";
    },
  },
};
</script>

<style lang="scss">
div#revoke-confirm-modal___BV_modal_content_ {
  background: #ffffff;
  border-radius: 26px;
  width: 579px;
  margin-top: 200px;
  .revoke-confirm-modal {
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
      // margin-top: 20px;
      // margin-left: 145px;
    }
    .confirm-modal-divider {
      // margin: 0;
      margin-bottom: 20px;
    }
    .cancel-modal-btn {
      background-color: #ffffff;
      color: #f46a6a;
      border: 1px solid #f46a6a !important;
      width: 112px;
      height: 33px;
      font-size: 16px;
      font-weight: 400;
      line-height: 19px;
      letter-spacing: 0em;
      border: 0;
      border-radius: 24px;
    }
  }
}
</style>
