<template>
  <div>
    <!-- <PageHeader title="Kiosk Logs"> </PageHeader> -->
    <div class="modal-toptitle">
      <h4 class="modal-title">
        Preview Logs ({{ kiosk_name ? kiosk_name : "Kiosk" }})
      </h4>

      <svg
        style="margin-right: 26px; float: right; margin-top: -26px"
        @click="hideModal('kioskLogs_')"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z"
          fill="#F46A6A"
        />
      </svg>
    </div>

    <section id="kioskGrid">
      <DxDataGrid
        id="kioskLogGridContainer"
        key-expr="id"
        :ref="kioskLogGridRef"
        :data-source="dataSource"
        :show-borders="false"
        :remote-operations="false"
        :showColumnLines="true"
        :showRowLines="true"
        :columnAutoWidth="true"
        :customizeExportData="customizeColumns"
        :allowColumnReordering="true"
        :allowColumnResizing="true"
        :rowAlternationEnabled="false"
        :repaint-changes-only="true"
        :two-way-binding-enabled="true"
        @editor-preparing="onEditorPreparing($event)"
      >
        <DxScrolling mode="standard" :use-native="true" />
        <DxLoadPanel :enabled="true"> </DxLoadPanel>

        <!-- start:: ID -->
        <!-- <DxColumn
          :width="140"
          caption="ID"
          data-field="id"
          alignment="center"
        /> -->
        <!-- end:: ID -->

        <!-- start:: Kiosk Name -->
        <DxColumn caption="Kiosk Name" data-field="kiosk_name" />
        <!-- end:: Kiosk Name -->

        <!-- start:: Requested by -->
        <DxColumn caption="Requested By" data-field="user_name" />
        <!-- end:: Requested by -->

        <!-- start:: Date -->
        <DxColumn
          caption="Date"
          data-field="created_at"
          :calculate-cell-value="formatDate"
        />
        <!-- end:: Date -->

        <!-- start:: Type -->
        <DxColumn data-field="type" :calculate-cell-value="typeCustomizeText" />
        <!-- end:: Type -->

        <!-- start:: Status -->
        <DxColumn
          data-field="status"
          :customize-text="statusCustomizeText"
          cell-template="status-cell"
        />

        <template #status-cell="{data}">
          <span
            :class="{
              'success-style': data.data.status == 'succeeded',
              'failed-style': data.data.status == 'failed',
              'other-status-style':
                data.data.status != 'failed' && data.data.status != 'succeeded',
            }"
          >
            {{
              data.data.status.charAt(0).toUpperCase() +
                data.data.status.slice(1)
            }}
          </span>
        </template>
        <!-- end:: Status -->

        <!-- start:: Reason of failure -->
        <DxColumn
          data-field="reason_of_failure"
          :allow-header-filtering="true"
          :allow-filtering="false"
          :calculate-cell-value="displayNA"
        >
          <DxHeaderFilter :data-source="rofHeaderFilterDataSrouce" />
        </DxColumn>
        <!-- end:: Reason of failure -->

        <!-- start:: Action -->
        <DxColumn
          :min-width="150"
          alignment="center"
          css-class=""
          caption="Actions"
          :width="200"
          :allow-filtering="false"
          :allow-exporting="true"
          :allow-editing="false"
          data-field="downloadable_file"
          :visible="true"
          cell-template="action-cell"
          :show-in-column-chooser="false"
        />
        <template #action-cell="{ data }">
          <a
            v-if="
              data.data.downloadable_file &&
                (data.data.type == 'remote_show_screens' ||
                  data.data.type == 'manual_pull_database' ||
                  data.data.type == 'kiosk_logging')
            "
            :href="`${data.data.downloadable_file}`"
            target="_blank"
            download
            class="download-export-btn"
            >Download</a
          >
          <template v-else>-</template>
        </template>
        <!-- end:: Action -->

        <!-- start:: Grid filters -->
        <DxFilterRow :visible="true" :allow-header-filtering="true" />
        <DxHeaderFilter :visible="true" />
        <!-- end:: Grid filters -->

        <!-- start:: Toolbar -->
        <DxToolbar>
          <!-- <DxItem name="groupPanel"/> -->
          <DxItem location="before" template="columnButtonTemplate" />
          <DxItem template="exportButtonTemplate" location="before" />
          <DxItem template="clearAllTemplate" location="before" />
        </DxToolbar>

        <!-- start::Toolbar templates -->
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
            @click="dataGrid.showColumnChooser(), positionColumnChooser()"
          >
            <span class="custom-text">Columns </span>

            <span class="custom-icon">
              <b-icon icon="caret-down-fill"></b-icon>
            </span>
          </button>
        </template>

        <template #clearAllTemplate>
          <div class="clear-cols">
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

        <!-- start::Toolbar templates -->

        <!-- end:: Toolbar -->

        <!-- start:: Pager -->
        <DxPager
          :visible="true"
          :allowed-page-sizes="pageSizes"
          :show-page-size-selector="true"
          :show-navigation-buttons="true"
          :display-mode="'full'"
          :show-info="true"
        />
        <!-- end:: Pager -->

        <!-- start::Column Chooser -->
        <DxColumnChooser :enabled="true" mode="select" />
        <!-- start::Column Chooser -->

        <DxSearchPanel :visible="false" />

        <!-- start:: Pager -->
        <DxPaging :page-size="5" />
        <!-- end:: Pager -->
      </DxDataGrid>
    </section>
  </div>
