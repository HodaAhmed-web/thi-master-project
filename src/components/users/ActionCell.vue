<template>
  <div>
    <!-- multiple  -->
    <div class="d-flex justify-content-between">
    <b-dropdown
      v-if="type"
      text="Select Actions"
      class="d-flex align-items-center mx-3 top-page-btn m-md-2 custom-selectWidth"
      variant="primary"
      size="sm"
    >
      <template v-slot:button-content>
        <span class="custom-fontActions">Actions for selections</span>
        <svg
          style="margin-left: 8px"
          width="10"
          height="5"
          viewBox="0 0 10 5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M3.91961 4.64098C4.01093 4.74571 4.12395 4.82975 4.25102 4.88734C4.37809 4.94494 4.51622 4.97475 4.65598 4.97475C4.79573 4.97475 4.93384 4.94494 5.06091 4.88734C5.18798 4.82975 5.30103 4.74571 5.39235 4.64098L8.87415 0.810973C9.27819 0.363973 9.11961 0.000975021 8.51254 0.000975126L0.799387 0.000976461C0.193327 0.000976566 0.0337599 0.366974 0.4378 0.810974L3.91961 4.64098Z"
            fill="white"
          />
        </svg>
      </template>

      <b-dropdown-item-button @click="setUserData(userData)">
        Change User Type for Selections
      </b-dropdown-item-button>
      <b-dropdown-item-button @click="deactivateSelections">
        Deactivate Selections
      </b-dropdown-item-button>
      <b-dropdown-item-button @click="activateSelections">
        Activate Selections
      </b-dropdown-item-button>
      <b-dropdown-item-button
        v-if="false"
        v-b-modal="'passportAction'"
        @click="saveUserDataAndType(userData, 'invite')"
      >
        Invite Selections
      </b-dropdown-item-button>
      <b-dropdown-item-button
        v-if="false"
        v-b-modal="'passportAction'"
        @click="saveUserDataAndType(userData, 'revoke')"
      >
        Revoke Selections
      </b-dropdown-item-button>
    </b-dropdown>
    <div v-else>
    <DxDropDownButton
      
      :items="items"
      :drop-down-options="{ width: 140, maxHeight: 179 }"
      :scrollable="true"
      :text="'Select Actions'"
      class="selectActionsUsers"
      itemTemplate="actionsTemp"
      :disabled="isSelected"
    >
      <template #actionsTemp="{ data }">
        <div
        :class="{ 'users-actions-seperator' : data.id != 'invite' && data.id != 'revoke' && data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text,
        'high-users-actions-seperator' : (data.id == 'invite' || data.id == 'revoke' || data.id == 'rfidEnrollment') && data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text }"

          class="dropdown-wrapper"
          title=""
          v-b-modal="data.modalId ? data.modalId : null"
          @click="!data.id || data.id == 'rfidEnrollment' ? setUserData(userData) : saveUserDataAndType(userData, data.id)"
        >
          <div class="dropdown-items" :class="{ 'red-remove': data.text == 'Delete' || data.text == 'Archive' }" title="" >
            {{ data.text }}
          </div>

          <!-- <hr
            v-if="data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text"
            role="separator"
            aria-orientation="horizontal"
            class="dropdown-divider"
          /> -->
          
        </div>

      </template>
    </DxDropDownButton>

    <template v-if="status.toLowerCase() !='deactivated'">
      <button :disabled="isSelected"
        class="custom-signinout d-inline"
        v-b-modal="status == 'Active' && 'dashboardActionOne'"
        @click="sendDataToModal(userData)"
        >Sign in/out
      </button>
    </template>
    
    </div>
    </div>
  </div>
</template>

