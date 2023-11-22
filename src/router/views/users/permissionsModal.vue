<template>
  <div class="permissions-modal">
    <div class="confirm-modal-title">
      Permissions {{ isSuccess ? " Changed" : "" }}
    </div>
    <div class="confirm-modal-body">
      <template v-if="!isSuccess">
        Are you sure you want to <b>“Change”</b> the permissions for the
        selected users?
      </template>

      <template v-else>
        Permissions were successfully <b>“Changed”</b> for the selected users.
      </template>
    </div>

    <template v-if="!isSuccess">
      <div class="d-flex justify-content-center" style="margin-bottom: 14px">
        <vp-treeselect
          v-model="selectedRole"
          :label="'User Role'"
          :showPlaceholderIcon="true"
          :options="user_roles_list"
          :isMultiple="false"
          :flat="false"
          :width="'416'"
        />
      </div>
      <h6 v-if="selectedRole" class="datepicker-hintone">
        <b>Note:</b> Users will be able to access all the data related to the
        sites and user types specified below.
      </h6>

      <div class="d-flex justify-content-center" style="margin-bottom: 14px">
        <vp-treeselect
          v-model="siteIds"
          :label="'Site'"
          :showPlaceholderIcon="true"
          :options="sitesOptions"
          :isLoading="sitesLoading"
          :width="'416'"
        />
      </div>

      <div class="d-flex justify-content-center">
        <vp-treeselect
          v-model="userTypeIds"
          :label="'User Type'"
          :showPlaceholderIcon="true"
          :options="userTypesOptions"
          :isLoading="userTypesLoading"
          :width="'416'"
        />
      </div>
    </template>

    <hr class="confirm-modal-divider" />
    <div :class="isSuccess ? 'okay-btn' : 'change-btn'">
      <button
        @click="!isSuccess ? onSubmit() : closeModal()"
        class="confirm-modal-btn"
        :disabled="
          (!isSuccess &&
            (!selectedRole ||
              userTypeIds.length == 0 ||
              siteIds.length == 0)) ||
          isLoading
        "
      >
        <i
          v-if="isLoading"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        {{ isSuccess ? "Okay" : "Change" }}
      </button>
      <button
        v-if="!isSuccess"
        @click="$bvModal.hide('permissions')"
        class="cancel-modal-btn"
      >
        Cancel
      </button>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  props: {
    selectedUsers: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      user_roles_list: [],
      selectedRole: null,
      userTypeIds: [],
      siteIds: [],
      sitesLoading: true,
      userTypesLoading: true,
      isSuccess: false,
      isLoading: false,
      sitesOptions: [],
      userTypesOptions: [],
    };
  },
  computed: {
    // ...mapGetters("userType", ["getAllUsersTypes"]),
    // ...mapGetters("sites", ["getSites"]),
    ...mapGetters("authfack", ["userDetails"]),
  },
  methods: {
    ...mapActions("users", [
      "updateUserResource",
      "fetchUserRoles",
      "fetchSitesAndUserTypesWithPermissions",
    ]),
    // ...mapActions("sites", ["fetchSites"]),
    // ...mapActions("userType", ["fetchAllUserType", "fetchAllParentsUserType"]),
    async onSubmit() {
      console.log("isSuccess", this.selectedUsers);
      this.isLoading = true;
      const data = this.selectedUsers.map((user) => {
        return {
          entityUserId: user.Data.current_entity.id,
          userId: user.Data.current_entity.user_id,
          roleId: this.selectedRole,
          siteIds: this.siteIds,
          userTypeIds: this.userTypeIds,
          type: "mass",
        };
      });
      this.updateUserResource(data).then(() => {
        this.isSuccess = true;
        this.isLoading = false;
      });
      //   this.$bvModal.show("revoke-confirm-modal");
    },
    closeModal() {
      this.$emit("resourceUpdated", "resourceUpdated");
    },
  },
  async beforeMount() {
    // this.fetchAllParentsUserType().then((data) => {
    //   this.userTypesOptions = data.data;
    //   this.userTypesLoading = false;
    // });
    // this.fetchSites().then(() => {
    //   this.sitesLoading = false;
    // });

    await this.fetchUserRoles().then((data) => {
      this.user_roles_list = [];
      for (let i = 0; i < data.data.length; i++) {
        this.user_roles_list.push({
          id: data.data[i].id,
          label: data.data[i].name,
        });
      }
    });

    await this.fetchSitesAndUserTypesWithPermissions({
      entityUserId: this.userDetails.id,
    }).then((data) => {
      // console.log('data', data);
      this.sitesOptions = data.sites;
      this.userTypesOptions = data.userTypes;
      this.sitesLoading = false;
      this.userTypesLoading = false;
    });
  },
};
</script>

<style lang="scss">
div#permissions___BV_modal_content_ {
  width: 579px !important;
  border-radius: 26px !important;
  margin-top: 80px !important;
  margin-bottom: 50px !important;
  .permissions-modal {
    button.confirm-modal-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    button.confirm-modal-btn {
      margin-right: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .okay-btn {
      display: flex;
      align-items: center;
      justify-content: center;
    }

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
      // width: 414px;
      margin: 40px auto 14px auto;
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
      width: 488px;
      margin-top: 40px;
      margin-bottom: 20px;
    }
    .change-btn {
      display: flex;
      align-items: baseline;
      justify-content: center;
    }
    .cancel-modal-btn {
      background-color: #ffffff;
      color: #f46a6a;
      border: 1px solid #f46a6a !important;
      width: 112px;
      height: 33px;
      font-size: 16px;
      margin-left: 15px;
      font-weight: 400;
      line-height: 19px;
      letter-spacing: 0em;
      border: 0;
      border-radius: 24px;
    }
    .w-60 {
      width: 60%;
    }

    h6.datepicker-hintone {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      margin-bottom: 14px !important;
      color: #939393;
      // margin-top: 18px;
      line-height: 24px;
      // opacity: 0.8;
      width: 365px;
      margin-top: -7px;
      margin-left: 46px;
    }
  }
}
</style>