</template>
<script>
import {
  DxDataGrid,
  DxPager,
  DxPaging,
  DxColumn,
  DxSearchPanel,
  DxItem,
  DxToolbar,
  DxColumnChooser,
  DxHeaderFilter,
  DxFilterRow,
  DxLoadPanel,
  DxScrolling,
} from "devextreme-vue/data-grid";
import moment from "moment";
// import Layout from "../../../layouts/main";
// import PageHeader from "@/components/page-header";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver-es";
import { exportDataGrid } from "devextreme/excel_exporter";
import { exportDataGrid as pdfExporter } from "devextreme/pdf_exporter";
import "jspdf-autotable";
import { mapGetters, mapActions } from "vuex";
import { jsPDF } from "jspdf";
import { default as Button } from "devextreme-vue/button";

const kioskLogGridRef = "kioskLogGridContainer";

export default {
  title: "Kiosk Logs",
  components: {
    DxDataGrid,
    DxColumn,
    DxPager,
    DxPaging,
    DxSearchPanel,
    // Layout,
    // PageHeader,
    DxDropDownButton,
    DxToolbar,
    DxItem,
    DxColumnChooser,
    DxFilterRow,
    DxHeaderFilter,
    DxLoadPanel,
    Button,
    DxScrolling,
  },
  data() {
    return {
      rofHeaderFilterDataSrouce: [],
      pageSizes: [5, 10, 50],
      buttonData: ["Excel", "CSV", "PDF"],
      kioskLogGridRef,
      requestTypesMapper: {
        update_app: "Update App",
        push_restart: "Restart Kiosk",
        restart_app: "Restart App",
        kiosk_logging: "Get Logs",
        force_resync_with_logs: "Preview Logs",
        remote_show_screens: "Screenshot",
        manual_pull_database: "Get Database",
        open_door: "Open Door",
        refresh_face_library: "Refresh Face Library",
      },
    };
  },
  props: ["kiosk_mac_address", "id", "kiosk_name"],
  methods: {
    ...mapActions("daemon", [
      "fetchRequestLogs",
      "fetchKioskRequestLogs",
      "clearRequestLogs",
    ]),
    hideModal(id) {
      console.log("hifemodal");
      this.$bvModal.hide(id + "" + this.id);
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
        offset: "0 50",
      });
    },
    onItemClick(e) {
      if (e.itemData == "Excel") this.exportXLSX();
      else if (e.itemData == "CSV") this.exportCSV();
      else if (e.itemData == "PDF") this.exportPDF();
    },
    exportXLSX() {
      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Main sheet");
      exportDataGrid({
        component: this.dataGrid,
        worksheet,
        autoFilterEnabled: true,
      }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            "Kiosk Logs.xlsx"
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
            "Kiosk Logs.csv"
          );
          this.dataGrid.endUpdate();
        });
      });
    },
    exportPDF() {
      const doc = new jsPDF("landscape");
      pdfExporter({
        jsPDFDocument: doc,
        component: this.dataGrid,
      }).then(() => {
        doc.save("Kiosk Logs.pdf");
      });
    },
    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
    },
    customizeColumns(columns) {
      columns.forEach((col) => {
        if (col.caption == "Actions") {
          col.width = 200;
          col.visibleWidth = 100;
          console.log(col);
        }
      });
    },
    onEditorPreparing(e) {
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
    },
    formatDate(e) {
      return moment(e.updated_at).format("DD/MM/yyyy");
    },
    statusCustomizeText(e) {
      return e.valueText.charAt(0).toUpperCase() + e.valueText.slice(1);
    },
    typeCustomizeText(e) {
      return this.requestTypesMapper[e.type];
    },
    displayNA(e) {
      return e.reason_of_failure ? e.reason_of_failure : "-";
    },
  },
  async mounted() {
    await this.fetchKioskRequestLogs(this.kiosk_mac_address);
    //Assign rofHeaderFilterDataSrouce with header values to avoid
    //blanks from showing in header filter
    this.dataSource.forEach((log) => {
      const reasonOfFailure = log.reason_of_failure;
      const isFound = this.rofHeaderFilterDataSrouce.find(
        (elem) => elem.value == reasonOfFailure
      );
      if (!isFound && reasonOfFailure) {
        this.rofHeaderFilterDataSrouce.push({
          value: reasonOfFailure,
          text: reasonOfFailure,
        });
      }
    });
  },
  computed: {
    ...mapGetters("daemon", ["getRequestLogs", "getLoading"]),

    dataSource() {
      return this.getRequestLogs;
    },
    dataGrid() {
      return this.$refs[this.kioskLogGridRef].instance;
    },
    loading() {
      return this.getLoading;
    },
  },
  watch: {
    loading(status) {
      if (status) {
        this.dataGrid.beginCustomLoading();
      } else {
        this.dataGrid.endCustomLoading();
      }
    },
  },
  beforeDestroy() {
    this.clearRequestLogs();
  },
};
</script>

