<template>
  <div class="delete-user-type-wrapper">
    <h4 class="allareakiosk-header">Delete Site</h4>

    <p class="custom-Question">
      Are you sure you want to <strong class="bold-txt">"Delete"</strong> the
      site "{{ siteName }}"?
    </p>
    <p class="confirmation-msg">
      Please ensure you have migrated all assosiated areas, users and kiosks
      first.
    </p>

    <div class="actionsline-inside"></div>
    <div class="actions-btns">
      <button
        class="submit-btn btn btn-primary add-submit"
        type="button"
        :disabled="submitted"
        @click="$bvModal.hide('deleteSite')"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="btn btn-outline-danger cancel-reject"
        :class="{ 'cursor-stop': submitted }"
        size="md"
        :disabled="submitted"
        @click="deleteSiteFromList(siteId)"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      submitted: false,
    };
  },
  props: {
    siteName: {
      type: String,
      default: "",
    },
    siteId: {
      type: String,
      default: null,
    },
  },
  methods: {
    deleteSiteFromList() {
      this.submitted = true;
      this.$emit("deleteSiteFromList", this.siteId);
    },
  },
};
</script>

<style>
.cursor-stop {
  cursor: not-allowed;
}
</style>
