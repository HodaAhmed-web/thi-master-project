<template>
  <Layout>
    <AlertFoundActiveSession v-if="currentEntity.package == 'Cloud'"/>
    <div class="d-flex  ">
      <p class="sites-header">
        Sites & Devices
      </p>
      <PageHeader
        className="d-flex align-items-center justify-content-between"
      >
      </PageHeader>
      <AddSiteAreaKioskDropdown :disableIfStandAlone="getPackageType =='Standalone'" @siteCreated="fetchDataSource" @siteUpdated="fetchDataSource"/>
    </div>
    <b-alert
      v-if="getPackageType == 'Standalone'"
      show
      dismissible
      variant="warning"
    >
      <i class="mdi mdi-alert-outline mr-2"></i>You have limited access to
      dashboard features, to gain full access please contact our customer
      service team at
      <a href="mailto:cs@lamasatech.com" class="font-weight-bold"
        >cs@lamasatech.com</a
      >
      to upgrade to one of our cloud packages.
    </b-alert>
    <section class="sites-white-bg-sec">
    <DxTreeList
      id="sitesAndAreasTreelist"
      :ref="sitesAndAreasRefName"
      :data-source="dataSource"
      :show-borders="false"
      :show-column-lines="true"
      :show-row-lines="true"
      :column-auto-width="true"
      :word-wrap-enabled="true"
      :allowColumnResizing="true"
      :rowAlternationEnabled="false"
      :repaint-changes-only="true"
      :two-way-binding-enabled="true"
      :expanded-row-keys="expandedRowKeys"
      :selected-row-keys="selectedRowKeys"
      :allow-column-reordering="true"
      key-expr="id"
      parent-id-expr="mod_Parent_ID"
      @content-ready="contentReady($event)"
      @editor-preparing="onEditorPreparing($event)"
    >
    <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>

      <DxHeaderFilter :visible="true" />
      <!-- <DxSelection mode="multiple" /> -->
      <DxColumnChooser :enabled="true" mode="select" />
      <DxFilterRow :visible="true" />
      <DxLoadPanel :enabled="true"> </DxLoadPanel>

      <!-- start::Toolbar -->
      <DxToolbar>
        <DxItem location="before" template="columnButtonTemplate" />
        <DxItem template="exportButtonTemplate" location="before" />
        <DxItem template="clearAllTemplate" location="before" />
      </DxToolbar>
      <!-- end::Toolbar -->

      <!-- start::Pager -->
      <!-- <DxPaging :enabled="true" :page-size="10" /> -->
      <DxPager
        :visible="false"
        displayMode="full"
        :show-page-size-selector="false"
        :allowed-page-sizes="['all']"
        :show-info="true"
        :show-navigation-buttons="true"
      />
      <!-- end::Pager -->

      <!-- start::scrolling -->
      <DxScrolling  mode="standard" :use-native="true"/>
      <!-- end::scrolling -->

      <!-- start::Column Button Template -->
      <template #columnButtonTemplate>
        <button
          class="custom-columns mx-1"
          @click="treelist.showColumnChooser()"
        >
          <span class="custom-text">Columns </span>

          <span class="custom-icon">
            <b-icon icon="caret-down-fill"></b-icon>
          </span>
        </button>
      </template>
      <!-- end::Column Button Template -->

      <!-- start::Export Button -->
      <template #exportButtonTemplate class="export-dropdown">
        <DxDropDownButton
          :items="buttonData"
          @item-click="serverSideExport"
          text="Export"
        />
      </template>
      <!-- end::Export Button -->

      <!-- start::Clear All Button Template -->
      <template #clearAllTemplate>
        <div v-if="showClearAll" class="clear-cols">
          <div class="custom-line"></div>
          <Button
            text="Clear All"
            @click="clearFilter"
            styling-mode="outlined"
            type="danger"
            class="clear-CustomColums"
          />
        </div>
      </template>
      <!-- end::Clear All Button Template -->

      <!-- start:: name -->
      <DxColumn
        data-field="name"
        caption="Name"
        :allow-header-filtering="true"
        :min-width="200"
        :allow-filtering="true"
        :allow-reordering="false"
        :filter-operations="allowedOperations"
      />
      <!-- end:: name -->

      <!-- start:: description -->
      <DxColumn
        :width="250"
        data-field="description"
        caption="Description"
        :allow-filtering="true"
        :filter-operations="allowedOperations"
        :calculate-cell-value="displayDescription"
        cell-template="description-cell"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <template #description-cell="{ data }">
        <div>
          <div
            v-if="data.value"
            style="
              white-space: normal;
              overflow-wrap: break-word;
              height: 90;
              width: 90;
            "
          >
            <template v-if="!readMore[data.data.id]">
              {{ data.value.substring(0, 37) }}
            </template>

            <template v-if="readMore[data.data.id]">
              {{ data.value }}
            </template>

            <a
              class="read_more"
              v-if="!readMore[data.data.id] && data.value.length >= 37"
              @click="showMore(data.data.id)"
              >Read More</a
            >
            <a
              class="read_more"
              v-if="readMore[data.data.id]"
              @click="showLess(data.data.id)"
              >Read Less</a
            >
          </div>

          <template v-else>
            -
          </template>
        </div>
      </template>

      <!-- end:: description -->

      <!-- start:: No of areas -->
      <DxColumn
        data-field="areasCount"
        alignment="left"
        :min-width="150"
        caption="No of Areas"
        :calculate-cell-value="areaCountDisplay"
        :filter-operations="allowedOperations"
        :allow-filtering="true"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end:: No of areas -->

      <!-- start:: No of Kiosks -->
      <DxColumn
        :min-width="150"
        alignment="left"
        data-field="kioskCount"
        caption="No of Devices"
        :calculate-cell-value="kioskCountDisplay"
        :filter-operations="allowedOperations"
        :allow-filtering="true"
      >
      <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end:: No of Kiosks -->

      <!-- start::Login Mode -->
      <DxColumn
        :min-width="150"
        alignment="left"
        data-field="loginMode"
        caption="Login Mode"
        :filter-operations="allowedOperations"
        :customize-text="defaultDataDisplay"
        :allow-filtering="true"
      >
      <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Login Mode -->

      <!-- start::Auto Sign out Mode -->
      <DxColumn
        :min-width="200"
        alignment="left"
        data-field="settings[2].label"
        caption="Auto Sign out Mode"
        :filter-operations="allowedOperations"
        :calculate-cell-value="autoSignOutModeDisplay"
        :allow-filtering="true"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Auto Sign out Mode -->

      <!-- start::Pre-registeration URL -->
      <DxColumn
        :min-width="210"
        alignment="left"
        data-field="pre_registration_url"
        caption="Pre-registeration URL"
        :filter-operations="allowedOperations"
        cell-template="pregUrlTemplate"
        :calculate-cell-value="preRegUrl"
        :allow-filtering="true"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <template #pregUrlTemplate="{data}">
        <a
          class="area-register-url"
          target="_blank"
          :href="`${data.value}`"
          v-if="data.value"
        >
          {{ data.value }}
        </a>
        <span v-else>-</span>
      </template>
      <!-- end::Pre-registeration URHL -->

      <!-- start::Contact Email -->
      <DxColumn
        :min-width="210"
        alignment="left"
        data-field="reception_email"
        caption="Contact Email"
        :calculate-cell-value="emailCell"
        :filter-operations="allowedOperations"
        :allow-filtering="true"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Contact Email -->

      <!-- start::Time Zone -->
      <DxColumn
        :min-width="150"
        alignment="left"
        data-field="timezone"
        caption="Time Zone"
        :allow-filtering="false"
        :allowHeaderFiltering="true"
        :customize-text="defaultDataDisplay"
      >
      </DxColumn>
      <!-- end::Time Zone -->

      <!-- start::Journey Name -->
      <DxColumn
        :min-width="200"
        alignment="left"
        data-field="journey.name"
        caption="Journey Name"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :customize-text="defaultDataDisplay"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Journey Name -->

      <!-- start::Android Serial -->
      <DxColumn
        :min-width="200"
        alignment="left"
        data-field="android_serial"
        caption="Android Serial"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :customize-text="defaultDataDisplay"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Android Serial -->

      <!-- start::LamasaTech Serial -->
      <DxColumn
        :min-width="200"
        alignment="left"
        data-field="lamasatech_serial"
        caption="LamasaTech Serial"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :customize-text="defaultDataDisplay"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::LamasaTech Serial -->

      <!-- start::Mac Address -->
      <DxColumn
        :min-width="150"
        alignment="left"
        data-field="mac_address"
        caption="Mac Address"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :customize-text="defaultDataDisplay"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <!-- end::Mac Address -->


      <!-- start::Status -->
      <DxColumn
        :min-width="150"
        alignment="left"
        data-field="kiosk_sync_infs"
        caption="Status"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :calculate-cell-value="statusCell"
        cell-template="kiosk-status-template"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <template #kiosk-status-template="{data}">
        <template>
          <div v-if="data.value == '-'">
            -
          </div>

          <div v-else-if="data.value == 'Online'" class="online-kiosk-style">
            {{ data.value }}
          </div>

          <div
            v-else-if="data.value === 'Not Synced'"
            class="notsynced-kiosk-style"
          >
            {{ data.value }}
          </div>
          <!-- <div v-else-if="data.value[0] == 'Offline'" class = "offline-kiosk-style">
              {{data.value}}
            </div> -->

          <div v-else class="offline-kiosk-style">
            {{ data.value }}
          </div>
        </template>
      </template>
      <!-- end::Status -->
      

      <!-- start::Printer -->
      <DxColumn
        :min-width="180"
        alignment="left"
        data-field="device_plugins.name"
        caption="Printer"
        :allowFiltering="false"
        :allowHeaderFiltering="true"
        :calculate-cell-value="printerCell"
        cell-template="printer-template"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>
      <template #printer-template="{data}">
          <div>
            <div v-if="data.value && data.value.includes('Connected')">
              <p class="online-kiosk-style d-inline-block">{{ data.value.split(" ")[0] }}</p>
              <span>
                ({{
                  data.data &&
                    data.data.device_plugins &&
                    data.data.device_plugins.find(
                      (elem) => elem.type && elem.type.toLowerCase() == "printer"
                    ).name || "Printer"
                }})</span
              >
            </div>
            <p
              v-else-if="
                data.value && data.value.toLowerCase() == 'not connected'
              "
              class="offline-kiosk-style"
            >
              {{ data.value }}
            </p>
            <p v-else>{{ data.value }}</p>
          </div>
        </template>
      <!-- end::Printer -->

      <!-- start::Actions -->
      <DxColumn
        :min-width="150"
        alignment="left"
        id="custom-kioskDropDown"
        css-class="select-actions custom-kioskDropDown"
        :calculate-cell-value="actionCellData"
        caption="Actions"
        :width="200"
        :allow-filtering="false"
        :allow-exporting="false"
        :allow-editing="false"
        :visible="true"
        cell-template="action-cell"
        :allow-reordering="false"
      >
        <DxHeaderFilter :dataSource="customizeHeaderFilter" />
      </DxColumn>

      <template #action-cell="{ data }">
        <Actions 
          :data="data.value.data" 
          :type="data.value.type" 
          @createArea="createArea"
          @updateArea="updateArea" 
          @updateKioskSettings="updateKioskSettings"
          @moveArea="moveArea"
          @addKiosk="addKiosk"
          @moveSingleKiosk="moveSingleKiosk"
          @moveMultipleKiosk="moveMultipleKiosk" 
          @changeKioskJourney="changeKioskJourney"
          @kioskUpdated="kioskUpdated"
           />
      </template>
      <!-- end::Actions -->
    </DxTreeList>
  </section>

    <!-- start::Delete site modal -->
    <b-modal id="deleteSite" scrollable hide-footer hide-header size="md">
      <DeleteSite :siteId="getModalInfo && getModalInfo.id" :siteName="getModalInfo && getModalInfo.name" @deleteSiteFromList="deleteSiteFromList"/>
    </b-modal>
    <!-- end::Delete site modal -->

    <!-- start::Delete area modal -->
    <b-modal id="deleteArea" scrollable hide-footer hide-header size="md">
      <div class="delete-user-type-wrapper">
        <h4 class="allareakiosk-header">Delete Area</h4>
        <p class="custom-Question">
          Are you sure you want to <strong class="bold-txt">"Delete"</strong> the area "{{
            getModalInfo ? getModalInfo.name : ""
          }}"?
        </p>
        <p class="confirmation-msg">
          Please ensure you have migrated all assosiated areas, users and kiosks
          first!?
        </p>
      
        <div class="actionsline-inside"></div>
      <div class="actions-btns">
        <button
          type="submit"
          class="submit-btn btn btn-primary add-submit"
          size="md"
          @click="deleteAreaFromList(getModalInfo.id)"
        >
          Delete
        </button>
        <button
        class="btn btn-outline-danger cancel-reject"
          type="button"
          @click="$bvModal.hide('deleteArea')"
        >
          Cancel
        </button>
        
      </div>
    </div>
    </b-modal>
    <!-- end::Delete area modal -->

    <!-- start::Delete kiosk modal -->
    <b-modal id="deleteKiosk" scrollable hide-footer hide-header size="md">
      <div class="delete-user-type-wrapper">
        <h4 class="allareakiosk-header">De-register Kiosk</h4>
      
        <p class="custom-Question">
          Are you sure you want to <strong class="bold-txt">"De-register"</strong>the kiosk "{{
            getModalInfo ? getModalInfo.name : ""
          }}"?
        </p>
        <p class="confirmation-msg">
          De-registering a kiosk will delete all data stored on it.
        </p>
      
        <div class="actionsline-inside"></div>
      <div class="actions-btns">
        <button
          type="submit"
          class="submit-btn btn btn-primary add-submit"
          size="md"
          @click="$bvModal.hide('deleteKiosk')"
        >
        Cancel
        </button>
        <button
        class="btn btn-outline-danger cancel-reject"
          type="button"
          @click="deleteKioskFromList(getModalInfo.id)"
        >
        De-register
        </button>
        
      </div>
    </div>
    </b-modal>
    <!-- end::Delete kiosk modal -->
     <!-- upgrade message  -->
     <b-modal id="upgradeMessage" hide-header hide-footer>
        <template>
          <div class="d-flex justify-content-center mb-3">
            <img
              src="@/assets/images/logo-lg.svg"
              class="unselectable"
              alt
              width="30%"
            />
          </div>
          <p class="text-center my-5">
            You have limited access to dashboard features, to gain full access please contact our customer service team at <a href="mailto:cs@lamasatech.com" class="font-weight-bold">cs@lamasatech.com</a> to upgrade to one of our cloud packages.
          </p>
          <div class="d-flex justify-content-end">
            <button
              class="btn btn-primary"
              @click="$bvModal.hide('upgradeMessage')"
            >
              Got it
            </button>
          </div>
        </template>
      </b-modal>

      <b-modal id="exportingProgress" hide-footer hide-header size="lg" :scrollable="false">
        <ExportProgress />
      </b-modal>
  </Layout>
