<template>
  <div class="archived-actions">
    <DxDropDownButton
      :items="items"
      :drop-down-options="{ width: 141, maxHeight: 179 }"
      :scrollable="true"
      class="selectActionsTreeList"
      itemTemplate="actionsTemp"
      text="Select Actions"
    >
      <template #actionsTemp="{ data }">
        <div
          class="dropdown-wrapper"
          id="new-dropdown"
          :class="{
            'top-bold-border': data.topBoldBorder,
          }"
          @click="
            $bvModal.show(data.modalId + userData.id);
            setActionData(userData);
          "
        >
          <div class="dropdown-items">
            <p :class="{ 'text-danger': data.variant == 'danger' }">
              {{ data.text }}
            </p>
          </div>
        </div>
      </template>
    </DxDropDownButton>

    <!-- Modals -->
    <b-modal
      :id="'activateModal_' + userData.id"
      hide-footer
      hide-header
      size="lg"
    >
      <ActivateUser
        :userId="userData.id"
        :userName="userData.fullName"
        :modalId="'activateModal_' + userData.id"
        @modalConfirmationUpdate="emitHandler('modalConfirmationUpdate')"
      />
    </b-modal>
    <b-modal
      :id="'deleteActionModal' + userData.id"
      hide-footer
      hide-header
      size="lg"
    >
      <Deleteaction
        @changeUserStatusOrDeleted="emitHandler('modalConfirmationUpdate')"
      />
      <!-- <DeleteUser
        :userId="userData.id"
        :userName="userData.fullName"
        :modalId="'deleteModal_' + userData.id"
        @modalConfirmationUpdate="emitHandler('modalConfirmationUpdate')"
      /> -->
    </b-modal>
  </div>
</template>

<script>
import DxDropDownButton from "devextreme-vue/drop-down-button";
import ActivateUser from "@/components/users/modals/ActivateUser.vue";
// import DeleteUser from "@/components/users/modals/DeleteUser.vue";
import Deleteaction from "@/components/users/DeleteAction.vue";
import { mapActions } from "vuex";

export default {
  components: { DxDropDownButton, ActivateUser, Deleteaction },
  data() {
    return {
      items: [
        {
          text: "Activate",
          modalId: "activateModal_",
          userId: this.userData.id,
        },
        {
          text: "Delete",
          modalId: "deleteActionModal",
          variant: "danger",
          topBoldBorder: true,
          userId: this.userData.id,
        },
      ],
    };
  },
  props: {
    userData: {
      type: Object,
    },
  },
  methods: {
    ...mapActions("modal", ["setData"]),
    setActionData(data) {
      Object.assign(data, { modalId: "deleteActionModal" + data.id });
      this.setData(data);
    },
    emitHandler(event) {
      this.$emit(event);
    },
  },
};
</script>

<style lang="scss" scoped>
// .dx-widget.dx-dropdownbutton.dx-dropdownbutton-has-arrow .dx-buttongroup .dx-widget{
//   background: red;
// }
.top-bold-border {
  border-top: 5px solid #70707010;
}
.text-danger {
  color: #f46a6a;
}
</style>

<style lang="scss">
.archived-actions {
  .dx-overlay-content {
    left: -1px !important;
    top: 6px !important;
    width: 150px !important;
  }
  .selectActionsTreeList.dx-widget.dx-dropdownbutton
    .dx-buttongroup
    .dx-widget {
    color: #fff !important;
    background-color: #103f5e !important;
    border-color: #103f5e !important;
    width: 141.41px !important;
    height: 27px !important;
    border-radius: 4px;
    font-family: Lato;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    // display: flex;
    // align-items: center;
    // justify-content: center;
  }
  .dx-overlay-content.dx-popup-normal.dx-resizable.dx-popup-flex-height {
    max-width: 141px !important;
  }
}
</style>
