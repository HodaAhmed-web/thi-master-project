<template>
  <div>
    <b-modal
      :id="'multipleKioskSettings_' + data.id"
      hide-footer
      hide-header
      size="lg"
      scrollable
    >
      <UpdatekiosksMultiple
        :entity="data"
        :modalId="'multipleKioskSettings_' + data.id"
        @updateKioskSettings="updateKioskSettings"
      />
    </b-modal>

    <b-modal
      :id="'addAreaFromSite_' + data.id"
      hide-footer
      hide-header
      size="md"
      scrollable
    >
      <AddAreaFromSite
        :site="{ id: data.id, name: data.name }"
        @createArea="createArea"
      />
    </b-modal>

    <b-modal
      :id="'editAreaInSite_' + data.id"
      scrollable
      hide-footer
      hide-header
      size="lg"
    >
      <UpdateArea
        :site="data.parentSite"
        :modal_id="data.id"
        @updateArea="updateArea"
        @createArea="createArea"
      />
    </b-modal>

    <b-modal
      :id="'moveArea_' + data.id"
      scrollable
      hide-footer
      hide-header
      size="lg"
    >
      <MoveArea :modal_id="data.id" @moveArea="moveArea" />
    </b-modal>

    <b-modal
      :id="'addKiosk_' + data.id"
      scrollable
      hide-footer
      hide-header
      size="lg"
    >
      <AddKiosk :showSite="true" :parentArea="data" @addKiosk="addKiosk" />
    </b-modal>

    <!-- :disabled="getPackageType == 'Standalone' && !(type == 'kiosk' && userEmail == 'lt_techteam@visipoint.com')" -->
    <DxDropDownButton
      v-if="types.includes(type)"
      :items="items"
      :drop-down-options="{ width: 142.41, maxHeight: 179 }"
      :scrollable="true"
      :text="type.replace(/^./, type[0].toUpperCase()) + ' Actions'"
      :showArrowIcon="false"
      :disabled="
        getPackageType == 'Standalone' &&
          (type == 'kiosk' || type == 'site') &&
          userEmail != 'lt_techteam@visipoint.com'
      "
      class="selectActionsTreeList"
      itemTemplate="actionsTemp"
    >
      <template #actionsTemp="{ data }">
        <template v-if="type == 'kiosk'">
          <div
            class="dropdown-wrapper"
            id="new-dropdown"
            title=""
            v-b-modal="data.modalId ? data.modalId : null"
            @click="
              data.id == 'restart_kiosk' ||
              data.id == 'restart_app' ||
              data.id == 'open_door'
                ? setActions(data)
                : data.id == 'manual_pull_database'
                ? pullDatabase(kioskInfo)
                : data.text == 'Screenshot'
                ? remoteShowScreen(kioskInfo)
                : data.text == 'Get Logs'
                ? kioskLogging(kioskInfo)
                : data.action == 'delete'
                ? setDeleteModalData({
                    name:
                      data.name.charAt(0).toUpperCase() + data.name.slice(1),
                    id: data.id,
                    type: 'kiosk',
                  })
                : setActionData()
            "
          >
            <!-- <div v-if="data.id"
              class="dropdown-items"
              title="">
              {{data.text}}
            </div> -->
            <div
              class="dropdown-items"
              title=""
              :class="{ 'red-remove': data.action == 'delete' }"
            >
              {{ data.text }}
            </div>
            <!-- <hr v-if="data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text" role="separator" aria-orientation="horizontal" class="dropdown-divider" :class="{'bold-divider': data.isBold}"> -->
          </div>
        </template>

        <template v-else>
          <div
            :class="{ 'bold-divider': data.isBold }"
            class="dropdown-wrapper"
            id="new-dropdown"
            title=""
            v-b-modal="data.modalId ? data.modalId : null"
            @click="
              data.action == 'delete'
                ? setDeleteModalData({
                    name:
                      data.name.charAt(0).toUpperCase() + data.name.slice(1),
                    id: data.id,
                    type: data.type,
                  })
                : data.action == 'setData'
                ? setData({})
                : setActionData()
            "
          >
            <div
              class="dropdown-items"
              title=""
              :class="{ 'red-remove': data.action == 'delete' }"
            >
              {{ data.text }}
            </div>
            <!-- <hr v-if="data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text" role="separator" aria-orientation="horizontal" class="dropdown-divider" :class="{'bold-divider': data.isBold}"> -->
          </div>
        </template>
      </template>
    </DxDropDownButton>

    <!-- Kiosk actions modal -->
    <b-modal
      :id="'kioskActions' + kioskInfo.mac_address"
      size="md"
      hide-footer
      hide-header
    >
      <KioskActionsModal :actionType="kioskActionType" :kioskInfo="kioskInfo" />
    </b-modal>

    <b-modal
      :id="'kioskSetting_' + data.id"
      scrollable
      hide-footer
      hide-header
      size="lg"
    >
      <KioskSetting :modal_id="'kioskSetting_' + data.id" @kioskUpdated="kioskUpdated" />
    </b-modal>

    <b-modal :id="'installApp_' + data.id" hide-footer hide-header size="md">
      <UpdateApp />
    </b-modal>

    <b-modal
      :id="'refreshFaceLibrary_' + data.id"
      hide-footer
      hide-header
      size="md"
    >
      <RefreshFaceLibrary :data="data" />
    </b-modal>

    <b-modal
      :id="'moveKiosk_' + data.id"
      scrollable
      hide-footer
      hide-header
      size="lg"
    >
      <MoveKiosk :kiosk_id="data.id" 
        @moveMultipleKiosks="moveMultipleKiosks" 
        @moveSingleKiosk="moveSingleKiosk" />
    </b-modal>

    <b-modal :id="'changeJourney_' + data.id" hide-footer hide-header size="md">
      <ChangeJourney
        :modal_id="data.id"
        :journey="data.journey"
        :parentAreaJourneyId="data.parentAreaJourneyId"
        @changeKioskJourney="changeKioskJourney"
      />
    </b-modal>

    <b-modal
      :id="'kioskLogs_' + data.id"
      hide-footer
      hide-header
      size="lg"
      scrollable
    >
      <KioskDaemonLogs :kiosk_mac_address="data.mac_address" :id="data.id" />
    </b-modal>

    <b-modal
      :id="'kioskInfo_' + data.id"
      hide-footer
      scrollable
      hide-header
      size="md"
    >
      <KioskInfo :kiosk_id="data.id" />
    </b-modal>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import MoveArea from "@/components/sites/MoveAreaForTreeList";