<script>
import DxDropDownButton from "devextreme-vue/drop-down-button";
import { mapActions, mapGetters } from "vuex";
export default {
  name: "ActionsUserTypeRenderer",
  props: ["userData", "status", "type", "isSelected"],
  components: {
    DxDropDownButton
  },
  data() {
    return {
      items: []
    }
  },
  beforeMount() {
    this.items = [];
    this.items.push(
      {
        text: "Edit User",
        modalId: "add-edit-user",
        visible : true,
      }, // setUserData(data)
      {
        text: "Permissions",
        modalId: "addUserPermissionsModal",
        visible : this.userData.id != this.loginUser && 
        this.userData.current_entity.system_user == 1 &&
        this.userData.isEntityOwner == 'false',
      }, // setUserData(data)
      {
        text: "Add Document",
        modalId: "addDocumentModal",
        visible:
          this.getDocuments?.length > 0 &&
          this.userData?.user_id != this.userData?.current_entity?.entity_id &&
          !this.userData?.current_entity.is_default_user,
      }, // setUserData(data)
      {
        text: "Invite to Dashboard",
        modalId: "passportAction",
        id: 'invite',
        visible:
          this.userData.user_id != this.userData.current_entity.entity_id &&
          this.userData.current_entity &&
          this.userData.current_entity.system_user == 0  &&
          this.userData.current_entity.is_active == 1 && !this.userData.current_entity.is_default_user &&
          this.userData.isEntityOwner == 'false' &&
          this.userData.id != this.loginUser
      }, // saveUserDataAndType(data, 'invite')
      {
        text: "Revoke from Dashboard",
        modalId: "passportAction",
        id: 'revoke',
        visible: this.userData.id != this.loginUser &&
          this.userData.user_id != this.userData.current_entity.entity_id &&
          this.userData.current_entity &&
          this.userData.current_entity.system_user == 1 &&
          this.userData.current_entity.is_active == 1 &&
          !this.userData.current_entity.is_default_user &&
          this.userData.isEntityOwner == 'false'
      }, // saveUserDataAndType(data, 'revoke')
      {
        text: "RFID Enrollment",
        id: "rfidEnrollment",
        modalId: "rfidEnrollmentModal",
        visible:
        this.userData.user_id != this.userData.current_entity.entity_id &&
          !this.userData.current_entity.is_default_user
          && JSON.parse(this.userData.has_rfid)
      },
      // {
      //   text: "Change User Type",
      //   modalId: "changeUserType",
      //   visible:
      //     this.userData.user_id != this.userData.current_entity.entity_id && !this.userData.current_entity.is_default_user,
      // }, // setUserData(data)
      {
        text: this.status == "Active" ? "Archive" : "Activate",
        modalId: "userStatusToggle",
        // id: 'archive',
        visible:
          this.userData.user_id != this.userData.current_entity.entity_id &&
          // this.checkIfAdmin &&
          !this.userData.current_entity.is_default_user &&
          this.userData.isEntityOwner == 'false' &&
          this.userData.id != this.loginUser,
      }, // setUserData(data)
      {
        text: "Delete",
        modalId: "deleteActionModal",
        visible: this.userData.user_id != this.userData.current_entity.entity_id &&
          // this.checkIfAdmin &&
          !this.userData.current_entity.is_default_user &&
          this.userData.isEntityOwner == 'false' &&
          this.userData.id != this.loginUser
      }, // deleteModal

    );
  },
  computed: {
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("users", ["getDocuments"]),
    getOwnerId() {
      return this.currentEntity && this.currentEntity.owner_id;
    },
    userStatus() {
      return this.status == "Deactivated" ? "Active" : "Deactivate";
    },
    checkIfAdmin() {
      const userDetails = localStorage.getItem("userDetails");
      const loggedUserId = userDetails && JSON.parse(userDetails).id;
      return (
        this.userData.id == loggedUserId
          ? loggedUserId
          : null || this.userData.id == this.getOwnerId
          ? this.getOwnerId
          : null
      )
        ? false
        : true;
    },
    loginUser() {
      const userDetails = localStorage.getItem("userDetails");
      const loggedUserId = userDetails && JSON.parse(userDetails).user_id;
      return loggedUserId;
    },
  },
  methods: {
    ...mapActions("users", ["deleteUser", "denyUser"]),
    ...mapActions("modal", ["setData"]),
    sendDataToModal(data) {
      console.log(data)
      this.status == "Active"
        ? this.setData(this.userData)
        : this.$toast.error("Check in can only be performed on activated users!", {
            position: "top-right",
          });
    },
    setUserData(data) {
      console.log("setData", data);
      this.setData(data);
    },
    saveUserDataAndType(data, type) {
      this.setData({
        data,
        type,
      });
    },
    // deleteModal() {
    //   this.$bvModal
    //     .msgBoxConfirm(
    //       `Are you sure you want to delete ${this.userData.first_name} ${this.userData.last_name} ?`,
    //       {
    //         title: "Confirmation",
    //         size: "md",
    //         buttonSize: "md",
    //         okVariant: "primary",
    //         cancelVariant: "outline-secondary",
    //         okTitle: "Confirm",
    //         headerClass: "p-2 border-bottom-0 h1",
    //         footerClass: "p-2 border-top-0",
    //         centered: true,
    //       }
    //     )
    //     .then((proceed) => {
    //       proceed && this.deleteUser(this.userData.id);
    //       this.$emit("changeUserStatusOrDeleted", this.userData.id);
    //     });
    // },
    denyModal() {
      this.$bvModal
        .msgBoxConfirm(
          `Are you sure you want to ${this.userStatus} ${this.userData.first_name} ${this.userData.last_name} ?`,
          {
            title: "Confirmation",
            size: "md",
            buttonSize: "md",
            okVariant: "primary",
            cancelVariant: "outline-secondary",
            okTitle: "Confirm",
            headerClass: "p-2 border-bottom-0 h1",
            footerClass: "p-2 border-top-0",
            centered: true,
          }
        )
        .then((proceed) => {
          proceed &&
            this.denyUser([
              {
                user_id: this.userData.id,
                active: this.status == "Deactivated" ? 1 : 0,
              },
            ]);
        });
    },
    deactivateSelections() {
      this.$bvModal
        .msgBoxConfirm(`Are you sure you want to Deactivate Selected Users ?`, {
          title: "Confirmation",
          size: "md",
          buttonSize: "md",
          okVariant: "primary",
          cancelVariant: "outline-secondary",
          okTitle: "Confirm",
          headerClass: "p-2 border-bottom-0 h1",
          footerClass: "p-2 border-top-0",
          centered: true,
        })
        .then((proceed) => {
          proceed &&
            this.denyUser(
              Array.isArray(this.userData) &&
                this.userData.map((user) => {
                  return {
                    user_id: user.Data.id,
                    active: 0,
                  };
                })
            );
        });
    },
    activateSelections() {
      this.$bvModal
        .msgBoxConfirm(`Are you sure you want to Deactivate Selected Users ?`, {
          title: "Confirmation",
          size: "md",
          buttonSize: "md",
          okVariant: "primary",
          cancelVariant: "outline-secondary",
          okTitle: "Confirm",
          headerClass: "p-2 border-bottom-0 h1",
          footerClass: "p-2 border-top-0",
          centered: true,
        })
        .then((proceed) => {
          proceed &&
            this.denyUser(
              Array.isArray(this.userData) &&
                this.userData.map((user) => {
                  return {
                    user_id: user.Data.id,
                    active: 1,
                  };
                })
            );
        });
    },
  },
};
</script>

