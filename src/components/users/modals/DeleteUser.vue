<template>
  <div>
    <div>Delete User</div>
    <div>Are you sure you want to <b>“Delete”</b> {{userName}} ?</div>

    <hr />

    <div>
      <button @click="$bvModal.hide(modalId)">
        Cancel
      </button>
      <button @click="onConfirmHandler">
        Delete
      </button>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: {
    userId: {
      type: String,
      default: null,
    },
    userName: {
      type: String,
      default: "User",
    },
    modalId: {
      type: String,
    },
  },
  methods: {
    ...mapActions("users", ["deleteUser"]),
    async onConfirmHandler() {
      await this.deleteUser(this.userId);
      this.$emit("modalConfirmationUpdate");
      this.$bvModal.hide(this.modalId);
    },
  },
};
</script>