import UpdatekiosksMultiple from "@/components/sites/UpdatekiosksMultiple";
import AddKiosk from "@/components/sites/AddKioskForTreeList";
import UpdateArea from "@/components/sites/EditAreaForTreeList";
import KioskInfo from "@/components/sites/KioskInfo";
import KioskDaemonLogs from "@/components/sites/KioskDaemonLogsForTreelist";
import ChangeJourney from "@/components/sites/ChangeJourneyForTreeList";
import MoveKiosk from "@/components/sites/MoveKiosk";
import RefreshFaceLibrary from "@/components/sites/RefreshFaceLibrary";
import AddAreaFromSite from "@/components/sites/AddAreaFromSiteForTreeList";
import KioskSetting from "@/components/sites/UpdateKiosk";
import UpdateApp from "@/components/sites/UpdateApp";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import KioskActionsModal from "./KioskActionsModal.vue";

export default {
  components: {
    UpdatekiosksMultiple,
    MoveArea,
    AddKiosk,
    UpdateArea,
    KioskInfo,
    KioskDaemonLogs,
    ChangeJourney,
    MoveKiosk,
    RefreshFaceLibrary,
    AddAreaFromSite,
    KioskSetting,
    UpdateApp,
    DxDropDownButton,
    KioskActionsModal,
  },
  // name: "ActionCell",
  props: ["data", "type", "multi"],
  data() {
    return {
      kioskInfo: {},
      kioskActionType: "",
      items: [],
      types: ["site", "area", "kiosk"],
    };
  },
  computed: {
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("authfack", ["userDetails"]),
    getPackageType() {
      const { currentEntity } = this;
      return currentEntity && currentEntity.package;
    },
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
  },
  methods: {
    ...mapActions("modal", ["setData"]),
    ...mapActions("daemon", [
      "updateApp",
      "remoteShowScreen",
      "kioskLogging",
      "forceResyncWithLogs",
      "pullDatabase",
    ]),
    kioskUpdated(){
      this.$emit('kioskUpdated',`kioskSetting_${this.data.id}`)
    },
    changeKioskJourney(kioskData,modalId){
      this.$emit('changeKioskJourney',kioskData,modalId)
    },
    moveMultipleKiosks(kioskData,modalId){
      this.$emit('moveMultipleKiosks',kioskData,modalId)
    },
    moveSingleKiosk(kioskData,modalId){
      this.$emit('moveSingleKiosk',kioskData,modalId)
    },
    addKiosk(kioskData, modalId) {
      this.$emit("addKiosk", kioskData, modalId);
    },
    moveArea(areaData, modalId) {
      this.$emit("moveArea", areaData, modalId);
    },
    updateKioskSettings(kioskData, modalId) {
      this.$emit("updateKioskSettings", kioskData, modalId);
    },
    updateArea(areaData) {
      this.$emit("updateArea", areaData);
    },
    createArea(areaData) {
      this.$emit("createArea", areaData);
    },
    setActions(data) {
      this.setKioskActionType(data.id);
      this.$bvModal.show("kioskActions" + this.kioskInfo.mac_address);
    },
    setKioskActionType(actionType) {
      this.kioskActionType = actionType;
    },
    setActionData() {
      // console.log(this.data);
      this.setData(this.data);
    },
    setDeleteModalData(data) {
      this.setData(data);

      switch (data.type) {
        case "site":
          this.$bvModal.show("deleteSite");
          break;
        case "area":
          this.$bvModal.show("deleteArea");
          break;
        case "kiosk":
          this.$bvModal.show("deleteKiosk");
          break;
      }
    },
    updateState() {
      this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
    },
    deleteModal() {
      this.$bvModal
        .msgBoxConfirm(
          this.type == "kiosk"
            ? `De-registering a kiosk will delete all stored data in Kiosk ${this.data.name} ?`
            : `Are you sure you want to delete this ${this.data.name}? Please ensure you have migrated all assosiated areas, users and kiosks first!?`,
          {
            id: "deleteModal_",
            title: "Confirmation",
            size: "md",
            buttonSize: "md",
            okVariant: "primary",
            cancelVariant: "outline-secondary",
            okTitle: "Confirm",
            headerClass: "border-bottom-0 h1",
            footerClass: "p-2 border-top-0",
            centered: true,
          }
        )
        .then((proceed) => {
          // let isDeleted = false;
          if (proceed) {
            const { id } = this.data;
            switch (this.type) {
              case "site":
                this.deleteSite(id).then(() => {
                  this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
                });
                // isDeleted = true;
                break;
              case "kiosk":
                this.deleteKiosk(this.data.id).then(() => {
                  this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
                });
                // isDeleted = true;
                break;
              case "area":
                this.deleteArea(this.data.id).then(() => {
                  this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
                });
                // isDeleted = true;
                break;
              default:
                null;
            }
          }
          // if(isDeleted){
          //   setTimeout(async () => {
          //   this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
          // }, 500);
          // }
        });
    },
  },
  beforeMount() {
    this.items = [];
    // console.log('data', this.data);
    if (this.data.dataType == "kiosk") {
      this.kioskInfo = {
        mac_address: this.data.mac_address,
        kiosk_name: this.data.name,
      };
    }

    if (this.type == "site") {
      this.items.push(
        { visible: true, type: "site", text: "Edit Site", modalId: "addSite_" },
        {
          visible: true,
          type: "site",
          text: "Delete Site",
          modalId: "deleteSite",
          action: "delete",
          name: this.data.name,
          isBold: true,
          id: this.data.id,
        },
        {
          visible: true,
          type: "site",
          text: "Add Area",
          modalId: "addAreaFromSite_" + this.data.id,
          isBold: true,
        },
        {
          visible: true,
          type: "site",
          text: "Kiosk Settings",
          modalId: "multipleKioskSettings_" + this.data.id,
          isBold: true,
        }
      );
    } else if (this.type == "area") {
      this.items.push(
        {
          visible: true,
          type: "area",
          text: "Edit Area",
          modalId: "editAreaInSite_" + this.data.id,
          disabled:
            this.getPackageType == "Standalone" &&
            this.userEmail != "lt_techteam@visipoint.com",
        },
        {
          visible: true,
          type: "area",
          text: "Move Area",
          modalId: "moveArea_" + this.data.id,
          disabled:
            this.getPackageType == "Standalone" &&
            this.userEmail != "lt_techteam@visipoint.com",
        },
        {
          visible: true,
          type: "area",
          text: "Delete Area",
          modalId: "deleteArea",
          action: "delete",
          name: this.data.name,
          isBold: true,
          id: this.data.id,
          disabled:
            this.getPackageType == "Standalone" &&
            this.userEmail != "lt_techteam@visipoint.com",
        },
        {
          visible: true,
          type: "area",
          text: "Add Kiosk",
          modalId: "addKiosk_" + this.data.id,
          action: "setData",
          isBold: true,
        },
        {
          visible: true,
          type: "site",
          text: "Kiosk Settings",
          modalId: "multipleKioskSettings_" + this.data.id,
          isBold: true,
          disabled:
            this.getPackageType == "Standalone" &&
            this.userEmail != "lt_techteam@visipoint.com",
        }
      );
    } else if (this.type == "kiosk") {
      //   <!-- start::Get Database -->
      //   <b-dropdown-item-button
      //     v-if="userEmail == 'lt_techteam@visipoint.com'"
      //     class="normal-item"
      //     @click.stop="pullDatabase(kioskInfo)"
      //   >
      //     Get Database
      //   <b-dropdown-divider></b-dropdown-divider>
      //   </b-dropdown-item-button>
      //   <!-- end::Get Database -->

      this.items.push(
        { visible: true, type: "kiosk", text: "Open Door", id: "open_door" },
        {
          visible: true,
          type: "kiosk",
          text: "Restart Kiosk",
          id: "restart_kiosk",
        },
        {
          visible: true,
          type: "kiosk",
          text: "Restart App",
          id: "restart_app",
        },
        { visible: true, type: "kiosk", text: "Screenshot" },
        {
          visible: true,
          type: "kiosk",
          text: "Kiosk Settings",
          modalId: "kioskSetting_" + this.data.id,
          disabled: this.getPackageType == "Standalone",
        },
        {
          visible: true,
          type: "kiosk",
          text: "Install App",
          modalId: "installApp_" + this.data.id,
        },
        {
          visible: true,
          type: "kiosk",
          text: "Get Kiosk Info",
          modalId: "kioskInfo_" + this.data.id,
        },
        {
          visible: true,
          type: "kiosk",
          text: "Preview Logs",
          modalId: "kioskLogs_" + this.data.id,
        },
        {
          type: "kiosk",
          text: "Get Logs",
          visible: this.userEmail == "lt_techteam@visipoint.com",
        },
        {
          type: "kiosk",
          text: "Get Database",
          id: "manual_pull_database",
          visible: this.userEmail == "lt_techteam@visipoint.com",
        },
        {
          type: "kiosk",
          visible: true,
          text: "Change Journey",
          modalId: "changeJourney_" + this.data.id,
        },
        {
          type: "kiosk",
          visible: true,
          text: "Move Kiosk",
          modalId: "moveKiosk_" + this.data.id,
          disabled:
            this.getPackageType == "Standalone" &&
            this.userEmail != "lt_techteam@visipoint.com",
        },
        {
          type: "kiosk",
          text: "Refresh Face Library",
          modalId: "refreshFaceLibrary_" + this.data.id,
          visible: this.userEmail == "lt_techteam@visipoint.com",
        },
        {
          type: "kiosk",
          visible: true,
          text: "De-register",
          action: "delete",
          name: this.data.name,
          id: this.data.id,
        }
      );
    }
  },
};
</script>
<style lang="scss">
.dx-state-disabled {
  opacity: 0.9 !important;
}
.dx-state-disabled.dx-item.dx-list-item {
  opacity: 0.4 !important;
}
.dx-button-mode-outlined.dx-state-disabled .dx-button-text {
  color: #ffffff;
}
.bold-divider {
  border-bottom: 4px solid #e9e9e9 !important;
}
.dropdown-wrapper {
  padding: 0;
  border-bottom: 1px solid #e9e9e9;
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
    margin: 12px auto !important;
  }

  .red-remove {
    color: #f46a6a !important;
    // padding-bottom: 10px !important;
  }
  // .dx-scrollable-scroll.dx-state-invisible, .dx-scrollable-scroll-content{
  //   width: 9px;
  // }
  // .dx-scrollable-scroll.dx-state-invisible, .dx-scrollable-scroll-content {
  //   background: #ededed;
  //   height: 129px;
  //   border-radius: 8.5px;
  //  box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  // }
  // .dx-scrollable-scroll.dx-state-invisible, .dx-scrollable-scroll-content::-webkit-scrollbar-thumb {
  //   background: #666666;
  //   border-radius: 8.5px;
  //   height: 82px;
  // }
}
.dx-scrollview-content
  > .dx-item:last-of-type
  > .dropdown-wrapper:last-of-type {
  border: none !important;
}
.dx-scrollable-scroll,
.dx-scrollable-scroll-content {
  background: #666666 !important;
  border-radius: 8.5px !important;
  // height: 30%!important;
}
.dx-scrollable-scrollbar.dx-widget.dx-scrollbar-vertical.dx-scrollbar-hoverable {
  background: #ededed !important;
  // height: 100%!important;
  border-radius: 8.5px !important;
  box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3) !important;
}
.selectActionsTreeList.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
  color: #fff !important;
  background-color: #103f5e !important;
  border-color: #103f5e !important;
  width: 141.41px !important;
  height: 37px !important;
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