<style lang="scss">
div[id*="kioskLogs_"] {
  div[class*="modal-content"] {
    div[class*="modal-body"] {
      padding: 0px !important;
      .modal-toptitle {
        width: 100%;

        margin-top: 26px;
        margin-bottom: 45px;
      }
      h4.modal-title {
        font-family: "Lato";
        font-style: normal;
        font-weight: 700;
        font-size: 20px;
        line-height: 20px;
        text-align: center;

        color: #000000;
      }
      section#kioskGrid {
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
        // .dx-datagrid-content
        //   .dx-datagrid-table
        //   [class*="column"]
        //   + [class*="column"]:last-child {
        //   height: 37px;
        // }
        // .dx-datagrid-header-panel{
        //   padding:0px!important;
        // }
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
            font-weight: 700 !important;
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
      }

      .action-button {
        background: #103f5e !important;
        color: white;
        border-radius: 21px;
        width: 109px;
        height: 27px;
        display: flex;
        align-items: center;
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 19px;
        pointer-events: none;
      }

      .success-style {
        color: #34c38f;
        font-weight: 700;
        font-size: 16px !important;
        line-height: 19px !important;
      }

      .failed-style {
        color: #f46a6a;
        font-weight: 700;
        font-size: 16px !important;
        line-height: 19px !important;
      }

      .other-status-style {
        color: #ffa500;
        font-weight: 700;
        font-size: 16px !important;
        line-height: 19px !important;
      }
      .dx-widget.dx-button.dx-button-mode-outlined.dx-button-danger.dx-button-has-text.clear-CustomColums {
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
    }
  }
}
</style>
