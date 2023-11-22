<template>
  <Layout>
    <AlertFoundActiveSession/>
    <b-modal id="exportingProgress" hide-footer hide-header size="lg" :scrollable="false">
      <ExportProgress />
    </b-modal>

    <div class="d-flex" style="align-items: baseline;">
      <Breadcrumb style="background-color: transparent" :items="items" />

      <div class="d-flex justify-content-end align-items-center">
        <!-- <b-dropdown text="Add" class="add-mode">
          <b-dropdown-item class="unique-mode" @click="redirectTo('attendance-mode')">Mode</b-dropdown-item>
          <b-dropdown-divider></b-dropdown-divider>
          <b-dropdown-item class="unique-reason" @click="redirectTo('reason')">Reason</b-dropdown-item>
        </b-dropdown> -->
        <b-button @click="redirectTo('attendance-mode')" pill class="d-flex align-items-center 
            justify-content-center text-center  add-mode-btn "  variant="primary" size="sm" >Add</b-button>
      </div>
      
    </div>
    <!-- <div class="main-grid-con">
      <div class="gid-view-con">
        <div class="grid-button-con">
          <button class="gid-view">Grid view</button> -->
          <!-- <button disabled class="calendar-view">Calendar view</button> -->
        <!-- </div>
      </div>
      <div class="emptyspace-ubder-btn">
        <div class="sep-btn-line"></div>
      </div>
    </div> -->
    <!-- grid -->
    <section id="reasons-mode" class="attendance-mode-list-white-bg-sec" style="background-color: white">
      <DxTreeList
        id="allModesGrid"
        :ref="dataGridRefName"
        :data-source="allAttendanceModes"
        :no-data-text="'No records yet'"
        :show-borders="false"
        :show-column-lines="true"
        :show-row-lines="true"
        :column-auto-width="true"
        :word-wrap-enabled="true"
        :allowColumnResizing="true"
        :rowAlternationEnabled="false"
        :repaint-changes-only="false"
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
        <!-- <DxLoadPanel :enabled="true"> </DxLoadPanel> -->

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
        <DxScrolling mode="standard" :use-native="true" />
        <!-- end::scrolling -->

        <!-- start::Column Button Template -->
        <template #columnButtonTemplate>
          <button class="custom-columns mx-1" @click="dataGrid.showColumnChooser()">
            <span class="custom-text">Columns </span>

            <span class="custom-icon">
              <b-icon icon="caret-down-fill"></b-icon>
            </span>
          </button>
        </template>
        <!-- end::Column Button Template -->

        <!-- start::Export Button -->
        <template #exportButtonTemplate>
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

        <DxColumn
          data-field="name"
          class="first-column"
          caption="Name"
          :width="358"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
          data-type="string"
          :allow-reordering="false"
        />

        <DxColumn
          data-field="type"
          caption="Type"
          :allow-header-filtering="true"
          :filter-operations="allowedOperations"
          :visible="true"
          :width="118"
          data-type="string"
        />

        <DxColumn
          data-field="integration_name"
          caption="Integration Name"
          :allow-editing="false"
          :visible="true"
          :allow-header-filtering="true"
          :filter-operations="allowedOperations"
          :width="181"
          data-type="string"
        />

        <DxColumn
          data-field="working_days"
          caption="Working Days"
          :visible="true"
          :allow-header-filtering="true"
          :filter-operations="allowedOperations"
          :width="175"
          data-type="string"
        />

        <DxColumn
          data-field="from_time"
          caption="From"
          :allow-editing="false"
          :visible="true"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="118"
          data-type="string"
        />

        <DxColumn
          data-field="to_time"
          caption="To"
          :allow-editing="false"
          :visible="true"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="118"
          data-type="string"
        />

        <DxColumn
          data-field="late_sign_in"
          caption="Late Sign in"
          :visible="true"
          :width="128"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          data-type="string"
        />

        <DxColumn
          data-field="early_sign_out"
          caption="Early Sign out"
          :visible="true"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="132"
          data-type="string"
        />

        <DxColumn
          data-field="duration"
          caption="Duration"
          :visible="true"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="118"
          data-type="string"
        />

        <DxColumn
          data-field="Actions"
          caption="Actions"
          :allow-filtering="false"
          :allow-exporting="false"
          :allow-editing="false"
          :visible="true"
          css-class="select-actions select-actionsDAsh"
          cell-template="action-cell"
          :width="190"
          data-type="object"
          :allow-reordering="false"
        />

        <template #action-cell="{ data }">
          <div class="d-flex align-items-center" v-if="data.data.row == 'mode' || data.data.row == 'reason'">
            <Actions :row="data.data.row" :rowData="data.data" @refreshAfterDelete="refreshModesGrid"/>
          </div>
        </template>
      </DxTreeList>
    </section>
  </Layout>