</template>

<script>
import Layout from "../../layouts/main";
import Actions from "@/components/sites/ActionsForTreeList";
import { mapGetters, mapActions } from "vuex";
import { default as Button } from "devextreme-vue/button";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
import AddSiteAreaKioskDropdown from "./AddSiteAreaKioskDropdown.vue";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import PageHeader from "@/components/page-header";
import { newSitesColumns } from "@/utils/dataSource";
import ExportProgress from "@/components/grid/ExportProgress";
import sitesTreelistDataSource from "@/utils/mixins/treeListDataSource.js"
import sitesService from "@/services/sites"
import kiosksService from "@/services/kiosks"
import journeyService from "@/services/journey"
import DeleteSite from "./DeleteSiteModal"

import {
  DxTreeList,
  DxColumn,
  DxColumnChooser,
  DxHeaderFilter,
  DxToolbar,
  DxItem,
  DxFilterRow,
  // DxPaging,
  DxPager,
  DxScrolling,
  DxLoadPanel,
  //   DxSelection,
  //   DxLookup,
  DxStateStoring
} from "devextreme-vue/tree-list";

export default {
  title:"Sites",
  mixins:[sitesTreelistDataSource],
  components: {
    DxTreeList,
    DxColumn,
    DxColumnChooser,
    DxHeaderFilter,
    DxToolbar,
    DxItem,
    Button,
    DxLoadPanel,
    DxFilterRow,
    // DxPaging,
    Actions,
    DxPager,
    DxScrolling,
    AddSiteAreaKioskDropdown,
    PageHeader,
    DxDropDownButton,
    // DxSelection,
    // DxLookup,
    Layout,
    AlertFoundActiveSession,
    DxStateStoring,
    ExportProgress,
    DeleteSite
  },
  data() {
    return {
      dataSource:[],
      readMore: {},
      buttonData: ["PDF", "Excel" , "CSV"],
      expandedRowKeys: [1, 2],
      selectedRowKeys: [1, 29, 42],
      allowedPageSizes: [10, 25, 40],
      sitesAndAreasRefName: "sitesAndAreasTreelist",
      domain_env: process.env.VUE_APP_DOMAIN,
      pre_reg_url: process.env.VUE_APP_PRE_REGISTRATION_URL,
      deletedName: "",
      deletedId: "",
      allowedOperations: ["contains"],
      showClearAll : false,
      columnsFilters: [],
    };
  },
  watch: {
    getModalInfo(data) {
      let modalInfo = JSON.parse(JSON.stringify(data));
      this.deletedName = modalInfo.name;
      this.deletedId = modalInfo.id;
    },
    isLoading(status) {
      if (status) {
        this.treelist.beginCustomLoading();
      } else {
        this.treelist.endCustomLoading();
      }
    },
    getExportProgessAppearance(value) {
      value && this.$bvModal.show("exportingProgress");
    },
  },
  methods: {
    ...mapActions("grid", [
        "createTableHeaders", 
        "onTableHeader", 
        "updateTableHeaders",
        "exportJobBE",
    ]),
    ...mapActions("kiosks", ["deleteKiosk"]),
    ...mapActions("sites", ["deleteArea"]),
    customizeHeaderFilter(options) {
      options.dataSource.postProcess = function (items) {
        items = items.filter((item) => item.value && item.value !== "-");
        if (this.pageIndex() === 0) {
          items = items.slice(0);
          // items.unshift({ value: "-", text: "-" });
        }
        return items;
      };
    },
    showMore(id) {
      this.$set(this.readMore, id, true);
    },
    showLess(id) {
      this.$set(this.readMore, id, false);
    },
    displayDescription(e) {
      return e.description ? e.description : "-";
    },
    statusCell(e) {
      if (e.dataType == "kiosk") {
        const status = e.kiosk_sync_infs ? e.kiosk_sync_infs.status : null;
        if (status == 0) {
          return `Offline since ${e.kiosk_sync_infs.last_sync}`;
        } else if (status == 1) {
          return "Online";
        } else if (status === null) {
          return "Not Synced";
        }
      } else {
        return "-";
      }
    },
    printerCell(e){
      if(!e.kiosk_sync_infs || e?.kiosk_sync_infs.status !='1')
        return '-';
      else if(e.kiosk_sync_infs.status =='1'){
        let printerObject = e?.device_plugins?.find(elem=>elem.type?.toLowerCase() == 'printer')
        if(!printerObject || printerObject?.status == '0')
          return "Not connected";
        else
          return `Connected (${printerObject?.name})`;
      }
      return '-';
    },
    emailCell(e) {
      return e.reception_email ? e.reception_email : "-";
    },
    onEditorPreparing(e) {
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
    },
    actionCellData(e) {
      return { type: e.dataType, data: e };
    },
    contentReady(e) {
      let sortedExp = this.getSortedColumns();
      console.log('sortedExp',sortedExp);
      let filterExp = e.component.getCombinedFilter();
      if(filterExp || sortedExp) {
          this.showClearAll = true;
      }else{
          this.showClearAll = false;
      }
      this.setColumnChooserPosition();
    },
    getSortedColumns() {
      let allColumns = Array.from(Array(this.treelist.columnCount()).keys()).map(index => this.treelist.columnOption(index));
      allColumns = allColumns.find(col => col.sortIndex != null);
      return allColumns;
    },
    setColumnChooserPosition() {
      var columnChooserView = this.treelist.getView("columnChooserView");

      if (!columnChooserView._popupContainer) {
        columnChooserView._initializePopupContainer();
        columnChooserView.render();
      }

      columnChooserView._popupContainer.option("position", {
        of: this.treelist.element(),
        my: "left top",
        at: "left top",
        offset: "0 50",
      });
    },
    clearFilter() {
      this.treelist.clearFilter("row");
      this.treelist.clearFilter("header");
      this.treelist.clearSorting();
    },
    serverSideExport(e) {
      this.exportJobBE({
        filterBy: this.columnsFilters,
        orderBy: "",
        type: e.itemData.toLowerCase(),
        gridName: "site",
      });
    },
    areaCountDisplay(e) {
      return e.areasCount ? e.areasCount : "-";
    },
    kioskCountDisplay(e) {
      return e.kioskCount ? e.kioskCount : "-";
    },
    loginModeDisplay(e) {
      return e.value ? e.value : "-";
    },
    defaultDataDisplay(e) {
      return e.value ? e.value : "-";
    },
    preRegUrl(e) {
      if (e.pre_registration_url) {
        return `${this.domain_env}/${this.pre_reg_url}/${e.pre_registration_url}`;
      }
      return "-";
    },
    autoSignOutModeDisplay(e) {
      if (
        !e.settings ||
        !e.settings.length ||
        (e.settings && !e.isAutoSignOut)||
        e.dataType == "kiosk" ||
        e.dataType == "site"
      ) {
        return "-";
      }
      for (let indx in e.settings) {
        if (e.settings[indx].id == 82) {
          if (e.settings[indx].pivot.value == "signIn_signOut") {
            let areaModeSetting = e.settings.find((elem) => elem.id == 84);
            if (areaModeSetting.pivot.value == "at_midnight")  return "At Midnight";
            else if (areaModeSetting.pivot.value == "after_24_hours")  return "After 24 hours";
          }
          return "-";
        }
      }
    },
    async kioskUpdated(modalId){
      this.onActionSubmit(null ,modalId)
    },
    async changeKioskJourney(kioskData,modalId){
      await journeyService.changeJourney(kioskData)
      this.onActionSubmit('Journey Changed',modalId)
    },
    async moveSingleKiosk(kioskData,modalId){
      await kiosksService.moveKisok(kioskData)
      this.onActionSubmit('Kiosk Moved',modalId)
    },
    async moveMultipleKiosk(kioskData,modalId){
      await kiosksService.moveMultipleKiosks(kioskData)
      this.onActionSubmit('Kiosks Moved',modalId)
    },
    async addKiosk(kioskData,modalId){
      try{
        await kiosksService.addKiosk(kioskData)
        this.onActionSubmit('Kiosk Added',modalId) 
      }catch(err){
        this.onActionSubmit(err.data.message,modalId,true) 
      }
    },
    async moveArea(areaData,modalId){
      await sitesService.moveArea(areaData)
      this.onActionSubmit('Area Moved',modalId) 
    },
    async updateKioskSettings(kioskData,modalId){
      await kiosksService.updateKiosksSettings(kioskData)
      this.onActionSubmit('Kiosk Settings Updated',modalId)
    },
    async updateArea(areaData,modalId){
      await sitesService.updateArea(areaData)
      this.onActionSubmit('Area Updated',`editAreaInSite_${modalId}`)
    },
    async createArea(areaData){
      await sitesService.createArea(areaData)
      this.onActionSubmit('Area Added',"addAreaFromSite_")
    },
    async deleteSiteFromList(siteId) {
      await sitesService.deleteSite(siteId)
      this.onActionSubmit('Site Deleted',"deleteSite")
    },
    async onActionSubmit(toastMsg,modalId,isError=false){
      await this.fetchDataSource()
      if(toastMsg && !isError) this.$toast.success(toastMsg);
      else if(isError)this.$toast.error(toastMsg)
      this.$bvModal.hide(modalId);
    },
    deleteAreaFromList(areaId) {
      this.deleteArea(areaId).then(async () => {
        await this.fetchDataSource()
      });
      this.$bvModal.hide("deleteArea");
    },
    deleteKioskFromList(kioskId) {
      this.deleteKiosk(kioskId).then(async() => {
        await this.fetchDataSource()
      });
      this.$bvModal.hide("deleteKiosk");
    },
    fetchTableHeaders(){
        this.onTableHeader({
            url: "/sites-and-kiosks",
            headers: newSitesColumns,
        });
    },
    async customLoad() {
        if (this.userEmail !== "lt_techteam@visipoint.com") {
            await this.onTableHeader({
                url: "/sites-and-kiosks",
            });
            let value = this.getTableHeaders;
            if(value){
              for (let i = 0; i < value.columns.length; i++) {
                if (
                  value.columns[i].dataField == "device_plugins.name" && 
                  value.columns[i].visibleIndex >= 15
                ) {
                  value.columns[i].visibleIndex = value.columns.length - 2;
                } 
              }
            }
            return value;
        }
    },
    customSave(gridState) {
        if (this.userEmail !== "lt_techteam@visipoint.com") {
            gridState.pageIndex = 0;
            gridState.pageSize = 1000000;
            let value = JSON.stringify(gridState);
            value = value.replace(',"selectedRowKeys":[]', "");
            this.formatingFilterArr(value);
            if (!this.getTableHeaders) {
                this.createTableHeaders({
                    url: "/sites-and-kiosks",
                    headers: value,
                    filters: "[]",
                });
            } else if (value != JSON.stringify(this.getTableHeaders)) {
                this.updateTableHeaders({
                    url: "/sites-and-kiosks",
                    headers: value,
                    filters: "[]",
                });
            }
            console.log("customSave values",value != JSON.stringify(this.getTableHeaders));
        }
    },
    formatingFilterArr(arr){
      let columns = [];
      arr = JSON.parse(arr);
      arr.columns.map((obj)=>{
        if(obj.name != 'Actions'){
          delete obj.width;
          delete obj.dataField;
          delete obj.dataType;
          delete obj.filterType;
          columns.push(obj);
        }
      });
      columns.sort( (a, b) => {  return a.visibleIndex - b.visibleIndex;  });
      console.log('columns',columns);
      this.columnsFilters = columns;
    },
    async fetchDataSource(){
      this.dataSource = await this.fetchSitesWithAreasAndKiosks();
    }
  },

  computed: {
    ...mapGetters("sites", ["getSitesWithAreasAndKiosks", "getLoader"]),
    ...mapGetters("modal", ["getModalInfo"]),
    ...mapGetters("grid", [ "getTableHeaders","getExportProgessAppearance" ]),
    ...mapGetters("authfack", [ "userDetails" ]),
    ...mapGetters("authfack", ["currentEntity"]),
    getPackageType() {
      const { currentEntity } = this;
      return currentEntity && currentEntity.package;
    },
    treelist() {
      return this.$refs[this.sitesAndAreasRefName].instance;
    },
    userEmail() {
        return this.userDetails && this.userDetails.email;
    }, 
  },
  async mounted() {
    this.getPackageType == "Standalone" &&
      setTimeout(() => {
        this.$bvModal.show("upgradeMessage");
      }, 1500);

    this.treelist.beginCustomLoading();

    await this.fetchDataSource()
    
    document.addEventListener("mousedown", (e) => {
      if (e.path) {
        let isColumnChooser = false;
        for (let i = 0; i < e.path.length; i++) {
          if (typeof e.path[i].matches == "function") {
            if (e.path[i].matches(".dx-overlay-content")) {
              isColumnChooser = true;
            }
          }
        }
        if (!isColumnChooser) this.treelist.hideColumnChooser();
      }
    });
  },
};
</script>

