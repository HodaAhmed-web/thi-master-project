<template>
  <!-- grid -->
  <section
    class="users-not-on-site-table users-not-on-site-white-bg-sec"
    style="background-color:white"
  >
    <div>
      <h6 class="hint-grid">
        Displayed results are representing the status at
        {{ data.reportDate }} on {{ data.sitesString }}.
      </h6>
    </div>

    <DxDataGrid
      id="gridUsersNotOnSiteData"
      :data-source="rowsData"
      :ref="dataGridRefName"
      :remote-operations="false"
      :showBorders="false"
      :columnAutoWidth="true"
      :allowColumnReordering="true"
      :allowColumnResizing="true"
      :rowAlternationEnabled="false"
      :showColumnLines="true"
      :showRowLines="true"
      :two-way-binding-enabled="true"
      :no-data-text="'No users found'"
      @editor-preparing="onEditorPreparing($event)"
      @content-ready="contentReady($event)"
    >
      <DxScrolling mode="standard" :use-native="true" />
      <DxPaging :page-size="5" />
      <DxPager
        :visible="true"
        :allowed-page-sizes="[50, 100, 150, 200]"
        :display-mode="'full'"
        :show-page-size-selector="true"
        :show-info="true"
        :show-navigation-buttons="true"
      />

      <DxStateStoring
        :enabled="true"
        type="custom"
        :customSave="customSave"
        :customLoad="customLoad"
      />

      <DxFilterRow :visible="true" />

      <DxHeaderFilter :visible="true" />

      <DxColumnChooser :enabled="true" mode="select" />

      <DxToolbar>
        <DxItem location="before" template="columnButtonTemplate" />
        <DxItem location="before" template="exportButtonTemplate" />
        <DxItem location="before" template="clearAllTemplate" />
      </DxToolbar>

      <DxColumn
        data-field="fullName"
        caption="Full Name"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        :width="200"
        data-type="string"
      />

      <DxColumn
        data-field="userType"
        :allow-editing="false"
        :visible="true"
        :filter-operations="allowedOperations"
        :allow-filtering="false"
        :allow-header-filtering="true"
        data-type="string"
      />

      <DxColumn
        data-field="company"
        caption="Company"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        data-type="string"
      />

      <DxColumn
        data-field="email"
        caption="Email Address"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        :width="200"
        data-type="string"
      />

      <DxColumn
        data-field="phone"
        caption="Phone Number"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        data-type="string"
      />

      <DxColumn
        data-field="vehicleRegistration"
        caption="Vehicle Registration"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        data-type="string"
      />

      <DxColumn
        data-field="rfid"
        caption="RFID"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :visible="true"
        data-type="string"
        :min-width="150"
        :allow-sorting="false"
        cell-template="rfid-template"
        />

        <template #rfid-template="{data}">
          {{ data.data.rfid ? data.data.rfid : ' - ' }}
        </template>

      <DxColumn
        data-field="user_user_id"
        caption="ID"
        :allow-header-filtering="false"
        :filter-operations="allowedOperations"
        :allow-editing="false"
        :visible="false"
        data-type="string"
      />

      <DxColumn
        data-field="actions"
        caption="Actions"
        :allow-filtering="false"
        :allow-exporting="false"
        :allow-editing="false"
        :visible="true"
        :allow-sorting="false"
        cell-template="signin-action-cell"
        data-type="object"
      />

      <template #signin-action-cell="{ data }">
        <b-button
          v-b-modal="'dashboardActionOne'"
          @click="setSignInModalData(data)"
          class="d-flex align-items-center text-center usersNotOnSite-signin-btn"
          >Sign in</b-button
        >
      </template>

      <template #exportButtonTemplate>
        <DxDropDownButton
          :items="buttonData"
          text="Export"
          @item-click="onItemClick"
        />
      </template>

      <template #columnButtonTemplate>
        <button
          class="custom-columns mx-1"
          @click="dataGrid.showColumnChooser()"
        >
          <span class="custom-text">Columns </span>
          <span class="custom-icon">
            <b-icon icon="caret-down-fill"></b-icon>
          </span>
        </button>
      </template>

      <template #clearAllTemplate>
        <div v-if="showClearAll" class="clear-cols">
          <div class="custom-line"></div>
          <Button
            text="Clear All"
            @click="reset()"
            styling-mode="outlined"
            type="danger"
            class="clear-CustomColums"
          />
        </div>
      </template>
    </DxDataGrid>

    <!-- sign in user  -->
    <b-modal
      id="dashboardActionOne"
      hide-footer
      hide-header
      size="md"
      :scrollable="true"
    >
      <UserCheckinAction
        :parentGrid="'notOnSite'"
        @refreshNotOnSiteGrid="refreshGridOnConfirmingModal"
      />
    </b-modal>
  </section>
