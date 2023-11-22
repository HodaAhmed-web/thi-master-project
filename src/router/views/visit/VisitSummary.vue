<template>
  <Layout>
    <AlertFoundActiveSession />
    <PageHeader
      :title="title"
      className="d-flex align-items-center justify-content-between"
    />
    <div>
      <section id="visits-summary-grid">
        <div class="d-flex datepicker-background ">
          <!-- begin::Column Chooser -->
          <div>
            <button
              class="custom-columns mx-1"
              @click="dataGrid.showColumnChooser(), positionColumnChooser()"
            >
              <span class="custom-text">Columns </span>

              <span class="custom-icon">
                <b-icon icon="caret-down-fill"></b-icon>
              </span>
            </button>
          </div>
          <!-- end::Column Chooser -->

          <!-- begin:: Export -->
          <div class="export-dropdown">
            <DxDropDownButton
              :items="buttonData"
              @item-click="onItemClick"
              text="Export"
            />
          </div>

          <!-- end::Export -->

          <!-- begin::Datepicker -->
          <div>
            <div class="d-flex filter-input">
              <div class="datee mx-1">
                <date-picker
                  range
                  append-to-body
                  lang="en"
                  value-type="YYYY-MM-DD"
                  format="YYYY-MM-DD"
                  placeholder="Filter by date"
                  :clearable="false"
                  @open="selectedDate = null"
                  @pick="pickDate($event)"
                  :disabled-date="disableDate"
                  range-separator=""
                  ref="datePick"
                  :class="{
                    'date-noDataWidth': !dateRange[0],
                    'date-dataWidth': !!dateRange[0],
                  }"
                  v-model="dateRangeLocal"
                  @change="dateChanged()"
                >
                  <i slot="icon-calendar" class="mdi mdi-calendar"> </i>
                </date-picker>
              </div>
              <div class="center-icon d-flex h-30">
                <div
                  class="date-close-style d-flex align-items-center mx-1"
                  v-if="dateRange && checkDate"
                  @click="resetDate()"
                >
                  <svg
                    style="cursor: pointer"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 0C4.02 0 0 4.02 0 9C0 13.98 4.02 18 9 18C13.98 18 18 13.98 18 9C18 4.02 13.98 0 9 0ZM13.58 12.04C14 12.46 14 13.14 13.58 13.56C13.36 13.78 13.1 13.88 12.82 13.88C12.54 13.88 12.26 13.78 12.06 13.56L9.06 10.56L6.04 13.56C5.82 13.78 5.56 13.88 5.28 13.88C5 13.88 4.72 13.78 4.52 13.56C4.1 13.14 4.1 12.46 4.52 12.04L7.54 9.02L4.52 6.02C4.1 5.6 4.1 4.92 4.52 4.5C4.94 4.08 5.62 4.08 6.04 4.5L9.06 7.52L12.08 4.5C12.5 4.08 13.18 4.08 13.6 4.5C14.02 4.92 14.02 5.6 13.6 6.02L10.58 9.04L13.58 12.04Z"
                      fill="#F46A6A"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <!-- end::Datepicker -->

          <!-- begin::Clear all -->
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
          <!-- end::Clear all -->
        </div>
        <DxDataGrid
          :ref="dataGridRef"
          :allow-column-reordering="true"
          :data-source="dataSource"
          :showBorders="false"
          :columnAutoWidth="true"
          :allowColumnResizing="true"
          :rowAlternationEnabled="false"
          :showColumnLines="true"
          @content-ready="onContentReady"
        >
          <DxScrolling mode="standard" :use-native="true" />

          <DxLoadPanel :enabled="true"> </DxLoadPanel>
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxColumnChooser mode="select" :enabled="true" />

          <DxColumn
            data-field="fullName"
            :allow-header-filtering="false"
            cell-template="fullName-cell"
            :allow-filtering="true"
            :filter-operations="allowedOperations"
          />
          <DxColumn
            data-field="userType"
            :allow-filtering="false"
            :allow-header-filtering="true"
          />
          <DxColumn
            data-field="signedIn"
            :allow-filtering="false"
            caption="Sign in Time"
            data-type="datetime"
            :customize-text="signedInOutTimeFormat"
          />
          <DxColumn
            data-field="signedOut"
            :allow-filtering="false"
            caption="Sign out Time"
            data-type="datetime"
            :customize-text="signedInOutTimeFormat"
          />
          <DxColumn data-field="duration" :allow-filtering="false" />
          <DxColumn
            data-field="site"
            :allow-filtering="false"
            :allow-header-filtering="true"
          />
          <DxColumn
            data-field="area"
            :allow-filtering="false"
            :allow-header-filtering="true"
          />
          <DxColumn
            data-field="signedInBy"
            :allow-filtering="false"
            caption="Signed in By"
          />
          <DxColumn
            data-field="signedInNotes"
            :allow-filtering="false"
            caption="Sign in Notes"
            css-class="max-width-style"
            cell-template="notes-cell"
          />
          <template #notes-cell="{ data }">
            <div style="white-space: normal; overflow-wrap: break-word;">
              <template v-if="data.value && !readMore[data.value]">
                {{ data.value.substring(0, 21) }}
              </template>

              <template v-if="readMore[data.value]">
                {{ data.value }}
              </template>

              <a
                class="read_more"
                style="cursor: pointer"
                v-if="
                  !readMore[data.value] && data.value && data.value.length >= 21
                "
                @click="showMore(data.value)"
                >Read More</a
              >
              <a
                class="read_more"
                style="cursor: pointer"
                v-if="readMore[data.value]"
                @click="showLess(data.value)"
                >Read Less</a
              >
            </div>
          </template>
          <DxColumn
            data-field="signedOutBy"
            :allow-filtering="false"
            caption="Signed out By"
          />
          <DxColumn
            data-field="signedOutNotes"
            :allow-filtering="false"
            caption="Sign out Notes"
            cell-template="sign-out-notes-cell"
          />
          <template #sign-out-notes-cell="{ data }">
            <div style="white-space: normal; overflow-wrap: break-word;">
              <template v-if="data.value && !readMore[data.value]">
                {{ data.value.substring(0, 21) }}
              </template>

              <template v-if="readMore[data.value]">
                {{ data.value }}
              </template>

              <a
                class="read_more"
                style="cursor: pointer"
                v-if="
                  !readMore[data.value] && data.value && data.value.length >= 21
                "
                @click="showMore(data.value)"
                >Read More</a
              >
              <a
                class="read_more"
                style="cursor: pointer"
                v-if="readMore[data.value]"
                @click="showLess(data.value)"
                >Read Less</a
              >
            </div>
          </template>
          <DxColumn
            data-field="company"
            :allow-filtering="true"
            :allow-header-filtering="true"
            :filter-operations="allowedOperations"
          />
          <DxColumn
            data-field="email"
            :allow-header-filtering="false"
            :allow-filtering="true"
            caption="Email Address"
            :filter-operations="allowedOperations"
          />
          <DxColumn
            data-field="phone"
            :allow-header-filtering="false"
            :allow-filtering="true"
            caption="Phone Number"
            :filter-operations="allowedOperations"
          />
          <DxColumn
            data-field="vehicleRegistration"
            :allow-filtering="true"
            :allow-header-filtering="true"
            :filter-operations="allowedOperations"
          />
          <DxColumn
            :allow-header-filtering="false"
            :allow-filtering="true"
            caption="RFID"
            :filter-operations="allowedOperations"
            :min-width="150"
            :allow-sorting="false"
            :calculate-cell-value="rfidStore"
            :customize-text="rfidCustomizeText"
          />

          <DxColumn
            data-field="id"
            :allow-header-filtering="false"
            :allow-filtering="true"
            :visible="false"
            caption="ID"
          />
          <DxSummary>
            <DxGroupItem
              column="duration_seconds"
              summary-type="sum"
              :customize-text="durationFormat"
            />
          </DxSummary>
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="autoExpandAll" />
          <DxPaging :page-size="10" />
          <DxSearchPanel :visible="false" />
          <DxPaging :page-size="5" />
          <DxPager
            :visible="true"
            :allowed-page-sizes="[5, 10, 25, 50, 100]"
            :display-mode="'full'"
            :show-page-size-selector="true"
            :show-info="true"
            :show-navigation-buttons="true"
          />
          <DxStateStoring
            :enabled="false"
            type="custom"
            :customLoad="customLoad"
            :customSave="customSave"
            storage-key="visitsSummaryGrid"
          />
          <template #fullName-cell="{ data }">
            <div class="bold-name">{{ data.value }}</div>
          </template>
        </DxDataGrid>
      </section>
    </div>
  </Layout>