/////////////All Delete///////////
// div[id*="deleteModal_"] {
//     // background: red!important;

//     div[class*="modal-content"] {
//     // background: yellow;
//     // width: 597px!important;
//     position: absolute;
//   // float: left;
//   // left: 50%;
//   // top: 50%;
//   // transform: translate(-50%, 5%);
//   div[class*="modal-body"] {
//      padding:0px!important;

// }
// }
// }

///// area from site actions////////////
div[id*="addAreaFromSite_"] {
  // background: red!important;

  div[class*="modal-content"] {
    // background: yellow;
    width: 579px !important;
    position: absolute;
    border-radius: 26px;
    // float: left;
    // left: 50%;
    // top: 50%;
    // transform: translate(-50%, 5%);
    div[class*="modal-body"] {
      padding: 0px !important;
      //  .multiselect{
      //   width: 415px;
      //  }
      .update-user-types-wrapperr {
        padding: 41px 46px 0px 46px;
        h3.noJourney-area {
          color: #787878;
          text-align: center;
          font-family: Lato;
          font-size: 16px;
          font-style: normal;
          font-weight: 700;
          line-height: 155%;
          margin-bottom: 16px;
          width: 469px;
        }
        p.notAble-area {
          color: #939393;
          text-align: center;
          font-family: Lato;
          font-size: 16px;
          font-style: normal;
          font-weight: 400;
          line-height: 28.5px; /* 178.125% */
          letter-spacing: 0.25px;
          width: 469px;
        }
        button.okay-area {
          border: none;
          border-radius: 16.5px;
          background: #103f5e;
          width: 112px;
          height: 33px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffff;
          margin-bottom: 20px;
        }
        .okay-area-container {
          width: 469px;
          margin: auto;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .actionsline-inside2 {
          background: #707070;
          height: 1px;
          opacity: 0.15;
          margin-top: 43px;
          margin-bottom: 20px;
          /* margin-right: 36px !important; */
        }
        h4.allareakiosk-header {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          color: #000000;
          margin: 0px auto 51px 0px;
        }
        .sities-con {
          padding: 0px 36px;
          input#site {
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */

              letter-spacing: 0.25px;

              color: rgba(0, 0, 0, 0.87);

              opacity: 0.8;
            }
          }
          //   .multiselect__tags{
          //       height:55px!important;
          //       background: #f2f2f2!important;
          //       border-radius: 4px!important;
          //           border: none!important;
          //           display: flex;
          //       align-items: center;
          //       .multiselect__single{
          //         background: #f2f2f2!important;
          //         font-family: 'Lato';
          //         font-style: normal;
          //         font-weight: 700!important;
          //         font-size: 16px!important;
          //         line-height: 17px!important;
          //         width: 300px!important;
          //         letter-spacing: 0.25px;
          //         /* Input text */
          //         color: rgba(0, 0, 0, 0.87)!important;
          //         opacity: 0.8;
          //       }
          //       .multiselect__placeholder {
          //         font-family: 'Lato';
          // font-style: normal;
          // font-weight: 700!important;
          // font-size: 16px!important;
          // line-height: 17px!important;
          // padding-left:10px;

          // letter-spacing: 0.25px;

          // color: #787878!important;
          //       }
          //     }
        }
        .multi-inputs {
          padding: 0px 36px;
          input#name {
            width: 415px;
            height: 55px;
            background: #f2f2f2;
            border-radius: 4px;
            border: none;
            outline: none;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            position: relative;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87);
            // opacity: 0.8;
            padding-left: 20px;
            transition: 0.6s !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 400;
              font-size: 16px;
              line-height: 17px;
              letter-spacing: 0.25px;

              color: rgba(96, 96, 96, 0.87);
              // opacity: 0!important;
              opacity: 0.8;
            }
            &:focus::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700 !important;
              font-size: 12px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px;
              z-index: 99999;
              color: #103f5e !important;
              transform: translate(0px, -19px);
              opacity: 0.8;
            }
          }
          textarea.form-control {
            width: 415px;
            background: #f2f2f2 !important;
            border-radius: 4px;
            border: none !important;
            height: 105px;
          }
          textarea::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            padding-left: 5px;
            // padding-top: 15px;
            letter-spacing: 0.25px;

            color: rgba(96, 96, 96, 0.87);

            opacity: 0.8;
          }

          // .multiselect__tags{
          //       height:55px!important;
          //       background: #f2f2f2!important;
          //       border-radius: 4px!important;
          //           border: none!important;
          //           display: flex;
          //       align-items: center;
          //       .multiselect__single{
          //         background: #f2f2f2!important;
          //         font-family: 'Lato';
          //         font-style: normal;
          //         font-weight: 700!important;
          //         font-size: 16px!important;
          //         line-height: 17px!important;
          //         width: 300px!important;
          //         letter-spacing: 0.25px;
          //         /* Input text */
          //         color: rgba(0, 0, 0, 0.87)!important;
          //         opacity: 0.8;
          //       }
          //       .multiselect__placeholder {
          //         font-family: 'Lato';
          // font-style: normal;
          // font-weight: 700!important;
          // font-size: 16px!important;
          // line-height: 17px!important;
          // padding-left:10px;

          // letter-spacing: 0.25px;

          // color: #787878!important;
          //       }
          //     }
          input#area,
          input#journey {
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */

              letter-spacing: 0.25px;

              color: rgba(0, 0, 0, 0.87);

              opacity: 0.8;
            }
          }
          label#loginMode__BV_label_,
          label#applyJourneyTo__BV_label_ {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            margin-bottom: 27px;
            letter-spacing: 0.25px;
            color: #787878;
          }
          .custom-activeRadio .custom-radio .custom-control-label span {
            padding-left: 20px !important;
            padding-right: 10px !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            letter-spacing: 0.25px;
            color: rgba(96, 96, 96, 0.87);
            opacity: 0.8;
          }
          .custom-activeRadio
            .custom-radio
            .custom-control-input:checked
            ~ .custom-control-label
            span {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            /* identical to box height, or 106% */

            letter-spacing: 0.25px;

            /* Main Button */

            color: #103f5e;

            opacity: 0.8;
          }

          label#autoSignOut__BV_label_ {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            margin-bottom: 14px;
            /* identical to box height, or 106% */

            letter-spacing: 0.25px;

            color: #787878;
          }
          .users-notification {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 188.5%;
            // padding-left:19px;
            color: #787878;
            .custom-checkbox .custom-control-label::before {
              border: 3px solid #000000 !important;
              border-radius: 3px !important;
              height: 17px !important;
              width: 17px !important;
              background-size: cover !important;
              margin-top: 7px;
              margin-right: 20px !important;
            }
            .custom-control-input:checked ~ .custom-control-label::before {
              background: #000000;
              border-color: #000000;
            }
            .custom-checkbox
              .custom-control-input:checked
              ~ .custom-control-label::after {
              top: 9px;
            }
          }
        }
        .actionsline-inside {
          background: #707070;
          height: 1px;
          opacity: 0.15;
          margin-top: 43px;
          margin-bottom: 20px;
          margin-right: 36px !important;
        }
        .actions-btns {
          margin-right: 36px;
          // background: red;
          margin-bottom: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          .submit-btn {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
            color: #ffffff !important;
            margin-right: 15px !important;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .cancel-reject {
            margin-left: 15px;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
          }
        }
      }
    }
  }
}