<style scoped lang="scss">
.pages-title{
  display: none;
}
.sites-header{
  font-family: 'Lato';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  color: #495057;
  margin-top:29px;
  margin-left: 9px;
  margin-bottom: 29px;
  margin-right: 31px;
}

.read_more {
  width: 69px;
  height: 17px;
  left: 721px;
  top: 503px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 17px;
  text-decoration-line: underline !important;
  color: #2680eb;
}

.offline-kiosk-style {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;

  /* #F46A6A */

  color: #f46a6a;
}
.online-kiosk-style {
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;
  margin-bottom: 0px!important;
  /* #34C38F */

  color: #34c38f;
}
.notsynced-kiosk-style {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;

  color: #495057;
}
div#sitesAndAreasTreelist {
  .clear-CustomColums {
      height: 27px;
      margin-left: 34px !important;
      border: 1.5px solid #f46a6a !important;
      border-radius: 4px !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      color: #f46a6a;

      .dx-button-content {
          display: flex;
          align-items: center;
      }
  }
  .custom-line {
    width: 1px;
    height: 27px;
    opacity: 0.08;
    background: #000000;
    opacity: 0.08;
    position: absolute;
    // left: 69%;
    // top: 10px;
  }
}



.export-dropdown {
  height: 27px;
}
.dx-dropdownbutton {
  padding: 0;
  margin: 0;
  background: #277fea;
  // margin-left: 32px !important;
  margin-right: 20px !important ;
  width: 97px;
  height: 27px !important;
  border: none;
  outline: none;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  cursor: pointer;

  .dx-button-content {
    display: flex;
    align-items: center;
  }
  .dx-button-text {
    letter-spacing: 0.04em;
    color: #ffffff;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    bottom: 3%;
    right: 25%;
  }
  .dx-icon {
    color: #ffffff;
  }
}
</style>
<style lang="scss">
div#sitesAndAreasTreelist {
  .dx-treelist-rowsview .dx-treelist-expanded span::before {
    color: #636161;
    font-weight: 900;
    font-size: 20px;
  }
  .dx-treelist-headers .dx-treelist-table .dx-row > td {
    font-family: "Lato" !important;
    font-style: normal;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 17px !important;

    color: #939393 !important;
  }
  //   .dx-treelist-rowsview.dx-scrollable.dx-visibility-change-handler.dx-scrollable-both.dx-scrollable-simulated.dx-empty {
  //     height: 350px!important;
  // }
  .dx-editor-cell .dx-texteditor .dx-texteditor-input {
    font-family: "Lato" !important;
    font-style: normal;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 17px !important;
    height: 48px !important;
    color: #939393 !important;
  }
  td {
    // padding: 14px 16px;
    font-family: "Lato" !important;
    font-style: normal;
    font-weight: 400 !important;
    font-size: 16px !important;
    line-height: 19px !important;

    color: #495057 !important;
  }
  .dx-treelist-rowsview .dx-treelist-collapsed span::before {
    color: #636161;
    font-weight: 900;
    font-size: 20px;
  }
  .dx-toolbar .dx-toolbar-items-container {
    height: 75px;
  }
  .dx-treelist-header-panel {
      padding-left: 0 !important;
      padding-right: 0 !important;
  }
  .dx-widget.dx-dropdownbutton.dx-dropdownbutton-has-arrow {
    margin-top: 5px;
  }
  .dx-treelist-filter-row {
    background-color: #ffff;
    height: 48px !important;
    padding: 0px !important;
    margin: 0px !important;
  }
}
div#deleteSite {
  div#deleteSite___BV_modal_content_ {
   width:597px;
   position: absolute;
  float: left;
  left: 50%;
  top: 50%;
  transform: translate(-50%, 30%);
    div#deleteSite___BV_modal_body_ {
      padding: 0px!important;
    
    .delete-user-type-wrapper{
        padding: 41px 0px 0px 46px!important;
        .bold-txt{
          font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 20px;
line-height: 38px;


text-align: center;

color: #787878;
        }
                  h4.allareakiosk-header {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              color: #000000;
              margin: 0px auto 38px 0px;

          }
          p.custom-Question {
            font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 20px;
line-height: 38px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:17px;

text-align: center;

color: #787878;
}
p.confirmation-msg {
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 24px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:34px;
text-align: center;
letter-spacing: 0.25px;

/* #939393 */

color: #939393;
}

          .actionsline-inside {
              background: #707070;
              height: 1px;
              opacity: 0.15;
              // margin-top: 43px;
              margin-bottom: 20px;
              margin-right: 36px!important;
          }
          .actions-btns {
              margin-right: 36px;
              // background: red;
              margin-bottom: 21px;
              display: flex;
              align-items: center;
              justify-content: center;
              .submit-btn{
                font-family: "Lato";
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              color: #FFFFFF!important;
              margin-right: 15px!important;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
          }
          .cancel-reject {
            margin-left:15px;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: 'Lato';
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              
          }
          }

      }





}
}
}
div#deleteArea {
  div#deleteArea___BV_modal_content_ {
   width:597px;
   position: absolute;
  float: left;
  left: 50%;
  top: 50%;
  transform: translate(-50%, 30%);
    div#deleteArea___BV_modal_body_ {
      padding: 0px!important;
    
    .delete-user-type-wrapper{
        padding: 41px 0px 0px 46px!important;
        .bold-txt{
          font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 20px;
line-height: 38px;


text-align: center;

color: #787878;
        }
                  h4.allareakiosk-header {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              color: #000000;
              margin: 0px auto 38px 0px;

          }
          p.custom-Question {
            font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 20px;
line-height: 38px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:17px;

text-align: center;

color: #787878;
}
p.confirmation-msg {
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 24px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:34px;
text-align: center;
letter-spacing: 0.25px;

/* #939393 */

color: #939393;
}

          .actionsline-inside {
              background: #707070;
              height: 1px;
              opacity: 0.15;
              // margin-top: 43px;
              margin-bottom: 20px;
              margin-right: 36px!important;
          }
          .actions-btns {
              margin-right: 36px;
              // background: red;
              margin-bottom: 21px;
              display: flex;
              align-items: center;
              justify-content: center;
              .submit-btn{
                font-family: "Lato";
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              color: #FFFFFF!important;
              margin-right: 15px!important;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
          }
          .cancel-reject {
            margin-left:15px;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: 'Lato';
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              
          }
          }

      }





}
}
}
div#deleteKiosk {
  div#deleteKiosk___BV_modal_content_ {
   width:597px;
   position: absolute;
  float: left;
  left: 50%;
  top: 50%;
  transform: translate(-50%, 30%);
    div#deleteKiosk___BV_modal_body_ {
      padding: 0px!important;
    
    .delete-user-type-wrapper{
        padding: 41px 0px 0px 46px!important;
        .bold-txt{
          font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 20px;
line-height: 38px;


text-align: center;

color: #787878;
        }
                  h4.allareakiosk-header {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              color: #000000;
              margin: 0px auto 38px 0px;

          }
          p.custom-Question {
            font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 20px;
line-height: 38px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:17px;

text-align: center;

color: #787878;
}
p.confirmation-msg {
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 24px;
margin-left: 13px;
    margin-right: 60px;
margin-bottom:34px;
text-align: center;
letter-spacing: 0.25px;

/* #939393 */

color: #939393;
}

          .actionsline-inside {
              background: #707070;
              height: 1px;
              opacity: 0.15;
              // margin-top: 43px;
              margin-bottom: 20px;
              margin-right: 36px!important;
          }
          .actions-btns {
              margin-right: 36px;
              // background: red;
              margin-bottom: 21px;
              display: flex;
              align-items: center;
              justify-content: center;
              .submit-btn{
                font-family: "Lato";
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              color: #FFFFFF!important;
              margin-right: 15px!important;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
          }
          .cancel-reject {
            margin-left:15px;
              width: 111px!important;
              height: 33px!important;
              border-radius: 16px!important;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: 'Lato';
              font-style: normal;
              font-weight: 400!important;
              font-size: 16px!important;
              line-height: 19px!important;
              text-align: center;
              
          }
          }

      }





}
}
}
.sites-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  padding-top: 25px;
  border-radius: 8px!important;
}
// .printer-cell{
//   margin-bottom:-17px;
// }
</style>