</template>

<script>
import Layout from "../../layouts/main";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import { default as Button } from "devextreme-vue/button";
import PageHeader from "@/components/page-header";
import { rfidFormatterMixin } from "@/utils/mixins/rfidFormatterMixin";

import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxSearchPanel,
  DxHeaderFilter,
  DxColumnChooser,
  // DxItem,
  DxFilterRow,
  DxSummary,
  DxPaging,
  DxGroupItem,
  DxStateStoring,
  // DxToolbar,
  DxPager,
  DxLoadPanel,
  DxScrolling,
} from "devextreme-vue/data-grid";
import moment from "moment";
import { mapGetters, mapActions } from "vuex";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver-es";
import { exportDataGrid } from "devextreme/excel_exporter";
import "devextreme/data/odata/store";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";

const dataGridRef = "my-data-grid";
export default {
  title: "Visits Summary",
  mixins: [rfidFormatterMixin],
  components: {
    DxColumn,
    PageHeader,
    DxLoadPanel,
    Layout,
    Button,
    DxGroupPanel,
    DxGrouping,
    DxPaging,
    DxSearchPanel,
    DxSummary,
    DxHeaderFilter,
    DxColumnChooser,
    // DxItem,
    DxGroupItem,
    DxDataGrid,
    DxFilterRow,
    DxPager,
    DxStateStoring,
    // DxToolbar,
    DxDropDownButton,
    AlertFoundActiveSession,
    DxScrolling,
  },
  data() {
    return {
      userTimezone: moment.tz.guess(),
      title: "Visit Summary",
      buttonData: ["Excel", "CSV"],
      dataGridRef,
      autoExpandAll: false,
      loaded: false,
      readMore: {},
      dateRange: [
        moment(new Date().setHours(0, 0, 0, 0))
          .utc()
          .format("YYYY-MM-DD"),
        moment(new Date().setHours(23, 59, 59, 999))
          .utc()
          .format("YYYY-MM-DD"),
      ],
      dateRangeLocal: [
        moment
          .utc(new Date(Date.now()))
          .tz(moment.tz.guess())
          .format("YYYY-MM-DD"),
        moment
          .utc(new Date(Date.now()))
          .tz(moment.tz.guess())
          .format("YYYY-MM-DD"),
      ],
      multipleFilters: [
        {
          Date: {
            start: moment(new Date().setHours(23, 59, 59, 999))
              .utc()
              .format("YYYY-MM-DD"),
            end: moment(new Date().setHours(0, 0, 0, 0))
              .utc()
              .format("YYYY-MM-DD"),
          },
        },
      ],
      allowedOperations: ["contains"],
      showClearAll: false,
    };
  },
  mounted() {
    this.$store.dispatch(
      "visit/fetchVisitsSummary",
      { start_date: this.dateRange[0], end_date: this.dateRange[1] }
      // { root: true }
    );
  },
  computed: {
    ...mapGetters("visit", ["getVisitsSummary"]),
    ...mapGetters("grid", ["getTableHeaders"]),
    ...mapGetters("visit", ["getVisitsSummary"]),
    ...mapGetters("authfack", ["userDetails"]),
    dataGrid() {
      return this.$refs[this.dataGridRef].instance;
    },
    dataSource() {
      return this.getVisitsSummary;
    },
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
    checkDate() {
      if (
        this.dateRangeLocal.length > 0 &&
        this.dateRangeLocal[0] ==
          moment
            .utc(new Date(Date.now()))
            .tz(moment.tz.guess())
            .format("YYYY-MM-DD") &&
        this.dateRangeLocal[1] ==
          moment
            .utc(new Date(Date.now()))
            .tz(moment.tz.guess())
            .format("YYYY-MM-DD")
      )
        return false;
      return true;
    },
  },
  methods: {
    ...mapActions("grid", [
      "onTableHeader",
      "createTableHeaders",
      "updateTableHeaders",
    ]),
    rfidStore(e) {
      return e.rf_ids?.length ? this.rfidFormatter(e.rf_ids) : null;
    },
    rfidCustomizeText(cellInfo) {
      return cellInfo.value ?? " - ";
    },
    signedInOutTimeFormat(e) {
      if (moment(e.valueText).isValid()) {
        return moment
          .utc(e.valueText)
          .tz(this.userTimezone)
          .format("DD/MM/YYYY - hh:mm:ss A");
      }
      return e.valueText;
    },
    onContentReady(e) {
      // console.log(e);
      // detect group columns applied in columns
      let sortedExp = this.getSortedColumns();
      let filterExp = e.component.getCombinedFilter();
      if (filterExp || sortedExp) {
        this.showClearAll = true;
      } else {
        this.showClearAll = false;
      }
      let columns = e.component.getVisibleColumns();
      let groupingIsNotAppliedColumns = true;
      for (let i = 0; i < columns.length; i++) {
        if (columns[i].groupIndex !== undefined) {
          groupingIsNotAppliedColumns = false;
          break;
        }
      }
      //Add class to row
      if (!groupingIsNotAppliedColumns) {
        const rows = document.getElementsByClassName(
          "dx-row dx-column-lines dx-group-row"
        );
        for (let item of rows) {
          item.classList.add("custom-row-selector");
          // item.setAttribute("style", "color:brown !important");
        }
      }
      //Set placeholder for 'search' input on grid
      let el = e.element.querySelectorAll(".dx-texteditor-input");
      el.forEach((filterInput) => {
        filterInput.placeholder = "Search";
        filterInput.style.marginTop = "6px";
      });
    },
    getSortedColumns() {
      let allColumns = Array.from(
        Array(this.dataGrid.columnCount()).keys()
      ).map((index) => this.dataGrid.columnOption(index));
      allColumns = allColumns.find((col) => col.sortIndex != null);
      return allColumns;
    },
    pickDate(e) {
      this.selectedDate = e;
    },
    disableDate(date) {
      return this.selectedDate
        ? date > new Date(this.selectedDate).getTime() + 7.884e9 ||
            date < new Date(this.selectedDate).getTime() - 7.884e9
        : false; // 3 months in milliseconds
    },
    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
      this.resetDate();
    },
    positionColumnChooser() {
      const columnChooserView = this.dataGrid.getView("columnChooserView");

      if (!columnChooserView._popupContainer) {
        columnChooserView._initializePopupContainer();
        columnChooserView.render();
      }

      columnChooserView._popupContainer.option("position", {
        of: this.dataGrid.element(),
        my: "left top",
        at: "left top",
        offset: "0 10",
      });
    },
    onItemClick(e) {
      if (e.itemData == "Excel") this.exportXLSX();
      else if (e.itemData == "CSV") this.exportCSV();
      // else if (e.itemData == "PDF") this.exportPDF();
    },
    exportXLSX() {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Main sheet");
      exportDataGrid({
        component: this.dataGrid,
        worksheet,
        autoFilterEnabled: true,
        // topLeftCell: { row: 2, column: 2 },
        customizeCell: ({ gridCell, excelCell }) => {
          if (gridCell.rowType === "data") {
            if (gridCell.column.dataField === "Image" && gridCell.value) {
              excelCell.value = undefined;
              const image = workbook.addImage({
                base64: gridCell.value,
                extension: "png",
              });
              worksheet.getRow(excelCell.row).height = 90;
              worksheet.addImage(image, {
                tl: { col: excelCell.col - 1, row: excelCell.row - 1 },
                br: { col: excelCell.col, row: excelCell.row },
              });
            }
          }
        },
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            "Visits Summary.xlsx"
          );
          this.isExport = false;
        });
      });
    },
    exportCSV() {
      this.dataGrid.beginUpdate();
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Main sheet");

      exportDataGrid({
        component: this.dataGrid,
        worksheet: worksheet,
      }).then(() => {
        workbook.csv.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            "Visits Summary.csv"
          );
          this.dataGrid.endUpdate();
        });
      });
    },
    resetDate() {
      this.dateRange = [
        moment(new Date().setHours(0, 0, 0, 0))
          .utc()
          .format("YYYY-MM-DD"),
        moment(new Date().setHours(23, 59, 59, 999))
          .utc()
          .format("YYYY-MM-DD"),
      ];
      this.dateRangeLocal = [
        moment
          .utc(new Date(Date.now()))
          .tz(moment.tz.guess())
          .format("YYYY-MM-DD"),
        moment
          .utc(new Date(Date.now()))
          .tz(moment.tz.guess())
          .format("YYYY-MM-DD"),
      ];
      this.dateChanged();
    },
    dateChanged() {
      if (this.dateRangeLocal[0])
        this.dateRange[0] = moment(new Date(this.dateRangeLocal[0]))
          .utc()
          .format("YYYY-MM-DD");
      if (this.dateRangeLocal[1])
        this.dateRange[1] = moment(new Date(this.dateRangeLocal[1]))
          .utc()
          .format("YYYY-MM-DD");
      if (this.dateRangeLocal.length == 0 || !this.dateRangeLocal[0]) {
        (this.dateRangeLocal = [
          moment
            .utc(new Date(Date.now()))
            .tz(moment.tz.guess())
            .format("YYYY-MM-DD"),
          moment
            .utc(new Date(Date.now()))
            .tz(moment.tz.guess())
            .format("YYYY-MM-DD"),
        ]),
          (this.dateRange = [
            moment(new Date().setHours(0, 0, 0, 0))
              .utc()
              .format("YYYY-MM-DD"),
            moment(new Date().setHours(23, 59, 59, 999))
              .utc()
              .format("YYYY-MM-DD"),
          ]);
      }
      this.$store.dispatch(
        "visit/fetchVisitsSummary",
        { start_date: this.dateRange[0], end_date: this.dateRange[1] },
        { root: true }
      );
    },

    durationFormat(e) {
      // const listGroupedColumns = [];
      // for (let i = 0; i < this.dataGrid.option("columns").length; i++) {
      //   const groupedColum = this.dataGrid.columnOption(
      //     "groupIndex:" + i.toString()
      //   );
      //   if (groupedColum) {
      //     listGroupedColumns.push(groupedColum.dataField.toLowerCase());
      //   }
      // }
      // if (
      //   listGroupedColumns.length == 1 &&
      //   listGroupedColumns[0] == "fullname"
      // ) {
      const sec = parseInt(e.value, 10); // convert value to number if it's string
      let hours = Math.floor(sec / 3600); // get hours
      let minutes = Math.floor((sec - hours * 3600) / 60); // get minutes
      let seconds = sec - hours * 3600 - minutes * 60; //  get seconds
      hours = hours == 0 ? "" : hours + "h ";
      minutes = minutes == 0 ? "" : minutes + "m ";
      seconds = seconds == 0 ? "" : seconds + "s";
      return `Total duration : ${hours} ${minutes} ${seconds} `; // Return is HH : MM : SS
      // }
      // return '';
    },
    async customLoad() {
      if (this.userEmail !== "lt_techteam@visipoint.com") {
        await this.onTableHeader({
          url: "/reporting/visit_summary",
        });
        let value = this.getTableHeaders;

        if (value) {
          value.pageIndex = 0;
          value.pageSize = 5;
        }
        this.loaded = true;
        return value;
      }
      this.loaded = true;
    },

    customSave(gridState) {
      if (this.userEmail !== "lt_techteam@visipoint.com") {
        gridState.pageIndex = 0;
        gridState.pageSize = 5;

        let value = JSON.stringify(gridState);
        value = value.replace(',"selectedRowKeys":[]', "");

        if (this.loaded && !this.getTableHeaders) {
          this.createTableHeaders({
            url: "/reporting/visit_summary",
            headers: value,
            filters: "[]",
          });
        } else if (
          this.loaded &&
          value != JSON.stringify(this.getTableHeaders)
        ) {
          this.updateTableHeaders({
            url: "/reporting/visit_summary",
            headers: value,
            filters: "[]",
          });
        }
      }
    },
    showMore(id) {
      this.$set(this.readMore, id, true);
    },
    showLess(id) {
      this.$set(this.readMore, id, false);
    },
  },
};
</script>
<style lang="scss" scoped>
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
</style>
<style lang="scss">
.max-width-style {
  max-width: 350px;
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
  line-height: 23.5px;
  text-decoration-line: underline !important;
  color: #2680eb;
}
section#visits-summary-grid {
  td.dx-group-cell {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700 !important;
    font-size: 16px !important;
    line-height: 19px !important;

    color: #495057 !important;
  }
  .dx-widget.dx-datagrid-pager.dx-pager {
    padding: 13px 40px !important;
  }
  .dx-toolbar-after {
    display: none;
  }
  .dx-datagrid .dx-sort-down::before {
    content: "\f052";
    color: #939393;
    font-size: 16px;
    font-weight: 700;
  }
  .dx-datagrid .dx-header-filter::before {
    content: "\f050";
    color: #939393;
    font-weight: 700;
  }
  .dx-editor-cell .dx-texteditor .dx-texteditor-input {
    height: 37px !important;
  }
  .dx-datagrid-group-opened::before {
    content: "\f016";
    color: #636161;
    font-size: 16px;
    font-weight: 700;
  }
  .dx-datagrid .dx-sort-up::before {
    font-family: DXIcons, sans-serif;
    color: #939393;
    font-size: 16px !important;
    font-weight: 700 !important;
  }
  .dx-datagrid-content
    .dx-datagrid-table
    [class*="column"]
    + [class*="column"]:last-child {
    height: 37px;
  }
  tr.dx-data-row.dx-row-lines {
    height: 66px !important;
  }
  .custom-row-style {
    background: #ffffff;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    color: #495057;
    .bold-name.dx-template-wrapper {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
      text-decoration-line: none;
      color: #495057 !important;
    }
  }

  tr.dx-row.dx-data-row.dx-row-lines.dx-column-lines {
    height: 59px !important;
  }
  .dx-datagrid-rowsview .dx-row.dx-group-row {
    font-family: "Lato" !important;
    font-style: normal !important;
    font-weight: 700 !important;
    font-size: 16px !important;
    line-height: 19px !important;

    color: #495057 !important;
  }
  td.dx-cell-focus-disabled.dx-master-detail-cell {
    background: white !important;
    padding-left: 0 !important;
  }
  tr.dx-data-row.dx-row-lines.dx-column-lines {
    height: 59px !important;
  }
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

  .dx-toolbar-items-container {
    height: 75px !important;
    background: #ffffff;
    display: flex;
  }
  .dx-datagrid-header-panel {
    padding: 0px !important;
    // border-top: solid  #F2F2F2 2px;
    border-bottom: solid #f2f2f2 2px;
    height: 76px !important;
    display: flex;
    align-items: center;
    // margin: left 32px!important;
    .dx-datagrid-group-panel .dx-group-panel-message {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      color: #939393;
      // margin-left:32px;
    }
    .dx-item-content.dx-toolbar-item-content {
      margin-left: 32px;
    }
    .dx-datagrid-group-panel .dx-group-panel-item {
      margin-right: 10px;
      color: #939393;
      font-weight: 400;
      font-size: 14px;
      border: solid 2px #f2f2f2;
      line-height: 17px;
      background: #ffffff;
      border-radius: 8px;
      padding: 14px 16px;
      height: 46px;
      min-width: 110px;
    }
  }

  .filter-input {
    justify-items: center;
    align-items: center;
  }

  .datepicker-background {
    background: #ffffff;
    border-radius: 8px 8px 0px 0px;
    // margin-bottom: 2px;
    border-bottom: solid #f2f2f2 2px;
    height: 75px;
    align-items: center;
  }

  .dashboard-gridd {
    @media only screen and (max-width: 700px) {
      font-size: 0.6rem !important;
    }
  }
  .dashboard-gridd {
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
}
.datee {
  margin-right: 30px !important;
  .date-noDataWidth {
    .mx-input {
      width: 134px !important;
      padding: 0 6px;
    }
  }
  .date-dataWidth {
    .mx-input {
      width: 226px !important;
    }
  }
  .mx-datepicker {
    .mx-icon-calendar {
      color: #ffffff !important;
    }
    .mdi {
      color: #ffffff !important;
    }
    .mx-input::placeholder {
      color: #ffffff !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
    }
    .mx-input {
      height: 27px !important ;
      top: 34.11% !important;
      bottom: 62.89% !important;
      // padding: 0 5px !important;
      background: #2680eb !important;
      border-color: #2680eb !important;
      border-radius: 4px !important;
      color: #ffffff !important;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
    }
  }
}

[aria-label="Column RFID"] {
  .dx-sort.dx-sort-up,
  .dx-sort.dx-sort-down {
    display: none !important;
  }
}
</style>
