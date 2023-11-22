<template>
  <!-- multiple selection dropdown  -->
  <b-dropdown v-if="type" text="Select Actions" class="d-flex align-items-center mx-3 top-page-btn m-md-2 custom-selectWidth"
                    variant="primary" size="sm" >

    <template v-slot:button-content>
      <!-- Actions for selections
      <i class="mdi mdi-chevron-down"></i> -->
      <span class="custom-fontActions">Actions for selections</span>
      <svg style="margin-left: 8px" width="10" height="5" viewBox="0 0 10 5" fill="none"  xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" fill="white"
        d="M3.91961 4.64098C4.01093 4.74571 4.12395 4.82975 4.25102 4.88734C4.37809 4.94494 4.51622 4.97475 4.65598 4.97475C4.79573 4.97475 4.93384 4.94494 5.06091 4.88734C5.18798 4.82975 5.30103 4.74571 5.39235 4.64098L8.87415 0.810973C9.27819 0.363973 9.11961 0.000975021 8.51254 0.000975126L0.799387 0.000976461C0.193327 0.000976566 0.0337599 0.366974 0.4378 0.810974L3.91961 4.64098Z"/>
      </svg>
    </template>

    <b-dropdown-item v-b-modal="'moveUserTypes'" @click="setActionData(data)">Move</b-dropdown-item>
    <b-dropdown-item @click="deleteModal">Delete</b-dropdown-item>

  </b-dropdown>

  <!-- single selection dropdown  -->
  <div v-else>
  <DxDropDownButton 
    :items="items"
    :drop-down-options="{ width: 140, maxHeight: 179 }"
    :scrollable="true"
    :text="'Select Actions'"
    class="selectActionsUserTypes"
    itemTemplate="actionsTemp"
  >

    <!-- <template v-slot:button-content>
      <span class="custom-fontActions">Available Actions</span>
      <svg style="margin-left: 8px" width="10" height="5" viewBox="0 0 10 5" fill="none"  xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" fill="white"
         d="M3.91961 4.64098C4.01093 4.74571 4.12395 4.82975 4.25102 4.88734C4.37809 4.94494 4.51622 4.97475 4.65598 4.97475C4.79573 4.97475 4.93384 4.94494 5.06091 4.88734C5.18798 4.82975 5.30103 4.74571 5.39235 4.64098L8.87415 0.810973C9.27819 0.363973 9.11961 0.000975021 8.51254 0.000975126L0.799387 0.000976461C0.193327 0.000976566 0.0337599 0.366974 0.4378 0.810974L3.91961 4.64098Z"/>
      </svg>
    </template>
    
    <b-dropdown-item-button v-b-modal="'updateUserTypes'" @click="setActionData(data)">Edit</b-dropdown-item-button>
    <b-dropdown-item-button v-if="data.isChild && hasAtLeastOneParent" v-b-modal="'moveUserTypes'" @click="setActionData(data)">Move</b-dropdown-item-button>
    <b-dropdown-item-button v-if="data.can_delete" @click="deleteModal">Delete</b-dropdown-item-button> -->

    <template #actionsTemp="{ data }">
        <div
        :class="{ 'users-actions-seperator' : data.id == 'editUserType' || data.id == 'moveUserType',
        'high-users-actions-seperator' : data.id == 'deleteUserType'}"

          class="dropdown-wrapper"
          title=""
          v-b-modal="data.modalId ? data.modalId : null"
          @click="data.id != 'deleteUserType' ? setActionData(UserTypeData) : deleteModal()"
        >
          <div class="dropdown-items" :class="{ 'red-remove': data.id == 'deleteUserType'}" title="" >
            {{ data.text }}
          </div>
          
        </div>

      </template>
    
  </DxDropDownButton>

  </div>
</template>

<script>
  import DxDropDownButton from "devextreme-vue/drop-down-button";
  import { mapActions } from "vuex";
  export default {
    name: "ActionsUserType",
    props: ["UserTypeData", "type", "hasAtLeastOneParent", "parentIds"],
    components: {
      DxDropDownButton
    },
    data() {
      return {
        items: []
      }
    },
    methods: {
      ...mapActions("userType", ["deleteUserType"]),
      ...mapActions("modal", ["setData"]),
      setActionData(data) {
        this.setData(data);
      },
      // update
      deleteModal() {
        this.$bvModal
          .msgBoxConfirm(
            `Are you sure you want to delete ${
              this.UserTypeData.length > 1 ? "all selection" : this.UserTypeData.name
            }?`,
            {
              size: "md",
              buttonSize: "md",
              okVariant: "primary",
              okTitle: "Confirm",
              cancelVariant: "outline-secondary",
              centered: true,
            }
          )
          .then((proceed) => {
            
            proceed &&
              this.deleteUserType(
                  { userTypeId: this.UserTypeData.length > 1 ?  [...new Set(this.UserTypeData.map((row) => row.id))] : this.UserTypeData.id }
              ).then(()=>{
                this.$emit('updateUserTypeOrDeleted');
              })
          });
      },
    },
    created(){
      if(this.parentIds && this.parentIds.length == 1 && this.parentIds[0] == this.UserTypeData.parentId ) this.hasAtLeastOneParent = false;
    },
    beforeMount(){
      this.items.push(
      {
        id:'editUserType',
        text: "Edit",
        modalId: "updateUserTypes",
        visible : true,
      }, 
      {
        id: 'moveUserType',
        text: "Move",
        modalId: "moveUserTypes",
        visible : this.UserTypeData.isChild && this.hasAtLeastOneParent,
      }, 
      {
        id : 'deleteUserType',
        text: "Delete",
        visible : this.UserTypeData.can_delete,
      }, 
    );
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

.selectActionsUserTypes.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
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
  border-top: 5px solid #e0e0e0 !important;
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