///area actions----edit area////
div[id*="editAreaInSite"] {
  div[class*="modal-content"] {
    width: 579px;
    border-radius: 26px;
    div[class*="modal-body"] {
      padding: 0px !important;
      .update-user-type-wrapper {
        padding: 41px 0px 0px 46px;
        h4.allareakiosk-header {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          color: #000000;
          margin: 0px auto 51px 0px;
        }
        .sities-con {
          padding: 0px 36px;
          input#site {
            width: 415px;
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */

              letter-spacing: 0.25px;

              color: rgba(0, 0, 0, 0.87);

              opacity: 0.8;
            }
          }
        }
        .multi-inputs {
          padding: 0px 36px;
          input#name {
            width: 415px;
            height: 55px;
            background: #f2f2f2;
            border-radius: 4px;
            border: none;
            outline: none;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            position: relative;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87);
            // opacity: 0.8;
            padding-left: 20px;
            transition: 0.6s !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 400;
              font-size: 16px;
              line-height: 17px;
              letter-spacing: 0.25px;

              color: rgba(96, 96, 96, 0.87);
              // opacity: 0!important;
              opacity: 0.8;
            }
            &:focus::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700 !important;
              font-size: 12px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px;
              z-index: 99999;
              color: #103f5e !important;
              transform: translate(0px, -19px);
              opacity: 0.8;
            }
          }
          textarea.form-control {
            width: 415px;
            background: #f2f2f2 !important;
            border-radius: 4px;
            border: none !important;
            height: 105px;
          }
          textarea::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            padding-left: 5px;
            letter-spacing: 0.25px;

            color: rgba(96, 96, 96, 0.87);

            opacity: 0.8;
          }
          input#area,
          input#journey {
            background: #f2f2f2 !important;
            &::placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 700;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */

              letter-spacing: 0.25px;

              color: rgba(0, 0, 0, 0.87);

              opacity: 0.8;
            }
          }
          label#loginMode__BV_label_,
          label#applyJourneyTo__BV_label_ {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            margin-bottom: 27px;
            letter-spacing: 0.25px;
            color: #787878;
          }
          .custom-activeRadio .custom-radio .custom-control-label span {
            padding-left: 20px !important;
            padding-right: 10px !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            letter-spacing: 0.25px;
            color: rgba(96, 96, 96, 0.87);
            opacity: 0.8;
          }
          .custom-activeRadio
            .custom-radio
            .custom-control-input:checked
            ~ .custom-control-label
            span {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            /* identical to box height, or 106% */

            letter-spacing: 0.25px;

            /* Main Button */

            color: #103f5e;

            opacity: 0.8;
          }

          label#autoSignOut__BV_label_ {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            margin-bottom: 14px;
            /* identical to box height, or 106% */

            letter-spacing: 0.25px;

            color: #787878;
          }
          .users-notification {
            margin-left: 27px;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 188.5%;
            // padding-left:19px;
            color: #787878;
            .custom-checkbox .custom-control-label::before {
              border: 3px solid #000000 !important;
              border-radius: 3px !important;
              height: 17px !important;
              width: 17px !important;
              background-size: cover !important;
              margin-top: 7px;
              margin-right: 20px !important;
            }
            .custom-control-input:checked ~ .custom-control-label::before {
              background: #000000;
              border-color: #000000;
            }
            .custom-checkbox
              .custom-control-input:checked
              ~ .custom-control-label::after {
              top: 9px;
            }
          }
        }
        .actionsline-inside {
          background: #707070;
          height: 1px;
          opacity: 0.15;
          margin-top: 43px;
          margin-bottom: 20px;
          margin-right: 36px !important;
        }
        .actions-btns {
          margin-right: 36px;
          // background: red;
          margin-bottom: 21px;
          display: flex;
          align-items: center;
          justify-content: center;
          .submit-btn {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
            color: #ffffff !important;
            margin-right: 15px !important;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .cancel-reject {
            margin-left: 15px;
            width: 111px !important;
            height: 33px !important;
            border-radius: 16px !important;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 19px !important;
            text-align: center;
          }
        }
      }
    }
  }
}
//////////////////////////////////////////////////////////////
div#sitesAndAreasTreelist {
  .custom-kioskDropDown {
    ul.dropdown-menu.show {
      li.red-remove {
        color: #f46a6a !important;
        // padding-bottom: 10px !important;
        .dropdown-item {
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 29px;
          text-align: center;

          color: #f46a6a;
        }
      }
      align-items: center !important;
      background: #ffffff !important;
      box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
      border-radius: 6px !important;
      text-align: center !important;
      min-width: 140px !important;
      min-height: 172px !important;
      margin-top: 6px !important;
      // overflow-y: scroll;
    }
    a.dropdown-item {
      margin: auto !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
      text-align: center !important;
      color: #787878 !important;
      padding-right: 24px !important;
    }
    button.dropdown-item {
      padding: 0px !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
    }
    li.diffrent-btn {
      // padding-bottom: 10px;
      .dropdown-item {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 19px;
        text-align: center;
        margin-bottom: 5px;
        color: #787878 !important;
      }
    }
  }
  .areas-drop {
    ul.dropdown-menu.show {
      li.normal-item {
        button.dropdown-item {
          margin: auto !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400 !important;
          font-size: 16px !important;
          line-height: 19px !important;
          text-align: center !important;
          color: #787878 !important;
          padding: 8px 0px !important;
        }
      }
      li.red-remove a {
        color: #f46a6a !important;
        // padding-bottom: 10px !important;
      }
      align-items: center !important;
      background: #ffffff !important;
      box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
      border-radius: 6px !important;
      text-align: center !important;
      min-width: 142px !important;
      max-height: 179px !important;
      margin-top: 6px !important;
      overflow-y: scroll;
    }
    a.dropdown-item {
      margin: auto !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
      text-align: center !important;
      color: #787878 !important;
      padding-right: 24px !important;
    }
    .dropdown-menu.show::-webkit-scrollbar {
      width: 9px;
    }
    .dropdown-menu.show::-webkit-scrollbar-track {
      background: #ededed;
      height: 129px;
      border-radius: 8.5px;
      -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    }
    .dropdown-menu.show::-webkit-scrollbar-thumb {
      background: #666666;
      border-radius: 8.5px;
      height: 82px;
    }
  }
  .kiosks-drop {
    ul.dropdown-menu.show {
      li.normal-item {
        button.dropdown-item {
          margin: auto !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400 !important;
          font-size: 16px !important;
          line-height: 19px !important;
          text-align: center !important;
          color: #787878 !important;
          padding: 8px 0px !important;
        }
      }
      li.red-remove a {
        color: #f46a6a !important;
        // padding-bottom: 10px !important;
      }
      align-items: center !important;
      background: #ffffff !important;
      box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
      border-radius: 6px !important;
      text-align: center !important;
      min-width: 142px !important;
      max-height: 179px !important;
      margin-top: 6px !important;
      overflow-y: scroll;
    }
    a.dropdown-item {
      margin: auto !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
      text-align: center !important;
      color: #787878 !important;
      padding-right: 24px !important;
    }
    .dropdown-menu.show::-webkit-scrollbar {
      width: 9px;
    }
    .dropdown-menu.show::-webkit-scrollbar-track {
      background: #ededed;
      height: 129px;
      border-radius: 8.5px;
      -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
    }
    .dropdown-menu.show::-webkit-scrollbar-thumb {
      background: #666666;
      border-radius: 8.5px;
      height: 82px;
    }
  }
  .custom-dropdownseprator {
    height: 5px !important;
    opacity: 0.1 !important;
    background: #707070 !important;
    margin-bottom: 10px;
  }
}

.dropdown-toggle {
  &:disabled {
    cursor: not-allowed;
  }
}
</style>