</template>

<script>
const dataGridRefName = "dataGridAttendanceModes";
const subGridRef = "subGridAttendanceModes";
import { mapActions, mapGetters } from "vuex";
import Layout from "../../layouts/main.vue";
// import PageHeader from "../../../components/page-header.vue";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import { exportDataGrid } from "devextreme/excel_exporter";
import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
import { Workbook } from "exceljs";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import saveAs from "file-saver";
import { jsPDF } from "jspdf";
import Actions from "@/components/attendanceMode/actionsForAttendanceModes";
import moment from "moment";
import "jspdf-autotable";
import { default as Button } from "devextreme-vue/button";
import ExportProgress from "@/components/grid/ExportProgress";
import { attendanceModesColumns } from "@/utils/dataSource";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";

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
  //   DxLoadPanel,
  //   DxSelection,
  //   DxLookup,
    DxStateStoring
} from "devextreme-vue/tree-list";

export default {
  name: "attendanceModes",
  title: "Attendance Modes",
  components: {
    Layout,
    DxTreeList,
    // PageHeader,
    Breadcrumb,
    // DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxHeaderFilter,
    DxColumnChooser,
    // DxExport,
    DxStateStoring,
    DxToolbar,
    DxItem,
    DxDropDownButton,
    // DxPaging,
    DxPager,
    // DxSorting,
    Button,
    DxScrolling,
    // DxMasterDetail,
    Actions,
    ExportProgress,
    AlertFoundActiveSession,
  },
  data() {
    return {
      title: "Attendance Modes",
      allAttendanceModes: [],
      items: [
        {
          text: "User Settings",
        },
        {
          text: "Attendance Modes",
          active: true,
        },
      ],
      dataGridRefName,
      subGridRef,
      allowedOperations: ["contains"],
      selectedOperation: "contains", // default icon
      isServerSideExport: false,
      buttonData: ["Excel", "CSV", "PDF"],
      expandedRowKeys: [1, 2],
      selectedRowKeys: [1, 29, 42],
      loggedUser: "",
      showClearAll: false,
      columnsFilters: [],
      tz : moment.tz.guess(),
      integration_ids : [],
    };
  },
  methods: {
    ...mapActions("grid", [
        "createTableHeaders", 
        "onTableHeader", 
        "updateTableHeaders",
        "exportJobBE",
    ]),
    ...mapActions("attendanceMode", ["fetchAttendanceModes"]),
    ...mapActions("integration", [ "fetchWondeIntegrations" ]),
    onRowPrepared(e) {
      if (e.rowType == "data" && e.data.reasons.length == 0) {
        e.rowElement
          .querySelector(".dx-command-expand")
          .firstChild.classList.remove("dx-datagrid-group-closed");
        e.rowElement
          .querySelector(".dx-command-expand")
          .classList.remove("dx-datagrid-expand");
      }
    },

    onRowPreparedSub(e) {
      if (e.rowType == "data" && e.data.attendance_codes.length == 0) {
        e.rowElement
          .querySelector(".dx-command-expand")
          .firstChild.classList.remove("dx-datagrid-group-closed");
        e.rowElement
          .querySelector(".dx-command-expand")
          .classList.remove("dx-datagrid-expand");
      }
    },

    clearFilter() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
    },

    serverSideExport(e) {
      this.exportJobBE({
        filterBy: this.columnsFilters,
        orderBy: "",
        type: e.itemData.toLowerCase(),
        gridName: "attendance_mode",
      });
    },

    getIntgName(rowsData) {
      if (!rowsData.integration_name) return "-";
      return rowsData.integration_name;
    },

    getWorkingDays(rowsData) {
      return rowsData.working_days.join(" - ");
    },

    getWorkingDaysForReason(rowsData) {
      let modeIndex;
      this.getAttendanceModes.map((mode, i) => {
        const reason = mode.reasons.find((reason) => reason.id == rowsData.id);
        if (reason) modeIndex = i;
      });
      if (modeIndex) return this.getAttendanceModes[modeIndex].working_days.join(" - ");
    },

    getWorkingDaysForCode(rowsData) {
      let modeIndex;
      this.getAttendanceModes.map((mode, i) => {
        mode.reasons.map((reason) => {
          const code = reason.attendance_codes.find((code) => code.id == rowsData.id);
          if (code) {
            modeIndex = i;
          }
        });
      });
      if (modeIndex) return this.getAttendanceModes[modeIndex].working_days.join(" - ");
    },

    getType(rowsData) {
      if (!rowsData.type) return "-";
      const type = rowsData.type.split("_").join(" ");
      return type.charAt(0).toUpperCase() + type.slice(1);
    },

    getCodeType(rowsData) {
      if (!rowsData.type) return "-";
      const type = rowsData.type.toLowerCase();
      return type.charAt(0).toUpperCase() + type.slice(1);
    },

    getSignIn(rowsData) {
      // if (rowsData.settings && +rowsData.settings[3].pivot.value)
      //   return rowsData.settings[3].pivot.value + "m";
      // return "-";
      let signInTimeString = '-';
      if (rowsData.settings && rowsData.settings.length){
        rowsData.settings.map((setting)=>{
          if(setting.name == 'allow_late_sign_in_time' && setting.pivot.value) signInTimeString = setting.pivot.value+'m';
        });
      }
      return signInTimeString;
    },

    getSignOut(rowsData) {
      let signOutTimeString = '-';
      if (rowsData.settings && rowsData.settings.length){
        rowsData.settings.map((setting)=>{
          if(setting.name == 'allow_early_sign_out_time' && setting.pivot.value) signOutTimeString = setting.pivot.value+'m';
        });
      }
      return signOutTimeString;
    },

    getFromTime(rowsData) {
      if (!rowsData.from_time) return "-";
      const todayDate = moment(new Date()).format("YYYY-MM-DD");
      return moment(todayDate +' '+ rowsData.from_time).format("hh:mm A");
    },

    getToTime(rowsData) {
      if (!rowsData.to_time) return "-";
      const todayDate = moment(new Date()).format("YYYY-MM-DD");
      return moment(todayDate +' '+ rowsData.to_time).format("hh:mm A");
    },

    getDuration(rowsData) {
      if (!rowsData.duration) return "-";
      return rowsData.duration;
    },

    redirectTo(pageName) {
      this.$router.push({ path: `/add-${pageName}` });
    },
    fetchTableHeaders(){
        this.onTableHeader({
            url: "/attendance-modes",
            headers: attendanceModesColumns,
        });
    },
    async customLoad() {
      if (this.userEmail != "lt_techteam@visipoint.com") {
        await this.onTableHeader({
          url: "/attendance-modes",
        });
        let value = this.getTableHeaders;
        console.log("customLoad");
        return value;
      }
    },
    customSave(gridState) {
      if (this.userEmail != "lt_techteam@visipoint.com") {
        gridState.pageIndex = 0;
        gridState.pageSize = 5;
        let value = JSON.stringify(gridState);
        value = value.replace(',"selectedRowKeys":[]', "");
        this.formatingFilterArr(value);
        if (!this.getTableHeaders) {
          this.createTableHeaders({
            url: "/attendance-modes",
            headers: value,
            filters: "[]",
          });
        } else if (value != JSON.stringify(this.getTableHeaders)) {
          this.updateTableHeaders({
            url: "/attendance-modes",
            headers: value,
            filters: "[]",
          });
        }
        console.log("customSave value", value != JSON.stringify(this.getTableHeaders));
      }
    },

    onItemClick(e) {
      if (e.itemData == "Excel") {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet("Main sheet");
        exportDataGrid({
          component: this.dataGrid,
          worksheet: worksheet,
          customizeCell: function (options) {
            const excelCell = options;
            excelCell.font = { name: "Arial", size: 12 };
            excelCell.alignment = { horizontal: "left" };
          },
        }).then(function () {
          workbook.xlsx.writeBuffer().then(function (buffer) {
            saveAs(
              new Blob([buffer], { type: "application/octet-stream" }),
              "attendance-modes.xlsx"
            );
          });
        });
        // e.cancel = true;
      } else if (e.itemData == "CSV") {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet("Main sheet");

        exportDataGrid({
          component: this.dataGrid,
          worksheet: worksheet,
          customizeCell: function (options) {
            const excelCell = options;
            excelCell.font = { name: "Arial", size: 12 };
            excelCell.alignment = { horizontal: "left" };
          },
        }).then(function () {
          workbook.csv.writeBuffer().then(function (buffer) {
            saveAs(
              new Blob([buffer], { type: "application/octet-stream" }),
              "attendance-modes.csv"
            );
          });
        });
      } else if (e.itemData == "PDF") {
        const doc = new jsPDF("landscape");
        exportDataGridToPdf({
          jsPDFDocument: doc,
          component: this.dataGrid,
          showHead: "everyPage",
          customizeCell: function (options) {
            const { gridCell, pdfCell } = options;

            if (gridCell.rowType === "data") {
              // data columns style
              pdfCell.styles = {
                font: "times",
                fontStyle: "lato",
                fontSize: 8,
                cellWidth: "auto",
              };
            } else {
              // header columns style
              pdfCell.styles = {
                font: "times",
                fontStyle: "lato",
                fontSize: 8,
                fillColor: "#2680EB",
                textColor: "#FFFFFF",
                cellWidth: "auto",
              };
            }
          },
        }).then(() => {
          const pageCount = doc.internal.getNumberOfPages();
          for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            const pageSize = doc.internal.pageSize;
            const pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth();
            const pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();
            const header = "Attendance Modes List";
            const headerWidth = doc.getTextDimensions(header).w;
            const footer = `Page ${i} of ${pageCount}`;

            // Header
            doc.text(header, (pageWidth - headerWidth) / 2, 10);

            // Footer
            doc.text(
              footer,
              pageWidth / 2 - doc.getTextWidth(footer) / 2,
              pageHeight - 5,
              { baseline: "bottom" }
            );
          }
          doc.save("attendance-modes.pdf");
        });
      }
    },

    contentReady(e) {
      let sortedExp = this.getSortedColumns();
      let filterExp = e.component.getCombinedFilter();
      if (filterExp || sortedExp) {
        this.showClearAll = true;
      } else {
        this.showClearAll = false;
      }
      this.setColumnChooserPosition();
    },
    getSortedColumns() {
      let allColumns = Array.from(
        Array(this.dataGrid.columnCount()).keys()
      ).map((index) => this.dataGrid.columnOption(index));
      allColumns = allColumns.find((col) => col.sortIndex != null);
      return allColumns;
    },
    setColumnChooserPosition() {
      var columnChooserView = this.dataGrid.getView("columnChooserView");
      if (!columnChooserView._popupContainer) {
        columnChooserView._initializePopupContainer();
        columnChooserView.render();
      }
      columnChooserView._popupContainer.option("position", {
        of: this.dataGrid.element(),
        my: "left top",
        at: "left top",
        offset: "0 50",
      });
    },
    onEditorPreparing(e) {
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
    },
    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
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
    refreshModesGrid(){
      setTimeout(()=>{
        this.fetchAllAttendanceModes({ integration_ids : this.integration_ids });
      },500);
    },
    fetchAllAttendanceModes(){
      this.fetchAttendanceModes({ integration_ids : this.integration_ids }).then((data)=>{
        // console.log('fetchAttendanceModes', data);
        this.allAttendanceModes = data.data.map((item) => {
          return {
            id: item.id,
            mod_Parent_ID: 0,
            row: "mode",
            name: item.name,
            type: this.getType(item),
            integration_id: item.integration_id,
            integration_name: this.getIntgName(item),
            working_days: this.getWorkingDays(item),
            from_time: this.getFromTime(item),
            to_time: this.getToTime(item),
            settings: item.settings,
            attendance_codes: item.attendance_codes,
            late_sign_in: this.getSignIn(item),
            early_sign_out: this.getSignOut(item),
            duration: this.getDuration(item),
            are_attendance_codes_used : item.are_attendance_codes_used,
            has_flow : item.has_flow,
            has_reasons : item.reasons && item.reasons.length ? true : false,
          };
        });
        data.data.map((item) => {
          if (item.reasons && item.reasons.length > 0) {
            item.reasons.map((reason) => {
              this.allAttendanceModes.push({
                id: reason.id,
                mod_Parent_ID: item.id,
                row: "reason",
                name: reason.name,
                type: this.getType(reason),
                integration_name: this.getIntgName(item),
                working_days: this.getWorkingDays(item),
                from_time: this.getFromTime(reason),
                to_time: this.getToTime(reason),
                late_sign_in: "-",
                early_sign_out: "-",
                duration: this.getDuration(reason),
                attendance_codes: reason.attendance_codes,
                presented: reason.presented
              });

              if (reason.attendance_codes && reason.attendance_codes.length > 0) {
                reason.attendance_codes.map((code) => {
                  this.allAttendanceModes.push({
                    id: code.id,
                    mod_Parent_ID: reason.id,
                    row: "code",
                    name: code.label ,
                    type: this.getCodeType(code),
                    integration_name: this.getIntgName(item),
                    working_days: this.getWorkingDays(item),
                    from_time: this.getFromTime(code),
                    to_time: this.getToTime(code),
                    late_sign_in: "-",
                    early_sign_out: "-",
                    duration: this.getDuration(code),
                  });
                });
              }
            });
          }
        });
      });
      // console.log("getAttendanceModes", this.getAttendanceModes);
    },
  },
  watch: {
    getExportProgessAppearance(value) {
      value && this.$bvModal.show("exportingProgress");
    },
    getAttendanceModes(items) {
      this.allAttendanceModes = items.map((item) => {
        return {
          id: item.id,
          mod_Parent_ID: 0,
          row: "mode",
          name: item.name,
          type: this.getType(item),
          integration_id: item.integration_id,
          integration_name: this.getIntgName(item),
          working_days: this.getWorkingDays(item),
          from_time: this.getFromTime(item),
          to_time: this.getToTime(item),
          settings: item.settings,
          attendance_codes: item.attendance_codes,
          late_sign_in: this.getSignIn(item),
          early_sign_out: this.getSignOut(item),
          duration: this.getDuration(item),
          are_attendance_codes_used : item.are_attendance_codes_used,
          has_reasons : item.reasons && item.reasons.length ? true : false,
        };
      });
      items.map((item) => {
        if (item.reasons && item.reasons.length > 0) {
          item.reasons.map((reason) => {
            this.allAttendanceModes.push({
              id: reason.id,
              mod_Parent_ID: item.id,
              row: "reason",
              name: reason.name,
              type: this.getType(reason),
              integration_name: this.getIntgName(item),
              working_days: this.getWorkingDays(item),
              from_time: this.getFromTime(reason),
              to_time: this.getToTime(reason),
              late_sign_in: "-",
              early_sign_out: "-",
              duration: this.getDuration(reason),
              attendance_codes: reason.attendance_codes,
              presented: reason.presented
            });

            if (reason.attendance_codes && reason.attendance_codes.length > 0) {
              reason.attendance_codes.map((code) => {
                this.allAttendanceModes.push({
                  id: code.id,
                  mod_Parent_ID: reason.id,
                  row: "code",
                  name: code.label ,
                  type: this.getCodeType(code),
                  integration_name: this.getIntgName(item),
                  working_days: this.getWorkingDays(item),
                  from_time: this.getFromTime(code),
                  to_time: this.getToTime(code),
                  late_sign_in: "-",
                  early_sign_out: "-",
                  duration: this.getDuration(code),
                });
              });
            }
          });
        }
      });
      // console.log("this.allAttendanceModes", this.allAttendanceModes);
    },
  },
  computed: {
    ...mapGetters("attendanceMode", ["getAttendanceModes"]),
    ...mapGetters("authfack", ["userDetails", "currentEntity"]),
    ...mapGetters("grid", [ "getTableHeaders","getExportProgessAppearance" ]),
    ...mapGetters("integration", [ "getWondeIntegrations" ]),

    dataGrid() {
      return this.$refs[this.dataGridRefName].instance;
    },
    subGrid() {
      return this.$refs[this.subGridRef].instance;
    },
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
  },
  async beforeMount() {
    await this.fetchWondeIntegrations();
    await this.fetchAllAttendanceModes({ integration_ids : this.integration_ids });
  },
  created() {
    if(this.getWondeIntegrations && this.getWondeIntegrations.length > 0 ){
      this.getWondeIntegrations.map((integration)=>{
        this.integration_ids.push(integration.id);
      })
    }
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
        if (!isColumnChooser) this.dataGrid.hideColumnChooser();
      }
    });

    this.loggedUser = this.userDetails.email;
  },
};
</script>
<style lang="scss">
div#allModesGrid{
  min-height: 450px;
}
section#reasons-mode{
  .dx-treelist-header-panel{
    padding: 0px!important;
  }
  .dx-treelist-nodata{
    font-size: 16px!important;
  }
  .dx-treelist-rowsview .dx-treelist-expanded span::before{
    color: #636161;
    font-weight: 900;
    font-size: 20px;
  }
  .dx-treelist-empty-space.dx-treelist-collapsed span::before{
    color: #636161;
    font-weight: 900;
    font-size: 20px;
  }
  .dx-treelist-text-content.dx-text-content-alignment-left{
    font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 14px;
line-height: 17px;
/* identical to box height */


color: #939393;
  }
  tr.dx-row.dx-column-lines.dx-treelist-filter-row{
    background: #FFFFFF!important;
  }
  // .first-column{
  //   padding-right: 40px!important;
  // }
  .dx-treelist-text-content{
    font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 19px;

color: #495057;
  }