</template>

<script>
const dataGridRefName = "dataGridUsersNotOnSiteData";
// import moment from "moment";
import { mapActions, mapGetters } from "vuex";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import { usersNotOnSiteColumns } from "@/utils/dataSource";
import "jspdf-autotable";
import { default as Button } from "devextreme-vue/button";
import { exportDataGrid } from "devextreme/excel_exporter";
import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";

import { Workbook } from "exceljs";
import saveAs from "file-saver";
import { jsPDF } from "jspdf";
import UserCheckinAction from "@/components/sharedCells/userAction/UserCheckinAction";
import { rfidFormatterMixin } from '@/utils/mixins/rfidFormatterMixin';

import DxDataGrid, {
  DxColumn,
  DxFilterRow,
  DxHeaderFilter,
  DxColumnChooser,
  DxToolbar,
  DxItem,
  DxStateStoring,
  DxScrolling,
  DxPaging,
  DxPager,
} from "devextreme-vue/data-grid";

export default {
  name: "usersNotOnSiteGrid",
  title: "Users not on site",
  components: {
    DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxHeaderFilter,
    DxColumnChooser,
    DxToolbar,
    DxItem,
    DxDropDownButton,
    DxStateStoring,
    Button,
    DxScrolling,
    DxPaging,
    DxPager,
    UserCheckinAction,
  },
  props: ["data", "sitesIds","userTypesIds"],
  mixins: [rfidFormatterMixin],
  data() {
    return {
      dataGridRefName,
      allowedOperations: ["contains"],
      selectedOperation: "contains", // default icon
      buttonData: ["Excel", "CSV", "PDF"],
      usersNotOnSiteColumns: usersNotOnSiteColumns,
      showClearAll: false,
      regenerateStatus: false,

    };
  },
  methods: {
    ...mapActions("grid", [
      "onTableHeader",
      "updateTableHeaders",
      "createTableHeaders",
      "exportJobBE",
      "onSetLoading",
    ]),
    ...mapActions("modal", ["setData"]),
    ...mapActions("reports", ["fetchUsersNotOnSite"]),
    setSignInModalData(data) {
      console.log("userData", data.data);
      Object.assign(data.data, { sitesIds: this.sitesIds });
      this.setData(data.data);
    },
    async customLoad() {
      if (this.userEmail !== "lt_techteam@visipoint.com") {
        await this.onTableHeader({
          url: "/users-not-on-site",
        });
        let value = this.getTableHeaders;
        console.log("customLoad");
        console.log(value);
        return value;
      }
    },
    customSave(gridState) {
      if (this.userEmail !== "lt_techteam@visipoint.com") {
        gridState.pageIndex = 0;
        gridState.pageSize = 50;
        let value = JSON.stringify(gridState);
        value = value.replace(',"selectedRowKeys":[]', "");

        if (!this.getTableHeaders) {
          this.createTableHeaders({
            url: "/users-not-on-site",
            headers: value,
            filters: "[]",
          });
        } else if (value != JSON.stringify(this.getTableHeaders)) {
          this.updateTableHeaders({
            url: "/users-not-on-site",
            headers: value,
            filters: "[]",
          });
        }
        console.log(
          "customSave value",
          value != JSON.stringify(this.getTableHeaders)
        );
      }
    },
    fetchTableHeaders() {
      this.onTableHeader({
        url: "/users-not-on-site",
        headers: usersNotOnSiteColumns,
      });
    },
    onToggleVisible() {
      this.$bvModal.show("emergencyListColumns");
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
    serverSideExport(e) {
      // console.log(e);
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting) {
          if (columnNames[i].caption == "User Image") {
            columnNames[i].caption = "Image";
          }
          columns.push(columnNames[i].caption);
        }
      }
      this.exportJobBE({
        type: e.itemData,
        headers: columns.reduce((accumulator, value) => {
          return { ...accumulator, [value]: value };
        }, {}),
        gridName: "emergencySession",
        emergency_session_id: this.id,
        entity_id: this.currentEntity.id,
        filterBy: {},
        orderBy: {
          sortField: null,
          sortOrder: null,
        },
      });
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
              "users-not-on-site.xlsx"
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
              "users-not-on-site.csv"
            );
          });
        });
      } else if (e.itemData == "PDF") {
        const doc = new jsPDF("landscape");
        exportDataGridToPdf({
          jsPDFDocument: doc,
          component: this.dataGrid,
          customizeCell: function(options) {
            const { gridCell, pdfCell } = options;

            
            if(gridCell.rowType === 'data') {
                
                // data columns style
                pdfCell.styles = {
                    font: 'times',
                    fontStyle: 'lato',
                    fontSize: 8,
                    cellWidth: 'auto'
                }

            }else{

                // header columns style
                pdfCell.styles = {
                    font: 'times',
                    fontStyle: 'lato',
                    fontSize: 8,
                    fillColor : '#2680EB',
                    textColor : '#FFFFFF',
                    cellWidth: 'auto'
                }
            }
          }
        }).then(() => {
          const pageCount = doc.internal.getNumberOfPages();
          for(let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            const pageSize = doc.internal.pageSize;
            const pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth();
            const pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();
            const header = 'Users Not On Site List';
            const headerWidth = doc.getTextDimensions(header).w;
            const footer = `Page ${i} of ${pageCount}`;

            // Header
            doc.text(header, (pageWidth - headerWidth) / 2, 10);

            // Footer
            doc.text(footer, pageWidth / 2 - (doc.getTextWidth(footer) / 2), pageHeight - 5, { baseline: 'bottom' });
          }

          doc.save("users-not-on-site.pdf");
        });
      }
    },
    // async exportPDF() {
    //   const columnNames = this.dataGrid.getVisibleColumns();
    //   const columns = [];
    //   for (let i = 0; i < columnNames.length; i++) {
    //     if (columnNames[i].allowExporting) columns.push(columnNames[i].caption);
    //   }
    //   const doc = new jsPDF("landscape");
    //   // this.onSetLoading({ value: true });
    //   const { extractedData } = this;
    //   const headers = columns;
    //   this.pdfTableHeaders = headers;
    //   doc.autoTable({
    //     columns: this.pdfTableHeaders,
    //     body: extractedData("pdf"),
    //     styles: {
    //       fontSize: this.onSetPdfFont(this.pdfTableHeaders.length),
    //       cellWidth: "wrap",
    //     },
    //     didParseCell: (data) => {
    //       if (
    //         data.column.index === 0 &&
    //         data.cell.section === "body" &&
    //         headers.includes("Image")
    //       ) {
    //         data.cell.styles.minCellHeight = 10;
    //         data.cell.styles.minCellWidth = 10;
    //         data.cell.text = "";
    //       }
    //     },
    //     didDrawCell: (data) => {
    //       // Header
    //       doc.setFontSize(15);
    //       doc.text("Users Not On Site List", 10, 10);
    //       if (
    //         data.column.index === 0 &&
    //         data.cell.section === "body" &&
    //         data.row.raw[0] != null
    //       ) {
    //         doc.addImage(
    //           data.row.raw[0],
    //           "JPEG",
    //           data.cell.x + 2,
    //           data.cell.y + 2,
    //           5,
    //           5
    //         );
    //       }
    //     },
    //   });
    //   doc.save("users-not-on-site.pdf");
    // },
    // extractedData(type) {
    //   const { data } = this;
    //   const columnNames = this.dataGrid.getVisibleColumns();
    //   const columns = [];
    //   for (let i = 0; i < columnNames.length; i++) {
    //     if (columnNames[i].allowExporting)
    //       columns.push(columnNames[i].dataField);
    //   }
    //   const columnsObject = columns.reduce((a, v) => ({ ...a, [v]: v }), {});
    //   // console.log("columnsObject", columnsObject);
    //   const fileData = data.users;
    //   // console.log("extracteddata", rowsData);
    //   return fileData && fileData.length > 0
    //     ? fileData.map((row) => {
    //         ["data", "Data", "Compliances"].forEach((e) => delete row[e]); // reomve unexported columns
    //         // const keys = Object.keys(row);
    //         const filterdRow = {};
    //         columns.forEach((key) => {
    //           if (key in columnsObject) {
    //             return (filterdRow[key] = row[key]);
    //           }
    //         });
    //         return type == "pdf" ? Object.values(filterdRow) : filterdRow;
    //       })
    //     : [];
    // },
    // onSetPdfFont(length) {
    //   if (length >= 10) {
    //     return 4;
    //   } else if (length >= 8) {
    //     return 6;
    //   } else {
    //     return 8;
    //   }
    // },
    // exportXLSX() {
    //   this.isExport = true;
    //   const workbook = new Workbook();
    //   const worksheet = workbook.addWorksheet("Main sheet");

    //   exportDataGrid({
    //     component: this.dataGrid,
    //     worksheet,
    //     autoFilterEnabled: true,
    //     // topLeftCell: { row: 2, column: 2 },
    //     customizeCell: ({ gridCell, excelCell }) => {
    //       if (gridCell.rowType === "data") {
    //         if (gridCell.column.dataField === "image" && gridCell.value) {
    //           excelCell.value = undefined;

    //           const image = workbook.addImage({
    //             base64: gridCell.value,
    //             extension: "png",
    //           });

    //           worksheet.getRow(excelCell.row).height = 90;
    //           worksheet.addImage(image, {
    //             tl: { col: excelCell.col - 1, row: excelCell.row - 1 },
    //             br: { col: excelCell.col, row: excelCell.row },
    //           });
    //         }
    //       }
    //     },
    //   }).then(() => {
    //     workbook.xlsx.writeBuffer().then((buffer) => {
    //       saveAs(
    //         new Blob([buffer], { type: "application/octet-stream" }),
    //         "users-not-on-site.xlsx"
    //       );
    //       this.isExport = false;
    //     });
    //   });
    // },
    // exportCSV() {
    //   this.dataGrid.beginUpdate();
    //   const workbook = new Workbook();
    //   const worksheet = workbook.addWorksheet("Main sheet");

    //   exportDataGrid({
    //     component: this.dataGrid,
    //     worksheet: worksheet,
    //   }).then(() => {
    //     workbook.csv.writeBuffer().then((buffer) => {
    //       saveAs(
    //         new Blob([buffer], { type: "application/octet-stream" }),
    //         "users-not-on-site.csv"
    //       );
    //       this.dataGrid.endUpdate();
    //     });
    //   });
    // },
    reset() {
      console.log("reset grid ");

      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
    },
    refreshGridOnConfirmingModal() {
      this.$emit('refreshGrid')
    },
  },
  watch: {
    getTableHeaders(value) {
      console.log("watch", value);
    },
    regenerateStatus(value){
      console.log("regenerate valueeeeeeeeeee", value);
      if(value){
        setTimeout(()=>{ this.reset() }, 800)
      }
    }
  },
  computed: {
    ...mapGetters("grid", [
      "getTableHeaders",
      "getTableFilters",
      "getExportProgessAppearance",
      "getVaccinePCRColumnAppearance",
    ]),
    ...mapGetters("authfack", ["userDetails", "currentEntity"]),
    rowsData() {
      return this.data.users && this.data.users.length > 0
        ? this.data.users.map((row) => {
            return {
              user_id: row.user_id,
              user_user_id: row.user_user_id,
              fullName:
                row.fullName && row.fullName != null ? row.fullName : "-",
              phone: row.phone && row.phone != null ? row.phone : "-",
              userType:
                row.user_type_name && row.user_type_name != null
                  ? row.user_type_name
                  : "-",
              company:
                row.company_name && row.company_name != null
                  ? row.company_name
                  : "-",
              email: row.email && row.email != null ? row.email : "-",
              rfid: row?.user?.rf_ids?.length ? this.rfidFormatter(row.user.rf_ids) : null ,
              vehicleRegistration:
                row.vehicle_registration && row.vehicle_registration != null
                  ? row.vehicle_registration
                  : "-",
              user_type_id: row.user_type_id ?? null,
              first_name: row.first_name ?? null,
              last_name: row.last_name ?? null,
            };
          })
        : [];
    },
    dataGrid() {
      return this.$refs[this.dataGridRefName].instance;
    },
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
  },
  created() {
    // console.log('dataGrid',this.data);
    this.regenerateStatus = this.data.regenerate;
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
  },
  beforeMount() {

  },
};
</script>

