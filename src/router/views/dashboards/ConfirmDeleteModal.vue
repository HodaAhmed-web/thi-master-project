<template>
  <div>
    <div>
      <h4>Delete Token</h4>
    </div>

    <div class="vp-my-30">
      <p class="modal-paragraph">
        Are you sure you want to <b>“Delete”</b> Integration API key ?
      </p>
    </div>

    <hr />

    <div
      class="d-flex justify-content-around items-align-center vp-width-percent-70"
      style="margin:auto"
    >
      <b-button
        variant="primary"
        type="button"
        class="text-center modal-buttonSize"
        @click="$bvModal.hide('confirm-delete')"
      >
        <span>Cancel</span>
      </b-button>

      <b-button
        variant="outline-danger"
        type="button"
        class="text-center modal-buttonSize"
        @click="onConfirmHandler"
      >
        <span>Delete</span>
      </b-button>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    onConfirmHandler() {
      this.$emit("confirm-delete");
      this.$bvModal.hide("confirm-delete");
    },
  },
};
</script>
<style lang="scss" scoped>
.modal-buttonSize {
  width: 111.69px !important;
  height: 33.26px;
  margin-top: 20px !important;
  border-radius: 20px;
}
.modal-paragraph {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 20px !important;
  line-height: 26px;
  text-align: center;
  letter-spacing: 0.25px;
  color: #939393;
//   margin: 0px auto 38px auto;
//   width: 458px;
}
</style>