//   .dx-treelist-rowsview .dx-treelist-collapsed span::before{
//     content: "\25be";
//     color: #636161;
//     margin-top: -14px;
//   }
//   .dx-treelist-rowsview .dx-treelist-expanded span::before{
//     content:"\25B4";
// font: 24px/24px DXIcons;
// color:#636161;
// margin-top: -15px;
//   }
}
</style>
<style lang="scss" scoped>
::v-deep{
  .main-grid-con {
    .gid-view-con{
    width: auto;
height: 76px;
background: #FFFFFF;
padding-bottom: 15px;
border-radius: 8px 8px 0px 0px;
display: flex;
    align-items: end;
    .grid-button-con {
      padding-left: 38px;
      button.gid-view, button.calendar-view {
        width: 125px;
height: 27px;
background: #103F5E;
border-radius: 13.5px;
border: none;
font-family: 'Lato';
font-style: normal;
font-weight: 500;
font-size: 16px;
line-height: 19px;
text-align: center;

color: #FFFFFF;
}
button.gid-view{
  margin-right: 27px;
}
button.calendar-view{
  &:disabled{
    background: #C7C7C7;
  }
}

}
  }
  .emptyspace-ubder-btn{
    height: 23px;
    background: #FFFFFF;
    display: flex;
    align-items: end;
    justify-content: center;
    
    .sep-btn-line {
      width: 92%;
    height: 1px;
    background: #000000;
    opacity: 0.08;
}
  }
}
  
  ol.breadcrumb {
    margin-bottom: 28px!important;
}
  .add-mode{
  .btn-secondary{
    background: #103F5E!important;
border-radius: 13.5px!important;
border: none;
font-family: 'Lato';
font-style: normal;
width: 127px!important;
height: 27px!important;
// margin-bottom: 20px;
font-size: 16px!important;
line-height: 19px!important;
display: flex;
align-items: center;
justify-content: center;
color: #FFFFFF!important;
    }
    ul.dropdown-menu.show{
      box-shadow: 0px 4px 4px rgb(0 0 0 / 25%) !important;
    border-radius: 6px !important;
    text-align: center !important;
    min-width: 127px !important;
    /* max-height: 179px !important; */
    margin-top: 6px !important;
      li.unique-mode, li.unique-reason{
        // padding-left: 15px;
        a.dropdown-item {
          font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 19px;
text-align: center;
padding-right: 24px;
color: #787878;
}
      
      }
    }
  }
}

button.btn.d-flex.align-items-center.justify-content-center.text-center.add-mode-btn.btn-primary.btn-sm.rounded-pill {
        margin-left:48px;
        height:27px;
        width: 127px;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 19px;
        text-align: center;
        color: #FFFFFF;
    }

    .attendance-mode-list-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  padding-top: 25px;
   border-radius: 8px!important;
}
</style>