<style lang="scss" scoped>
button.btn.d-flex.align-items-center.text-center.usersNotOnSite-signin-btn.btn-secondary.dx-template-wrapper {
  display: flex;
  background: #2680eb;
  border-radius: 12.5px;
  height: 25px !important;
  width: 124px !important;
  display: flex;
  justify-content: center;
  border: none;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  color: #ffffff;
}
h6.hint-grid {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;

  margin-bottom: 15px !important;
  color: #939393;
  margin-left: 30px;
}

p {
  font-size: 12px;
  color: #b9b7b7;
}

.users-not-on-site-table {
  tbody {
    color: #495057;
  }
  .dx-datagrid .dx-row > td {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px !important;
    line-height: 19px !important;
  }
}
</style>

<style lang="scss">
div#gridUsersNotOnSiteData {
  .dx-widget.dx-dropdownbutton.dx-dropdownbutton-has-arrow {
    margin-right: 20px;
  }
  .dx-datagrid-rowsview.dx-datagrid-nowrap.dx-empty.dx-scrollable.dx-visibility-change-handler.dx-scrollable-both.dx-scrollable-simulated {
    height: 200px;
    .dx-datagrid-nodata {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
      color: #495057;
    }
    .dx-scrollable-scroll-content {
      display: none;
    }
  }
  .dx-datagrid {
    margin-bottom: 109px !important;
  }
  .dx-datagrid-header-panel {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  tr.dx-row.dx-column-lines.dx-header-row {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 17px !important;
    color: #939393 !important;
    height: 68px !important;
  }
  .dx-toolbar .dx-toolbar-items-container {
    height: 56px;
    overflow: visible;
    margin-bottom: 10px;
  }
  .dx-datagrid .dx-row > td {
    // padding: 14px 16px;
    font-size: 16px !important;
    font-weight: 400 !important;
    line-height: 19px !important;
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
.users-not-on-site-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  padding-top: 25px;
  border-radius: 8px !important;
}

[aria-label="Column RFID"] {
  .dx-sort.dx-sort-up,.dx-sort.dx-sort-down {
      display: none !important;
  }
}
</style>