<style lang="scss">
.dx-button-text{
  font-family: Lato;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    // color: #fff;
    margin-left: -9px;
  }
.dropdown-wrapper {
  padding: 0;

  .dropdown-items {
    font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px !important;
    // line-height: 19px;
      text-align: center;
      line-height: 19px !important;
      color: #787878 !important;
      // padding-right: 24px !important;
      margin:12px auto 12px auto !important;
      white-space: break-spaces;
  }

  .red-remove {
    color: #f46a6a !important;
    // padding-bottom: 10px !important;
  }
}

.selectActionsUsers.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
  color: #fff !important;
    background-color: #103F5E !important;
    border-color: #103F5E !important;
    width: 141px !important;
    height: 27px !important;
    border-radius: 4px;
    font-family: Lato;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    // margin-top: 5px;

    .dx-button-mode-outlined.dx-state-disabled .dx-button-text {
      color:#FFFFFF;
    }
}

.users-actions-seperator{
  border-bottom: 1px solid #e0e0e0 !important;
}
.high-users-actions-seperator{
  border-bottom: 5px solid #e0e0e0 !important;
}
.dx-scrollable-scroll.dx-state-invisible, .dx-scrollable-scroll-content {
    background: #666666!important;
      border-radius: 8.5px!important;
      // height: 30%!important;
}
.dx-scrollable-scrollbar.dx-widget.dx-scrollbar-vertical.dx-scrollbar-hoverable {
  background: #ededed!important;
      // height: 100%!important;
      border-radius: 8.5px!important;
     box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3)!important;
}
// .dx-overlay-content.dx-popup-normal.dx-resizable.dx-popup-flex-height {
//   align-items: center !important;
//   background: #ffffff !important;
//   box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
//   border-radius: 6px !important;
//   text-align: center !important;
//   min-width: 142px !important;
//   max-height: 179px !important;
//   margin-top: 6px !important;
//   overflow-y: scroll;
// }
</style>

<style lang="scss" scoped>
.custom-signinout{
  // margin-left: 25px;
  position:relative;
  top:0px;
  left:0px;
  margin-right:10px;
  width: 146px;
  height: 27px;
  color: #ffffff;
  background: #2680EB;
  border-radius: 72px;
  border: none !important;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  }
  .custom-signinout:disabled {
    opacity: 0.4;
    color: #FFFFFF;
}
</style>
