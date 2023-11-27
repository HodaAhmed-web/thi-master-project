<script>
import Vue from "vue";
import { mapActions, mapGetters } from "vuex";
import moment from "moment";
import Layout from "../../layouts/main";
import PageHeader from "@/components/page-header";
import UserCheckinAction from "@/components/sharedCells/userAction/UserCheckinAction";
import ExportProgress from "@/components/grid/ExportProgress";
// import DataTable from "@/components/grid/DataTable";
// custom cells
// import StatusCell from "@/components/sharedCells/StatusCell";
import CompliancesCell from "@/components/dashboard/CompliancesCell";
import Compliances from "@/components/dashboard/Compliances";
import ComplianceFillIn from "@/components/dashboard/complianceFillIn";
import ActionCell from "@/components/dashboard/ActionCell";
import Actions from "@/components/dashboard/ActionsForDailyLog";
import ImageCell from "@/components/sharedCells/ImageCell";
import Modal from "@/components/modal/Modal";
// import FilterInput from "@/components/sharedCells/FilterInput";
import { dashboardColumns } from "@/utils/dataSource";
import ColumnsSwitcher from "@/components/sharedCells/ColumnsSwitcher";
import { exportExel } from "@/utils/mixins/exportMixin";
import store from "@/state/store";
import VaccineDetails from "@/components/users/VaccineDetails";
// import { DxScrollView } from "devextreme-vue/scroll-view";

import { default as Button } from "devextreme-vue/button";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
import MassactionIndex from "../dailylogUsersMassaction/MassactionIndex.vue";
import AttendanceModeDeniedAccess from "@/components/sharedCells/userAction/AttendanceModeDeniedAccess.vue";
// import UnpermittedAllUsers from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedAllUsers.vue";
// import UnpermittedUsers from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedUsers.vue";

import UnpermittedAllAttendanceMode from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedAllUsers/AttendanceMode.vue";
import UnpermittedAllExpected from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedAllUsers/Expected.vue";
import UnpermittedAllExpectedNotToday from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedAllUsers/ExpectedNotToday.vue";
import UnpermittedAllHost from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedAllUsers/Host.vue";
import UnpermittedAttendanceMode from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedSomeUsers/AttendanceMode.vue";
import UnpermittedExpected from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedSomeUsers/Expected.vue";
import UnpermittedExpectedNotToday from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedSomeUsers/ExpectedNotToday.vue";
import UnpermittedHost from "@/router/views/dailylogUsersMassaction/modals/acl/UnpermittedSomeUsers/Host.vue";

// import DxValidator, {
//     DxCustomRule
// } from 'devextreme-vue/validator';
import DxDataGrid, {
  DxRequiredRule,
  DxStringLengthRule,
  // DxEmailRule,
  // DxValidator,
  DxPatternRule,
  DxCustomRule,
  // DxCompareRule,
  DxColumn,
  DxLookup,
  DxFilterRow,
  DxHeaderFilter,
  // DxSearchPanel,
  DxColumnChooser,
  // DxGrouping,
  // DxGroupPanel,
  DxExport,
  DxPaging,
  DxPager,
  DxEditing,
  DxStateStoring,
  DxScrolling,
  // DxButton,
  DxSelection,
  DxToolbar,
  DxItem,
  DxMasterDetail,
} from "devextreme-vue/data-grid";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { exportDataGrid } from "devextreme/excel_exporter";
import CustomStore from "devextreme/data/custom_store";
import { Workbook } from "exceljs";
import saveAs from "file-saver";
// import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
const dataGridRef = "dataGrid";
const subGridRef = "dataGrid";
// let selectAllCheckBox;
// let checkBoxUpdating = false;
import "whatwg-fetch";
import { countryCodes } from "./codes";
import Api from "../../../services/Api";
import { deletedUserMixin } from "@/utils/mixins/deletedUserMixin";
import { rfidFormatterMixin } from "@/utils/mixins/rfidFormatterMixin";

function isNotEmpty(value) {
  return value !== undefined && value !== null && value !== "";
}

export default {
  title: "Dashboard",
  props: [
    "iconAction",
    "rows",
    "columns",
    "xlsxName",
    "getDataAction",
    "loading",
    "hasCheckbox",
    "hasBEpagination",
    "hasBEfiltering",
    "hasBEsorting",
    "hasDetails",
    "gridSettings",
    "hasHeaderCheckable",
    "isRowCheckable",
    "detailKeyId",
    "columnsList",
    "hasCustomDetails",
    "isHoverable",
    "isSelectable",
    "selectable",
    "displayTempretureSettings",
    "hasBEexport",
    "recordsCount",
    "mobileView",
    "gridName",
    "hasDocuments",
    "vaccineColumn",
  ],
  mixins: [exportExel, rfidFormatterMixin, deletedUserMixin],
  components: {
    MassactionIndex,
    Layout,
    PageHeader,
    UserCheckinAction,
    Modal,
    ExportProgress,
    // DataTable,
    // StatusCell,
    // DxScrollView,
    DxScrolling,
    ActionCell,
    Actions,
    ImageCell,
    // FilterInput,
    ColumnsSwitcher,
    // Temperature,
    Compliances,
    CompliancesCell,
    ComplianceFillIn,
    VaccineDetails,
    DxDataGrid,
    DxColumn,
    DxRequiredRule,
    DxStringLengthRule,
    // DxEmailRule,
    // DxValidator,
    DxPatternRule,
    DxCustomRule,
    // DxCompareRule,
    DxLookup,
    DxFilterRow,
    DxHeaderFilter,
    // DxSearchPanel,
    DxColumnChooser,
    // DxGrouping,
    // DxGroupPanel,
    DxExport,
    DxPaging,
    DxPager,
    DxEditing,
    DxStateStoring,
    DxSelection,
    DxToolbar,
    DxItem,
    // DxButton,
    Button,
    DxDropDownButton,
    DxMasterDetail,
    AlertFoundActiveSession,
    AttendanceModeDeniedAccess,
    // UnpermittedAllUsers,
    // UnpermittedUsers
    UnpermittedAllAttendanceMode,
    UnpermittedAllExpected,
    UnpermittedAllExpectedNotToday,
    UnpermittedAllHost,
    UnpermittedAttendanceMode,
    UnpermittedExpected,
    UnpermittedExpectedNotToday,
    UnpermittedHost,
  },
  data() {
    return {
      focusedComponent: null,
      editingVisitId: null,
      commonActions: [],
      selectedRows: [],
      previousSelectedRowKeys: [],
      isSelectAllClicked: false,
      selectedRowKeys: [],
      noOfSelectedRows: 0,
      isSelectionMode: false,
      selectedRowsData: [],
      userRole: "",
      showUserData: true,
      modalLoading: null,
      firstName: "",
      lastName: "",
      visitRejected: false,
      visitApproved: false,
      scan_time: null,
      rejectionReason: null,
      action_by: null,
      userTypeId: "",
      id: "",
      areaId: "",
      visitId: null,
      manageVisit: null,
      isEditVisit: null,
      fullName: "",
      dateValue: null,
      timeValue: null,
      offset: null,
      daysDiff: null,
      preRegTimeZone: null,
      dateValidation: false,
      timeValidation: false,
      checkValidation: false,
      changeVisitReason: "",
      isLoading: false,
      visitModalTitle: "",
      visitData: null,
      isExport: false,
      checkInStatus: "",
      checkInData: "",
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      max: 255,
      open: false,
      countryCodes,
      dateRange: [
        moment(new Date().setHours(0, 0, 0, 0))
          .utc()
          .format("YYYY-MM-DD HH:mm:ss"),
        moment(new Date().setHours(23, 59, 59, 999))
          .utc()
          .format("YYYY-MM-DD HH:mm:ss"),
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
      resetPhone(rowData, value) {
        rowData.Phone = "";
        this.defaultSetCellValue(rowData, value);
      },
      finalParams: {},
      title: this.$t("Dashboard"),
      visitNotes: "",
      visitNotesCopy: "",
      isDisabled: false,
      pageInit: true,
      visitNotesAdded: "",
      editedUser: null,
      isEdit: false,
      isWalkinUser: false,
      isSystemUser: false,
      phone: "",
      // hasEmail: false,
      // hasPhone: false,
      visit_id: "",
      isServerSideExport: false,
      finalFilterObject: {},
      showAttendanceCodeColumn: false,
      showReasonColumn: false,
      multipleFilters: [
        {
          Date: {
            start: moment(new Date().setHours(23, 59, 59, 999))
              .utc()
              .format("YYYY-MM-DD HH:mm:ss"),
            end: moment(new Date().setHours(0, 0, 0, 0))
              .utc()
              .format("YYYY-MM-DD HH:mm:ss"),
          },
        },
      ],
      sortObject: {},
      totalCount: "",
      dataStore: new CustomStore({
        // key: 'id',
        key: ["visit_id", "user_id"],
        load: (loadOptions) => {
          let params = "?";
          let filterQuery = "";
          let sortObject = { sortField: null, sortOrder: "" };
          [
            "skip",
            "take",
            "requireTotalCount",
            "requireGroupCount",
            "sort",
            "filter",
            "totalSummary",
            "group",
            "groupSummary",
          ].forEach((i) => {
            if (i in loadOptions && isNotEmpty(loadOptions[i])) {
              params += `${i}=${JSON.stringify(loadOptions[i])}&`;
              if (i == "filter")
                filterQuery += `${JSON.stringify(loadOptions[i])}`;
              if (i == "sort") {
                sortObject.sortField = loadOptions[i][0].selector;
                sortObject.sortOrder = loadOptions[i][0].desc ? "desc" : "asc";
              }
            }
          });
          this.resetDashboardData();
          // params.slice(0, -1);
          params = params.slice(0, -1);
          let filters;
          let finalFilterObject = {};
          this.multipleFilters = this.dateRange[0]
            ? [
                {
                  Date: {
                    start: this.dateRange[0],
                    end: this.dateRange[1],
                  },
                },
              ]
            : [];
          if (filterQuery) filters = JSON.parse(filterQuery);
          if (filters) console.log("filters", filters);
          if (filters && typeof filters[0] === "string") {
            if (filters[0] == "!") {
              console.log("not");
              if (typeof filters[1] === "object") {
                const excludeIds = [];
                const columnHeader =
                  typeof filters[1][0] === "object"
                    ? filters[1][0][0] + "HeaderFilter"
                    : filters[1][0] + "HeaderFilter";
                const columnHeaderFilter =
                  columnHeader.charAt(0).toLowerCase() + columnHeader.slice(1);
                console.log(columnHeader); // name of column filter
                if (typeof filters[1][0] === "object") {
                  console.log("obj");
                  filters[1].map((item) => {
                    if (typeof item === "object") {
                      console.log("item", item[2][0]);
                      excludeIds.push(item[2][0]);
                    }
                  });
                } else {
                  console.log("else");
                  // filters[1].map(item => {
                  // if (typeof item === "object") {
                  console.log("item", filters[1][2][0]);
                  excludeIds.push(filters[1][2][0]);
                  // }
                  // });
                }
                console.log(this[columnHeaderFilter]);
                const arr = this[columnHeaderFilter].filter(
                  (el) => !excludeIds.includes(el.value[2][0])
                );
                console.log("arr", arr, excludeIds);
                if (typeof filters[1][0] === "object") {
                  finalFilterObject[filters[1][0][0]] = arr.map((item) => {
                    return item.value[2][0];
                  });
                } else {
                  finalFilterObject[filters[1][0]] = arr.map((item) => {
                    return item.value[2][0];
                  });
                }
                console.log("finalFilterObject", finalFilterObject);
                if (this.multipleFilters.length > 0) {
                  this.multipleFilters.push(finalFilterObject);
                }
              }
            } else {
              finalFilterObject[filters[0]] =
                filters[1] === "contains" || filters[1] === "="
                  ? filters[2]
                  : filters[2];
            }
            if (this.multipleFilters.length > 0) {
              this.multipleFilters.push(finalFilterObject);
            }
          } else {
            // const isOr = filters[1] === 'or';
            // const isAnd = filters[1] === 'and';
            if (filters)
              for (const filter of filters) {
                // console.log('filter', filter);
                // not filter
                if (filter[0] == "!") {
                  // console.log('multiple filters not');
                  if (typeof filter[1] === "object") {
                    const excludeIds = [];
                    const columnHeader =
                      typeof filter[1][0] === "object"
                        ? filter[1][0][0] + "HeaderFilter"
                        : filter[1][0] + "HeaderFilter";
                    const columnHeaderFilter =
                      columnHeader.charAt(0).toLowerCase() +
                      columnHeader.slice(1);
                    // console.log(columnHeader); // name of column filter
                    if (typeof filter[1][0] === "object") {
                      // console.log('obj');
                      filter[1].map((item) => {
                        if (typeof item === "object") {
                          // console.log('item', item[2][0]);
                          excludeIds.push(item[2][0]);
                        }
                      });
                    } else {
                      // console.log('else');
                      // filters[1].map(item => {
                      // if (typeof item === "object") {
                      // console.log('item', filter[1][2][0]);
                      excludeIds.push(filter[1][2][0]);
                      // }
                      // });
                    }
                    // console.log(this[columnHeaderFilter]);
                    const arr = this[columnHeaderFilter].filter(
                      (el) => !excludeIds.includes(el.value[2][0])
                    );
                    // console.log('arr', arr, excludeIds);
                    if (typeof filter[1][0] === "object") {
                      finalFilterObject[filter[1][0][0]] = arr.map((item) => {
                        return item.value[2][0];
                      });
                    } else {
                      finalFilterObject[filter[1][0]] = arr.map((item) => {
                        return item.value[2][0];
                      });
                    }
                    // console.log('finalFilterObject', finalFilterObject);
                    if (this.multipleFilters.length > 0) {
                      this.multipleFilters.push(finalFilterObject);
                    }
                  }
                }
                let orExist;
                let andExist;
                if (typeof filter === "object") {
                  // console.log('obj', filter);
                  orExist = filter.find((item) => item === "or");
                  andExist = filter.find((item) => item === "and");
                  if (filter[1] == "or") {
                    // Header Filter - Gather In One Condition
                    if (
                      filter[0][1] === ">=" ||
                      filter[0][1] === "<=" ||
                      filter[0][1] === "<"
                    ) {
                      const finalFilter = {};
                      const condition = [];
                      for (const filterItem of filter) {
                        if (filterItem[2]) condition.push(filterItem[2][0]);
                      }
                      finalFilter[filter[0][0]] = {
                        start: condition[0].replace(/\//g, "-"),
                        end: condition[1].replace(/\//g, "-"),
                      };
                      this.multipleFilters.push(finalFilter);
                    } else {
                      // Gather In One Condition
                      for (const filter of filter) {
                        if (filter[1] === "contains" || filter[1] === "=") {
                          const finalFilter = {};
                          finalFilter[filter[0]] =
                            filter[1] === "contains" || filter[1] === "="
                              ? filter[2]
                              : filter[2];

                          // Header Filter - Gather In One Condition
                          const filterExist = this.multipleFilters.find(
                            (item) => item[filter[0]]
                          );
                          if (!filterExist)
                            this.multipleFilters.push(finalFilter);
                          else filterExist[filter[0]].push(filter[2][0]);
                        }
                      }
                    }
                  } // -------------- Header Filter --------------------
                  if (filter[1] == "and" && filter[0][1] == ">=") {
                    // Range Condition
                    const finalFilter = {};
                    const condition = [];
                    //"Arrival":{"start":"2022-03-10 00:00:00","end":"2022-03-12 23:59:59"}
                    for (const filterItem of filter) {
                      if (typeof filterItem === "object" && filterItem[2])
                        condition.push(filterItem[2]);
                    }
                    finalFilter[filter[0][0]] = {
                      start: condition[0].replace(/\//g, "-"),
                      end: condition[1].replace(/\//g, "-"),
                    };
                    this.multipleFilters.push(finalFilter);
                  } // -------------- Range Condition --------------------
                }
                if (
                  filter.length > 0 &&
                  filter[0] &&
                  filter[0] !== "Actions" &&
                  !orExist &&
                  !andExist
                ) {
                  if (filter[1] === "contains" || filter[1] === "=") {
                    const finalFilter = {};
                    finalFilter[filter[0]] =
                      filter[1] === "contains" || filter[1] === "="
                        ? filter[2]
                        : filter[2];

                    // Header Filter - Gather In One Condition
                    const filterExist = this.multipleFilters.find(
                      (item) => item[filter[0]]
                    );
                    if (!filterExist) this.multipleFilters.push(finalFilter);
                    else filterExist[filter[0]].push(filter[2][0]);
                  }
                  if (
                    filter[1] === ">=" ||
                    filter[1] === "<=" ||
                    filter[1] === "<"
                  ) {
                    const finalFilter = {};
                    const filter2 =
                      typeof filter[2] !== "number" && filter[2].includes("/")
                        ? filter[2].replace(/\//g, "-")
                        : filter[2];
                    finalFilter[filter[0]] = { start: "", end: "" };
                    // Range Condition
                    const filterExist = this.multipleFilters.find(
                      (item) => item[filter[0]]
                    );
                    if (!filterExist) {
                      finalFilter[filter[0]].start = filter2;
                      this.multipleFilters.push(finalFilter);
                    } else filterExist[filter[0]].end = filter2;
                  }
                } else if (andExist) {
                  for (const andFilter of filter) {
                    if (
                      andFilter.length > 0 &&
                      andFilter[0] &&
                      andFilter[0] !== "Actions"
                    ) {
                      if (andFilter[1] === "contains" || andFilter[1] === "=") {
                        const finalFilter = {};
                        finalFilter[andFilter[0]] =
                          andFilter[1] === "contains" || andFilter[1] === "="
                            ? andFilter[2]
                            : andFilter[2];
                        this.multipleFilters.push(finalFilter);
                      }
                      if (andFilter[1] === "and" && andFilter[0][1] == ">=") {
                        // range condition
                        const finalFilter = {};
                        const condition = [];
                        for (const filterItem of andFilter) {
                          const filterItem2 =
                            typeof filterItem[2] !== "number" &&
                            filterItem[2].includes("/")
                              ? filterItem[2].replace(/\//g, "-")
                              : filterItem[2];
                          if (typeof filterItem === "object" && filterItem[2])
                            condition.push(filterItem2);
                        }
                        finalFilter[andFilter[0][0]] = {
                          start: condition[0].replace(/\//g, "-"),
                          end: condition[1].replace(/\//g, "-"),
                        };
                        this.multipleFilters.push(finalFilter);
                      }
                    }
                  }
                }
              }
          }
          finalFilterObject =
            this.multipleFilters && this.multipleFilters.length > 0
              ? Object.assign({}, ...this.multipleFilters)
              : finalFilterObject;
          // console.log(
          //   "fffff",
          //   finalFilterObject,
          //   JSON.stringify(finalFilterObject)
          // );
          let queryParams = {
            filterBy: finalFilterObject,
            orderBy: sortObject ? sortObject : { sortField: null },
          };
          if (this.isExport) {
            queryParams.isExporting = true;
          }
          return Api()
            .get(
              `/visit_list/${store.getters["authfack/currentEntity"].id}${params}`,
              {
                params: queryParams,
              }
            )
            .then((data) => {
              // console.log("dashboarddata", data);
              const dd = [];
              let entity = store.getters["authfack/currentEntity"];
              data.data.data.map((scan) => {
                const isDeletedUser = this.checkIfUserIsDeleted(
                  scan?.user?.current_entity?.id
                );
                let userTimezone = moment.tz.guess();
                let imageScan = "";
                if (scan.scan[0])
                  scan.scan.map((item) => {
                    if (item.image && !imageScan)
                      imageScan = item.image_base64
                        ? item.image_base64
                        : item.image;
                  });
                // console.log("found", imageScan);
                // if (imageScan !== null) {
                // imageScan = imageScan.replace("entity_id", entity.id);
                // }
                let degre =
                  scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                    ? scan.scan[0].temperature_type == "f"
                      ? scan.scan[0].temperature * (9 / 5) + 32
                      : scan.scan[0].temperature
                    : entity &&
                      entity.setting &&
                      entity.setting.length > 0 &&
                      entity.setting[0].pivot.value == "f"
                    ? scan.scan[0].temperature * (9 / 5) + 32
                    : scan.scan[0].temperature;

                let scanUserTypeName =
                  scan &&
                  scan.scan &&
                  scan.scan[0] &&
                  scan.scan[0].user_type &&
                  scan.scan[0].user_type.name
                    ? scan.scan[0].user_type.name
                    : null;
                let userUserTypeName =
                  scan.user &&
                  scan.user.current_entity &&
                  scan.user.current_entity.user_type &&
                  scan.user.current_entity.user_type.name
                    ? scan.user.current_entity.user_type.name
                    : null;

                const scans = [];
                for (let i = 0; i < scan.scan.length; i++) {
                  const isHostDeletedUser = this.checkIfUserIsDeleted(
                    scan.scan[i]?.user_host?.current_entity?.id
                  );
                  const degree =
                    scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                      ? scan.scan[i].temperature_type == "f"
                        ? scan.scan[i].temperature * (9 / 5) + 32
                        : scan.scan[i].temperature
                      : entity.setting &&
                        entity.setting.length > 0 &&
                        entity.setting[0].pivot.value == "f"
                      ? scan.scan[i].temperature * (9 / 5) + 32
                      : scan.scan[i].temperature;
                  scans.push({
                    id: scan.scan[i].id,
                    metadata: scan.scan[i].metadata,
                    failed_message: scan.scan[i].failed_message,
                    scan_data_type: scan.scan[i].scan_data_type
                      ? scan.scan[i].scan_data_type
                      : "",
                    notes:
                      scan.scan[i].scan_data_type.id == 5 ||
                      scan.scan[i].scan_data_type.id == 8
                        ? "-"
                        : scan.scan && scan.scan[i]
                        ? this.trimText(scan.scan[i].notes, false)
                        : "-",
                    originalVisitNotes:
                      scan.scan && scan.scan[i] ? scan.scan[i].notes : "-",
                    showingFullText: false,
                    scan_time:
                      scan.scan && scan.scan[i] ? scan.scan[i].scan_time : "-",
                    Image:
                      scan.scan[i].scan_data_type.id != 8
                        ? scan.scan[i].image
                          ? scan.scan[i].image
                          : null
                        : null,
                    FirstName: scan.user ? scan.user.first_name : "-",
                    device: scan.scan[i].device
                      ? scan.scan[i].device.name
                      : "-",
                    action: scan.scan[i].scan_data_type.name,
                    Area:
                      scan && scan.scan && scan.scan[i] && scan.scan[i].area
                        ? scan.scan[i].area.name
                        : "-",
                    // scan.scan_data_type_id == 5 ? '-' :
                    Host: isHostDeletedUser
                      ? "Deleted User"
                      : scan && scan.scan && scan.scan[i] && scan.scan[i].host
                      ? scan.scan[i].user_host.deleted_at
                        ? "-"
                        : scan.scan[i].user_host.fullName +
                          " (" +
                          (scan.scan[i].user_host.current_entity
                            ? scan.scan[i].user_host?.current_entity?.user_type
                                ?.name || "-"
                            : "-") +
                          ")"
                      : "-",
                    // 'checkedIn' => 1, 'checkedOut' => 2, 'signedIn' => 3, 'signedOut' => 4, 'denied' => 5, 'autoSignedOut' => 8, 'autoSignedIn' => 9
                    InputType:
                      scan.scan && scan.scan[i].input_method.id == 6
                        ? "Kiosk Screen"
                        : !["1", "2", "3", "4", "5", "8", "9"].includes(
                            scan.scan[i].scan_data_type.id
                          )
                        ? // || (scan.scan[i].scan_data_type.id == 13 &&
                          //     scan.scan[i].action_by.type == "User")
                          "-"
                        : scan.scan[i]
                        ? scan.scan[i].input_method.name // touch mode(id=6)
                        : "-",
                    // don't show if visit status is expected(6), no show(7), added as expected(11),
                    Temperature:
                      // comp filled in(13), approved(14), or rejected(15)
                      scan.scan &&
                      ((scan.scan[i].scan_data_type.id == 6 &&
                        scan.scan[i].journey_stage !=
                          "waiting_for_admin_approval") ||
                        scan.scan[i].scan_data_type.id == 7 ||
                        scan.scan[i].scan_data_type.id == 11 ||
                        scan.scan[i].scan_data_type.id == 13 ||
                        scan.scan[i].scan_data_type.id == 14 ||
                        (scan.scan[i].scan_data_type.id == 5 &&
                          scan.user_id.includes("undefined")) ||
                        scan.scan[i].scan_data_type.id == 8 ||
                        scan.scan[i].scan_data_type.id == 15 ||
                        !degree)
                        ? "-"
                        : scan.scan[i] && scan.scan[i].temperature_type
                        ? Math.round(degree * 10) / 10 +
                          (scan.scan[i].temperature_type == "f" ? " °F" : " °C")
                        : Math.round(degree * 10) / 10 +
                          (entity &&
                          entity.setting &&
                          entity.setting.length > 0 &&
                          entity.setting[0].pivot.value == "f"
                            ? " °F"
                            : " °C"),
                    failedKey: scan.scan[i].failed_key,
                    // don't show if visit status is expected(6), no show(7), added as expected(11),
                    hasMask:
                      // comp filled in(13), approved(14), or rejected(15)
                      (scan.scan[i].scan_data_type.id == 6 &&
                        scan.scan[i].journey_stage !=
                          "waiting_for_admin_approval") ||
                      scan.scan[i].scan_data_type.id == 7 ||
                      scan.scan[i].scan_data_type.id == 11 ||
                      scan.scan[i].scan_data_type.id == 13 ||
                      scan.scan[i].scan_data_type.id == 14 ||
                      (scan.scan[i].scan_data_type.id == 5 &&
                        scan.user_id.includes("undefined")) ||
                      scan.scan[i].scan_data_type.id == 8 ||
                      scan.scan[i].scan_data_type.id == 15
                        ? "-"
                        : scan.scan[i].has_mask == 1
                        ? "Yes"
                        : scan.scan[i].has_mask == 0
                        ? "No"
                        : "-",
                    Compliances:
                      scan.scan[i].scan_data_type.id == 5 &&
                      scan.scan[i].haveDetails
                        ? "expected"
                        : scan.scan[i].scan_data_type.id == 5 || // denied
                          scan.scan[i].scan_data_type.id == 8 || // auto signed out
                          scan.scan[i].scan_data_type.id == 4 || // signed out
                          scan.scan[i].scan_data_type.id == 13 || // comp filled in
                          scan.scan[i].scan_data_type.id == 10 || // visit updated
                          scan.scan[i].scan_data_type.id == 11 // added as expected
                        ? "-"
                        : scan.scan[i].haveDetails || scan.scan[i].haveDocument
                        ? scan.scan[i].scan_data_type.id == 6 ||
                          scan.scan[i].scan_data_type.id == 15 ||
                          scan.scan[i].scan_data_type.id == 7 ||
                          scan.scan[i].scan_data_type.id == 12 // visit deleted
                          ? "expected"
                          : scan.scan[i].compliances
                        : scan.scan[i].compliances,
                    unit:
                      scan.scan[i].scan_data_type.id == 5
                        ? "-"
                        : scan.scan &&
                          scan.scan[i] &&
                          scan.scan[i].temperature_type
                        ? scan.scan[i].temperature_type
                        : entity.setting &&
                          entity.setting.length > 0 &&
                          entity.setting[0].pivot.value,
                    deg:
                      scan.scan[i].scan_data_type.id == 5
                        ? "-"
                        : Math.round(degre * 10) / 10,
                    defaultUnit:
                      scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                        ? scan.scan[i].temperature_type == "f"
                          ? " °F"
                          : " °C"
                        : entity.setting &&
                          entity.setting.length > 0 &&
                          entity.setting[0].pivot.value == "f"
                        ? " °F"
                        : " °C",
                    defaultDeg: Math.round(degre * 10) / 10,
                    defaultUnitType:
                      scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                        ? scan.scan[i].temperature_type
                        : entity.setting &&
                          entity.setting.length > 0 &&
                          entity.setting[0].pivot.value,
                    vaccine_document:
                      scan.scan[i].scan_data_type.id == 5 ||
                      scan.scan[i].scan_data_type.id == 8 ||
                      scan.scan[i].scan_data_type.id == 9 ||
                      scan.scan[i].scan_data_type.id == 4 ||
                      scan.scan[i].scan_data_type.id == 13 || // comp filled in
                      scan.scan[i].scan_data_type.id == 10 || // visit updated
                      scan.scan[i].scan_data_type.id == 11 // added as expected
                        ? "-"
                        : scan.scan[i].haveDocument
                        ? scan.scan[i].userDocument.length > 0 &&
                          scan.scan[i].userDocument[0].pivot &&
                          scan.scan[i].userDocument[0].pivot.metadata
                            ?.document_status
                          ? scan.scan[i].userDocument[0].pivot.metadata
                              .document_status
                          : scan.scan[i].metadata &&
                            scan.scan[i].metadata.checks &&
                            scan.scan[i].metadata.checks.length > 0 &&
                            scan.scan[i].metadata.checks[0].type ==
                              "vaccine_document"
                          ? "Unchecked"
                          : "Not Applicable"
                        : "-",
                    // scan.scan &&
                    // (scan.scan[i].scan_data_type.id == 13 ||
                    // scan.scan[i].scan_data_type.id == 13 ||
                    //   scan.scan[i].scan_data_type.id == 11)
                    //   ? "-"
                    //   : scan.scan[i]
                    //   ? scan.scan[i].scan_data_type.id == 8 ||
                    //     scan.scan[i].scan_data_type.id == 4
                    //     ? "-"
                    //     : scan.scan[i].userDocument.length > 0 &&
                    //       scan.scan[i].userDocument[0].pivot &&
                    //       scan.scan[i].userDocument[0].pivot.document_status
                    //     ? scan.scan[i].userDocument[0].pivot.document_status
                    //     : scan.scan[i].metadata &&
                    //       scan.scan[i].metadata.checks &&
                    //       scan.scan[i].metadata.checks.length > 0 &&
                    //       scan.scan[i].metadata.checks[0].type == "vaccine_document"
                    //     ? "Unchecked"
                    //     : "Not Applicable"
                    //   : "-",
                    LastVaccine:
                      scan.scan && scan.scan[i]
                        ? scan.scan[i].userDocument[0]
                        : "-",
                    action_by: scan.scan[i].action_by
                      ? scan.scan[i].action_by
                      : "-",
                    journey_stage:
                      scan.scan[i].scan_data_type.id == 5
                        ? "-"
                        : scan.scan[i].journey_stage_text,
                    attendance_code:
                      scan.scan[i].scan_data_type.id == 5
                        ? "-"
                        : scan.scan[i].attendance_code &&
                          scan.scan[i].attendance_code.code
                        ? `${scan.scan[i].attendance_code.code} (${scan.scan[i].attendance_code.description})`
                        : "-",
                    reason:
                      scan.scan[i].scan_data_type.id == 5
                        ? "-"
                        : scan.scan[i].reason &&
                          scan.scan[i].action_by &&
                          scan.scan[i].action_by.reasonPresentName
                        ? `${scan.scan[i].reason.name} (${scan.scan[i].action_by.reasonPresentName})`
                        : scan.scan[i].reason && scan.scan[i].reason.name
                        ? scan.scan[i].reason.name
                        : "-",
                    journey_stage_id: scan.scan[i].journey_stage,
                    created_at: scan.scan[i].scan_time
                      ? moment
                          .utc(scan.scan[i].scan_time)
                          .tz(userTimezone)
                          .format("DD/MM/YYYY - hh:mm:ss A")
                      : "-",
                    Data: scan,
                  });
                }

                dd.push({
                  scans,
                  haveExpectedPermittedUserType:
                    scan.haveExpectedPermittedUserType,
                  havePermittedUserType: scan.havePermittedUserType,
                  isGracePeriodExpired: scan.isGracePeriodExpired,
                  scan_data_type: scan.scan_data_type
                    ? scan.scan_data_type
                    : "",
                  RFID:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user?.rf_ids?.length
                      ? scan.user?.rf_ids
                      : null,
                  Email:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user
                      ? scan.user.email
                      : "",
                  Phone:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user
                      ? scan.user.phone
                      : "",
                  companyName:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user
                      ? scan.user.company_name
                      : "",
                  vehicleRegistration:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user
                      ? scan.user.vehicle_registration
                      : "",
                  visitNotes:
                    scan.scan_data_type_id == 5
                      ? "-"
                      : scan.notes
                      ? this.trimText(scan.notes, false)
                      : "-",
                  originalVisitNotes: scan.notes ? scan.notes : "-",
                  showingFullText: false,
                  faceID: scan.user ? scan.user.faceID : "",
                  ID:
                    isDeletedUser ||
                    (scan.scan_data_type_id == 5 &&
                      scan.user_id.includes("undefined"))
                      ? "-"
                      : scan.user
                      ? scan.user.user_user_id
                      : "",
                  visit_id: scan.id,
                  user_id: scan.user_id,
                  user_type_id: scan.user_type_id,
                  user: scan.user,
                  isDeletedUser,
                  // Picture: imageScan ? scan.scan[0].image_base64 : null, // base64Img
                  Image: imageScan ? imageScan : null, // base64Img
                  // 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/640px-Image_created_with_a_mobile_phone.png'
                  Status: scan.scan_data_type ? scan.scan_data_type.name : "-",
                  CurrentJourneyStage:
                    scan.scan_data_type_id == 5
                      ? "-"
                      : scan.scan.find(
                          // stage of Expected or Rejected, else "-"
                          (item) =>
                            item.scan_data_type.id == 6 ||
                            item.scan_data_type.id == 15
                        )
                      ? scan.scan.find((item) => item.scan_data_type.id == 6)
                        ? scan.scan.find((item) => item.scan_data_type.id == 6)
                            .journey_stage_text
                        : scan.scan.find((item) => item.scan_data_type.id == 15)
                            .journey_stage_text
                      : scan.scan.find(
                          (item) =>
                            item.scan_data_type.id == scan.scan_data_type.id
                        )
                      ? scan.scan.find(
                          (item) =>
                            item.scan_data_type.id == scan.scan_data_type.id
                        ).journey_stage_text
                      : "-",
                  CurrentJourneyStageID: scan.scan.find(
                    // stage of Expected or Rejected, else "-"
                    (item) =>
                      item.scan_data_type.id == 6 ||
                      item.scan_data_type.id == 15
                  )
                    ? scan.scan.find((item) => item.scan_data_type.id == 6)
                      ? scan.scan.find((item) => item.scan_data_type.id == 6)
                          .journey_stage
                      : scan.scan.find((item) => item.scan_data_type.id == 15)
                          .journey_stage
                    : scan.scan.find(
                        (item) =>
                          item.scan_data_type.id == scan.scan_data_type.id
                      )
                    ? scan.scan.find(
                        (item) =>
                          item.scan_data_type.id == scan.scan_data_type.id
                      ).journey_stage
                    : "-",
                  FirstName: isDeletedUser
                    ? "Deleted"
                    : scan.user
                    ? scan.user.first_name
                    : "-",
                  LastName: isDeletedUser
                    ? "User"
                    : scan.user
                    ? scan.user.last_name
                    : "-",
                  entity_id: scan.entity_id,
                  UserType:
                    scan.scan_data_type_id == 5 &&
                    scan.user_id.includes("undefined")
                      ? "Undefined"
                      : scanUserTypeName
                      ? scanUserTypeName
                      : userUserTypeName,
                  scan_data_type_id: scan.scan_data_type_id,

                  user_type:
                    scan && scan.scan && scan.scan[0] && scan.scan[0].user_type
                      ? scan.scan[0].user_type
                      : null,
                  Area:
                    scan && scan.scan && scan.scan[0] && scan.scan[0].area
                      ? scan.scan[0].area.name
                      : "-",
                  InputType:
                    scan.scan &&
                    (scan.scan_data_type.id == 6 ||
                      scan.scan_data_type.id == 7 ||
                      scan.scan_data_type.id == 11)
                      ? "-"
                      : scan.scan[0]
                      ? scan.scan[0].input_method.name
                      : "-",
                  Temperature:
                    scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                      ? Math.round(degre * 10) / 10 +
                        (scan.scan[0].temperature_type == "f" ? " °F" : " °C")
                      : Math.round(degre * 10) / 10 +
                        (entity.setting &&
                        entity.setting.length > 0 &&
                        entity.setting[0].pivot.value == "f"
                          ? " °F"
                          : " °C"),
                  failedKey: scan.scan[0].failed_key,
                  hasMask:
                    scan.scan[0].has_mask == 1
                      ? "Yes"
                      : scan.scan[0].has_mask == 0
                      ? "No"
                      : "-",
                  ExpectedVisitTime:
                    scan.scan_data_type_id == 5
                      ? "-"
                      : scan.expected_visit_time
                      ? moment.utc(scan.expected_visit_time).tz(userTimezone)
                      : scan.expected_visit_time,
                  Arrival:
                    // Show if comp filled in(13) & input method is not dashboard(4))
                    // else don't show if scans contain expected(6), no show(7), or rejected(15)
                    scan.scan.find(
                      (item) =>
                        item.scan_data_type.id == 13 &&
                        item.input_method.id != 4
                    )
                      ? scan.signed_in
                        ? moment.utc(scan.signed_in).tz(userTimezone)
                        : ""
                      : scan.scan.find((item) => item.scan_data_type.id == 6) ||
                        scan.scan.find((item) => item.scan_data_type.id == 7) ||
                        scan.scan.find((item) => item.scan_data_type.id == 15)
                      ? "-"
                      : scan.signed_in
                      ? moment.utc(scan.signed_in).tz(userTimezone)
                      : "-",
                  Compliances:
                    scan.scan && scan.scan[0]
                      ? scan.scan[0].scan_data_type.id == 8 ||
                        scan.scan[0].scan_data_type.id == 4
                        ? "-"
                        : scan.scan[0].compliances
                      : "-",
                  unit:
                    scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                      ? scan.scan[0].temperature_type
                      : entity.setting &&
                        entity.setting.length > 0 &&
                        entity.setting[0].pivot.value,
                  deg: Math.round(degre * 10) / 10,
                  defaultUnit:
                    scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                      ? scan.scan[0].temperature_type == "f"
                        ? " °F"
                        : " °C"
                      : entity.setting &&
                        entity.setting.length > 0 &&
                        entity.setting[0].pivot.value == "f"
                      ? " °F"
                      : " °C",
                  defaultDeg: Math.round(degre * 10) / 10,
                  defaultUnitType:
                    scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                      ? scan.scan[0].temperature_type
                      : entity.setting &&
                        entity.setting.length > 0 &&
                        entity.setting[0].pivot.value,
                  Date: moment
                    .utc(scan.date)
                    .tz(userTimezone)
                    .format("YYYY-MM-DD"),
                  Departure:
                    scan.scan_data_type_id == 5
                      ? "-"
                      : scan.signed_out
                      ? moment.utc(scan.signed_out).tz(userTimezone)
                      : "-",
                  Data: scan,
                  vaccine_document:
                    scan.scan && scan.scan[0]
                      ? scan.scan[0].scan_data_type.id == 8 ||
                        scan.scan[0].scan_data_type.id == 9 ||
                        scan.scan[0].scan_data_type.id == 4
                        ? "-"
                        : scan.scan[0].userDocument.length > 0 &&
                          scan.scan[0].userDocument[0].pivot &&
                          scan.scan[0].userDocument[0].pivot.metadata
                            ?.document_status
                        ? scan.scan[0].userDocument[0].pivot.metadata
                            .document_status
                        : scan.scan[0].metadata &&
                          scan.scan[0].metadata.checks &&
                          scan.scan[0].metadata.checks.length > 0 &&
                          scan.scan[0].metadata.checks[0].type ==
                            "vaccine_document"
                        ? "Unchecked"
                        : "Not Applicable"
                      : "-",
                  FullName: isDeletedUser
                    ? "Deleted User"
                    : scan.user
                    ? scan.user.fullName
                    : "-",
                  LastVaccine:
                    scan.scan && scan.scan[0]
                      ? scan.scan[0].userDocument[0]
                      : "-",

                  // if visit status is Expected (id = 6) and no comp filled in OR visit status is "No show" OR visit status is "Rejected" -> show site only
                  site:
                    (scan.scan_data_type.id == 6 &&
                      (!scans.find((item) => item.scan_data_type.id == 13) ||
                        scans.filter(
                          (item) =>
                            item.scan_data_type.id == 13 &&
                            item.action_by.type == "Admin"
                        ).length ==
                          scans.filter((item) => item.scan_data_type.id == 13)
                            .length)) ||
                    scan.scan_data_type.id == 7 ||
                    scan.scan_data_type.id == 16
                      ? scan.scan[0]?.area?.site?.name
                      : (scan.scan[0]?.area
                        ? scan.scan[0]?.area
                        : "-")
                      ? scan.scan[0]?.area?.site?.name +
                        (scan.scan.find(
                          (item) =>
                            item.scan_data_type.id == scan.scan_data_type.id
                        )
                          ? " > " +
                            scan.scan.find(
                              (item) =>
                                item.scan_data_type.id == scan.scan_data_type.id
                            ).area?.name
                          : "")
                      : "",
                  area: scan.scan[0]?.area,
                });
                switch (this.selectedTempreture) {
                  case "f":
                    if (dd[dd.length - 1].unit == "c") {
                      dd[dd.length - 1].unit = "f";
                      dd[dd.length - 1].deg =
                        dd[dd.length - 1].deg * (9 / 5) + 32;
                      dd[dd.length - 1].Temperature =
                        Math.round(dd[dd.length - 1].deg * 10) / 10 + " °F";
                    }
                    break;
                  case "c":
                    if (dd[dd.length - 1].unit == "f") {
                      dd[dd.length - 1].unit = "c";
                      dd[dd.length - 1].deg =
                        (dd[dd.length - 1].deg - 32) * (5 / 9);
                      dd[dd.length - 1].Temperature =
                        Math.round(dd[dd.length - 1].deg * 10) / 10 + " °C";
                    }
                    break;
                  case "default":
                    dd[dd.length - 1].unit = "c";
                    dd[dd.length - 1].deg =
                      (dd[dd.length - 1].deg - 32) * (5 / 9);
                    return (dd[dd.length - 1].Temperature =
                      Math.round(dd[dd.length - 1].deg * 10) / 10 + " °C");
                  default:
                    break;
                }
                // scans
                dd[dd.length - 1].scans.map((scan) => {
                  if (scan.deg)
                    switch (this.selectedTempreture) {
                      case "f":
                        if (scan.unit == "c") {
                          scan.unit = "f";
                          scan.deg = scan.deg * (9 / 5) + 32;
                          scan.Temperature =
                            Math.round(scan.deg * 10) / 10 + " °F";
                        }
                        break;
                      case "c":
                        if (scan.unit == "f") {
                          scan.unit = "c";
                          scan.deg = (scan.deg - 32) * (5 / 9);
                          scan.Temperature =
                            Math.round(scan.deg * 10) / 10 + " °C";
                        }
                        break;
                      case "default":
                        scan.unit = scan.defaultUnitType;
                        scan.deg = scan.defaultDeg;
                        return (scan.Temperature =
                          scan.defaultDeg + scan.defaultUnit);
                      default:
                        break;
                    }
                });
              });

              this.isServerSideExport =
                data.data.totalCount >= process.env.VUE_APP_EXPORT_LIST_COUNT;
              this.finalFilterObject = finalFilterObject;
              this.sortObject = sortObject ? sortObject : { sortField: null };
              this.totalCount = data.data.totalCount;
              // this.resetDashboardData();

              // console.log("dd", dd);
              return {
                data: dd,
                totalCount: data.data.totalCount,
                summary: data.data.summary,
                groupCount: data.data.groupCount,
              };
            })
            .catch((err) => {
              throw new Error(err);
            });
        },
        // eslint-disable-next-line no-unused-vars
        update: (key, values) => {
          // eslint-disable-next-line no-unused-vars
          const { updateUserAction } = this;
          const entity_id = store.getters["authfack/currentEntity"].id;
          const { FirstName, LastName } = values;

          // eslint-disable-next-line no-unused-vars
          const data = {
            entity_id,
            // user_user_id,
            first_name: FirstName,
            last_name: LastName,
            // email,
            // phone,
            // image,
            // rfid_number,
            // user_type_id,
            // system_user,
            // password,
          };
        },
      }),
      buttonData: ["Excel", "CSV", "PDF"],
      hasMaskHeaderFilter: [
        {
          text: "Yes",
          value: ["hasMask", "contains", ["Yes"]],
        },
        {
          text: "No",
          value: ["hasMask", "contains", ["No"]],
        },
        {
          text: "Not Applicable",
          value: ["hasMask", "contains", ["Not_Applicable"]],
        },
      ],
      tempHeaderFilter: [
        {
          name: "<= 30",
          id: [0, 30],
        },
        {
          name: "30 - 34",
          id: [30, 34],
        },
        {
          name: "34 - 40",
          id: [34, 40],
        },
        {
          name: ">= 40",
          id: [40, 50],
        },
      ],
      vaccineHeaderFilter: [
        {
          name: "Vaccinated",
          id: "Vaccinated",
        },
        {
          name: "Not Applicable",
          id: "Not Applicable",
        },
        {
          name: "Negative PCR",
          id: "Negative PCR",
        },
        {
          name: "Positive PCR",
          id: "Positive PCR",
        },
        {
          name: "Unchecked",
          id: "Unchecked",
        },
        {
          name: "Expired",
          id: "Expired",
        },
        {
          name: "Not Supported",
          id: "Not Supported",
        },
      ],
      journeyStageHeaderFilter: [
        {
          text: "Compliance pending",
          value: ["JourneyStage", "contains", ["compliance_pending"]],
        },
        {
          text: "Compliance failed",
          value: ["JourneyStage", "contains", ["compliance_failed"]],
        },
        {
          text: "Ready to sign in",
          value: ["JourneyStage", "contains", ["ready_to_sign_in"]],
        },
        {
          text: "Waiting for admin approval",
          value: ["JourneyStage", "contains", ["waiting_for_admin_approval"]],
        },
        {
          text: "Waiting for admin approval (compliance failed)",
          value: [
            "JourneyStage",
            "contains",
            ["waiting_for_admin_approval_compliance_failed"],
          ],
        },
        {
          text: "Rejected by admin",
          value: ["JourneyStage", "contains", ["rejected_by_admin"]],
        },
      ],
      userTypeHeaderFilter: [],
      statusHeaderFilter: [],
      inputTypeHeaderFilter: [],
      areaHeaderFilter: [],
      allowedOperations: ["contains"],
      selectedOperation: "contains", // default icon
      filterBy: {},
      orderBy: {},
      filterChanged: 0,
      items: [
        {
          text: "Dashboards",
          href: "/",
        },
        {
          text: "Default",
          active: true,
        },
      ],
      dashboardColumns: dashboardColumns,
      hasMaskOptions: ["Yes", "No", "Not Applicable"],
      updatedInputTypes: [],
      vaccineOptions: [
        "Vaccinated",
        "Not Applicable",
        "Negative PCR",
        "Positive PCR",
        "Unchecked",
        "Expired",
        "Not Supported",
      ],
      vaccineDocument: false,
      selectedTempreture: "c",
      options: [
        { text: "°F", value: "f" },
        { text: "°C", value: "c" },
      ],
      dataGridRef,
      subGridRef,
      pdfTableHeaders: [],
      showClearAll: false,
    };
  },
  watch: {
    isSelectionMode(val) {
      console.log("watch isSelectionMode", val);
      if (val) {
        setTimeout(() => {
          console.log("timeout finish");
          const el = document.querySelectorAll(".dx-link-edit");
          if (el) {
            el?.forEach((e) => {
              e.classList.add("dx-state-disabled");
            });
          }
        }, 1000);
      } else {
        setTimeout(() => {
          const el = document.querySelectorAll(".dx-link-edit");
          if (el) {
            el?.forEach((e) => {
              e.classList.remove("dx-state-disabled");
            });
          }
        }, 1000);
      }
    },
    getRefreshGrid(val) {
      if (val) {
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      }
    },

    getDocuments(Documents) {
      this.vaccineDocument = Documents.length > 0;
    },

    getTableHeaders(value) {
      console.log("watch", value);
    },

    getExportProgessAppearance(value) {
      value && this.$bvModal.show("exportingProgress");
    },

    getInputTypes(getInputTypes) {
      this.updatedInputTypes = JSON.parse(JSON.stringify(getInputTypes));
      const objIndex = this.updatedInputTypes.findIndex(
        (obj) => obj.name == "face recognition"
      );
      this.updatedInputTypes[objIndex].name = "Facial Recognition";
      // console.log("updatedInputTypes", this.updatedInputTypes);
    },

    getVisitApproved(approved) {
      if (approved) {
        this.$bvModal.hide("visit_modal");
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      }
    },

    getVisitRejected(rejected) {
      if (rejected) {
        this.$bvModal.hide("visit_modal");
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      }
    },

    getApproveVisit(value) {
      // console.log("getApproveVisit", value);
      if (value) {
        this.visitModalTitle = "Approve Visit Request";
      } else {
        this.visitModalTitle = this.manageVisit
          ? "Manage Visit"
          : "Fill in Compliance";
      }
    },

    getComplianceCreated(value) {
      // console.log("watch value", value);
      if (value && this.manageVisit)
        this.dataGrid.refresh().then(function() {
          console.log("refreshed");
        });
      this.fetchUserCompliance({
        user_id: this.visitData.user_id,
        user_type_id: this.visitData.user_type_id,
        area_id: this.visitData.area.id,
        visit_id: this.visitData.visit_id,
        entity_id: this.visitData.entity_id,
      });
    },

    getModalClosed(value) {
      if (value)
        this.dataGrid.refresh().then(function() {
          console.log("refreshed");
        });
    },

    getRejectVisit(value) {
      if (value) {
        this.visitModalTitle = "Reject Visit Request";
      } else {
        this.visitModalTitle = this.manageVisit
          ? "Manage Visit"
          : "Fill in Compliance";
      }
    },
    getSocketDataToRefreshGrid(data) {
      // console.log('getSocketDataToRefreshGrid',data);
      if (data) {
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
          this.fetchSocketDataToRefreshGrid(false);
        });
      }
    },
  },
  computed: {
    ...mapGetters("dailyLogbook", [
      "dashboardCounts",
      "getDashboardData",
      "getScanDataTypes",
      "getLoadingStatus",
      "getAreas",
      "getUserTypes",
      "getInputTypes",
    ]),
    ...mapGetters("grid", [
      "getSelectedRows",
      "getTableHeaders",
      "getTableFilters",
      "getLoading",
      "getRecordsCount",
      "getVaccinePCRColumnAppearance",
      "getExportURL",
      "getFilterValues",
      "getExportData",
      "getPDFLoading",
      "getExportProgessAppearance",
    ]),
    ...mapGetters("modal", ["getModalData"]),
    ...mapGetters("sites", ["getCompliances", "getSites"]),
    ...mapGetters("compliance", [
      "getComplianceList",
      "getComplianceCreated",
      "getModalClosed",
    ]),
    ...mapGetters("users", ["getDocuments"]),
    ...mapGetters("authfack", [
      "currentEntity",
      "userDetails",
      "getUserRole",
      "getSocketDataToRefreshGrid",
    ]),
    ...mapGetters("emergency", ["getAreasWithSession"]),
    ...mapGetters("preRegistration", [
      "getVisitApproved",
      "getVisitRejected",
      "getApproveVisit",
      "getRejectVisit",
      "getRefreshGrid",
    ]),
    canEdit() {
      console.log("isSelectionMode", this.isSelectionMode, this.selectedRows);
      return !this.selectedRows.length;
    },
    selectedRowKeys_() {
      return this.selectedRowsData.map((user) => {
        return { user_id: user?.user?.id, visit_id: user.visit_id };
      });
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
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
    dashboardData() {
      let entity = store.getters["authfack/currentEntity"];
      // console.log("getDashboardData", this.getDashboardData);
      return this.getDashboardData && this.getDashboardData.length > 0
        ? this.getDashboardData.map((scan) => {
            let userTimezone = moment.tz.guess();
            let imageScan = "";
            if (scan.scan[0])
              scan.scan.map((item) => {
                if (item.image && !imageScan)
                  imageScan = item.image_base64
                    ? item.image_base64
                    : item.image;
              });
            // if (imageScan !== null) {
            // imageScan = imageScan.replace("entity_id", entity.id);
            // console.log('imageScan', imageScan);
            // }

            let degre =
              scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                ? scan.scan[0].temperature_type == "f"
                  ? scan.scan[0].temperature * (9 / 5) + 32
                  : scan.scan[0].temperature
                : entity.setting &&
                  entity.setting.length > 0 &&
                  entity.setting[0].pivot.value == "f"
                ? scan.scan[0].temperature * (9 / 5) + 32
                : scan.scan[0].temperature;

            let scanUserTypeName =
              scan &&
              scan.scan &&
              scan.scan[0] &&
              scan.scan[0].user_type &&
              scan.scan[0].user_type.name
                ? scan.scan[0].user_type.name
                : null;
            let userUserTypeName =
              scan.user &&
              scan.user.current_entity &&
              scan.user.current_entity.user_type &&
              scan.user.current_entity.user_type.name
                ? scan.user.current_entity.user_type.name
                : null;

            const scans = [];
            for (let i = 0; i < scan.scan.length; i++) {
              scans.push({
                metadata: scan.scan[i].metadata,
                Area:
                  scan && scan.scan && scan.scan[i] && scan.scan[i].area
                    ? scan.scan[i].area.name
                    : "-",
                Host:
                  scan && scan.scan && scan.scan[i] && scan.scan[i].host
                    ? scan.scan[i].user_host.fullName +
                      " (" +
                      scan.scan[i].user_host.current_entity.user_type.name +
                      ")"
                    : "-",
                // don't show if visit status is expected(6), no show(7), added as expected(11),
                InputType:
                  //  approved(14), or rejected(15)
                  scan.scan &&
                  (scan.scan[i].scan_data_type.id == 6 ||
                    scan.scan[i].scan_data_type.id == 7 ||
                    scan.scan[i].scan_data_type.id == 11 ||
                    scan.scan[i].scan_data_type.id == 14 ||
                    scan.scan[i].scan_data_type.id == 15 ||
                    (scan.scan[i].scan_data_type.id == 13 &&
                      scan.scan[i].action_by.type == "User"))
                    ? "-"
                    : scan.scan[i]
                    ? scan.scan[i].input_method.id == 6
                      ? "Kiosk Screen"
                      : scan.scan[i].input_method.name // touch mode(id=6)
                    : "-",
                // don't show if visit status is expected(6), no show(7), added as expected(11),
                Temperature:
                  // comp filled in(13), approved(14), or rejected(15)
                  scan.scan &&
                  ((scan.scan[i].scan_data_type.id == 6 &&
                    scan.scan[i].journey_stage !=
                      "waiting_for_admin_approval") ||
                    scan.scan[i].scan_data_type.id == 7 ||
                    scan.scan[i].scan_data_type.id == 11 ||
                    scan.scan[i].scan_data_type.id == 13 ||
                    scan.scan[i].scan_data_type.id == 14 ||
                    scan.scan[i].scan_data_type.id == 15)
                    ? "-"
                    : scan.scan[i] && scan.scan[i].temperature_type
                    ? Math.round(degre * 10) / 10 +
                      (scan.scan[i].temperature_type == "f" ? " °F" : " °C")
                    : Math.round(degre * 10) / 10 +
                      (entity.setting &&
                      entity.setting.length > 0 &&
                      entity.setting[0].pivot.value == "f"
                        ? " °F"
                        : " °C"),
                // don't show if visit status is expected(6), no show(7), added as expected(11),
                failedKey: scan.scan[i].failed_key,
                hasMask:
                  // comp filled in(13), approved(14), or rejected(15)
                  (scan.scan[i].scan_data_type.id == 6 &&
                    scan.scan[i].journey_stage !=
                      "waiting_for_admin_approval") ||
                  scan.scan[i].scan_data_type.id == 7 ||
                  scan.scan[i].scan_data_type.id == 11 ||
                  scan.scan[i].scan_data_type.id == 13 ||
                  scan.scan[i].scan_data_type.id == 14 ||
                  scan.scan[i].scan_data_type.id == 15
                    ? "-"
                    : scan.scan[i].has_mask == 1
                    ? "Yes"
                    : scan.scan[i].has_mask == 0
                    ? "No"
                    : "-",
                Compliances:
                  scan.scan[i].scan_data_type.id == 8 ||
                  scan.scan[i].scan_data_type.id == 4 ||
                  scan.scan[i].scan_data_type.id == 13 || // comp filled in
                  scan.scan[i].scan_data_type.id == 10 || // visit updated
                  scan.scan[i].scan_data_type.id == 11 // added as expected
                    ? "-"
                    : scan.scan[i].haveDetails
                    ? scan.scan[i].scan_data_type.id == 6 ||
                      scan.scan[i].scan_data_type.id == 15 ||
                      scan.scan[i].scan_data_type.id == 7
                      ? "expected"
                      : scan.scan[i].compliances
                    : scan.scan[i].compliances,
                unit:
                  scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                    ? scan.scan[i].temperature_type
                    : entity.setting &&
                      entity.setting.length > 0 &&
                      entity.setting[0].pivot.value,
                deg: Math.round(degre * 10) / 10,
                defaultUnit:
                  scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                    ? scan.scan[i].temperature_type == "f"
                      ? " °F"
                      : " °C"
                    : entity.setting &&
                      entity.setting.length > 0 &&
                      entity.setting[0].pivot.value == "f"
                    ? " °F"
                    : " °C",
                defaultDeg: Math.round(degre * 10) / 10,
                defaultUnitType:
                  scan.scan && scan.scan[i] && scan.scan[i].temperature_type
                    ? scan.scan[i].temperature_type
                    : entity.setting &&
                      entity.setting.length > 0 &&
                      entity.setting[0].pivot.value,
                vaccine_document:
                  scan.scan[i].scan_data_type.id == 8 ||
                  scan.scan[i].scan_data_type.id == 4 ||
                  scan.scan[i].scan_data_type.id == 13 || // comp filled in
                  scan.scan[i].scan_data_type.id == 10 || // visit updated
                  scan.scan[i].scan_data_type.id == 11 // added as expected
                    ? "-"
                    : scan.scan[i].haveDetails
                    ? scan.scan[i].userDocument.length > 0 &&
                      scan.scan[i].userDocument[0].pivot &&
                      scan.scan[i].userDocument[0].pivot.metadata
                        ?.document_status
                      ? scan.scan[i].userDocument[0].pivot.metadata
                          .document_status
                      : scan.scan[i].metadata &&
                        scan.scan[i].metadata.checks &&
                        scan.scan[i].metadata.checks.length > 0 &&
                        scan.scan[i].metadata.checks[0].type ==
                          "vaccine_document"
                      ? "Unchecked"
                      : "Not Applicable"
                    : "-",
                // scan.scan &&
                // ((scan.scan[i].scan_data_type.id == 6 &&
                //   scan.scan[i].journey_stage != "waiting_for_admin_approval") ||
                //   scan.scan[i].scan_data_type.id == 7 ||
                //   scan.scan[i].scan_data_type.id == 11)
                //   ? "-"
                //   : scan.scan[i]
                //   ? scan.scan[i].scan_data_type.id == 8 ||
                //     scan.scan[i].scan_data_type.id == 4
                //     ? "-"
                //     : scan.scan[i].userDocument.length > 0 &&
                //       scan.scan[i].userDocument[0].pivot &&
                //       scan.scan[i].userDocument[0].pivot.document_status
                //     ? scan.scan[i].userDocument[0].pivot.document_status
                //     : scan.scan[i].metadata &&
                //       scan.scan[i].metadata.checks &&
                //       scan.scan[i].metadata.checks.length > 0 &&
                //       scan.scan[i].metadata.checks[0].type == "vaccine_document"
                //     ? "Unchecked"
                //     : "Not Applicable"
                //   : "-",
                LastVaccine:
                  scan.scan && scan.scan[i]
                    ? scan.scan[i].userDocument[0]
                    : "-",
                notes:
                  scan.scan && scan.scan[i]
                    ? this.trimText(scan.scan[i].notes, false)
                    : "-",
                originalVisitNotes:
                  scan.scan && scan.scan[i] ? scan.scan[i].notes : "-",
                showingFullText: false,
                scan_time:
                  scan.scan && scan.scan[i] ? scan.scan[i].scan_time : "-",
              });
            }

            return {
              scans,
              scan_data_type: scan.scan_data_type ? scan.scan_data_type : "",
              RFID: scan.user?.rf_ids?.length ? scan.user?.rf_ids : null,
              Email: scan.user ? scan.user.email : "",
              Phone: scan.user ? scan.user.phone : "",
              companyName: scan.user ? scan.user.company_name : "",
              vehicleRegistration: scan.user
                ? scan.user.vehicle_registration
                : "",
              visitNotes: scan.notes ? this.trimText(scan.notes, false) : "-",
              originalVisitNotes: scan.notes ? scan.notes : "-",
              showingFullText: false,
              faceID: scan.user ? scan.user.faceID : "",
              ID: scan.user ? scan.user.user_user_id : "",
              visit_id: scan.id,
              user_id: scan.user_id,
              user_type_id: scan.user_type_id,
              user_data_type_id: scan.user_data_type_id,
              user: scan.user,
              // Picture: imageScan ? scan.scan[0].image_base64 : null, // base64Img
              Image: imageScan ? imageScan : null, // base64Img
              // 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/640px-Image_created_with_a_mobile_phone.png'
              Status: scan.scan_data_type ? scan.scan_data_type.name : "-",
              CurrentJourneyStage: scan.scan.find(
                // stage of Expected or Rejected, else "-"
                (item) =>
                  item.scan_data_type.id == 6 || item.scan_data_type.id == 15
              )
                ? scan.scan.find((item) => item.scan_data_type.id == 6)
                  ? scan.scan.find((item) => item.scan_data_type.id == 6)
                      .journey_stage_text
                  : scan.scan.find((item) => item.scan_data_type.id == 15)
                      .journey_stage_text
                : scan.scan.find(
                    (item) => item.scan_data_type.id == scan.scan_data_type.id
                  )
                ? scan.scan.find(
                    (item) => item.scan_data_type.id == scan.scan_data_type.id
                  ).journey_stage_text
                : "-",
              FirstName: scan.user ? scan.user.first_name : "-",
              LastName: scan.user ? scan.user.last_name : "-",
              entity_id: scan.entity_id,
              UserType: scanUserTypeName ? scanUserTypeName : userUserTypeName,
              user_type:
                scan && scan.scan && scan.scan[0] && scan.scan[0].user_type
                  ? scan.scan[0].user_type
                  : null,
              Area:
                scan && scan.scan && scan.scan[0] && scan.scan[0].area
                  ? scan.scan[0].area.name
                  : "-",
              InputType:
                scan.scan &&
                (scan.scan_data_type.id == 6 ||
                  scan.scan_data_type.id == 7 ||
                  scan.scan_data_type.id == 11)
                  ? "-"
                  : scan.scan[0]
                  ? scan.scan[0].input_method.name
                  : "-",
              Temperature:
                scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                  ? Math.round(degre * 10) / 10 +
                    (scan.scan[0].temperature_type == "f" ? " °F" : " °C")
                  : Math.round(degre * 10) / 10 +
                    (entity.setting &&
                    entity.setting.length > 0 &&
                    entity.setting[0].pivot.value == "f"
                      ? " °F"
                      : " °C"),
              failedKey: scan.scan[0].failed_key,
              hasMask:
                scan.scan[0].has_mask == 1
                  ? "Yes"
                  : scan.scan[0].has_mask == 0
                  ? "No"
                  : "-",
              ExpectedVisitTime: scan.expected_visit_time
                ? moment
                    .utc(scan.expected_visit_time)
                    .tz(userTimezone)
                    .format("DD/MM/YYYY hh:mm:ss A")
                : scan.expected_visit_time,
              Arrival:
                // Show if comp filled in(13) & input method is not dashboard(4))
                // else don't show if scans contain expected(6), no show(7), or rejected(15)
                scan.scan.find(
                  (item) =>
                    item.scan_data_type.id == 13 && item.input_method.id != 4
                )
                  ? scan.signed_in
                    ? moment
                        .utc(scan.signed_in)
                        .tz(userTimezone)
                        .format("DD/MM/YYYY hh:mm:ss A")
                    : ""
                  : scan.scan.find((item) => item.scan_data_type.id == 6) ||
                    scan.scan.find((item) => item.scan_data_type.id == 7) ||
                    scan.scan.find((item) => item.scan_data_type.id == 15)
                  ? "-"
                  : scan.signed_in
                  ? moment
                      .utc(scan.signed_in)
                      .tz(userTimezone)
                      .format("DD/MM/YYYY hh:mm:ss A")
                  : "-",
              Compliances:
                scan.scan && scan.scan[0]
                  ? scan.scan[0].scan_data_type.id == 8 ||
                    scan.scan[0].scan_data_type.id == 4
                    ? "-"
                    : scan.scan[0].compliances
                  : "-",
              unit:
                scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                  ? scan.scan[0].temperature_type
                  : entity.setting &&
                    entity.setting.length > 0 &&
                    entity.setting[0].pivot.value,
              deg: Math.round(degre * 10) / 10,
              defaultUnit:
                scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                  ? scan.scan[0].temperature_type == "f"
                    ? " °F"
                    : " °C"
                  : entity.setting &&
                    entity.setting.length > 0 &&
                    entity.setting[0].pivot.value == "f"
                  ? " °F"
                  : " °C",
              defaultDeg: Math.round(degre * 10) / 10,
              defaultUnitType:
                scan.scan && scan.scan[0] && scan.scan[0].temperature_type
                  ? scan.scan[0].temperature_type
                  : entity.setting &&
                    entity.setting.length > 0 &&
                    entity.setting[0].pivot.value,
              Date: moment
                .utc(scan.date)
                .tz(userTimezone)
                .format("YYYY-MM-DD"),
              Departure: scan.signed_out
                ? moment
                    .utc(scan.signed_out)
                    .tz(userTimezone)
                    .format("DD/MM/YYYY hh:mm:ss A")
                : "-",
              Data: scan,
              vaccine_document:
                scan.scan && scan.scan[0]
                  ? scan.scan[0].scan_data_type.id == 8 ||
                    scan.scan[0].scan_data_type.id == 9 ||
                    scan.scan[0].scan_data_type.id == 4
                    ? "-"
                    : scan.scan[0].userDocument.length > 0 &&
                      scan.scan[0].userDocument[0].pivot &&
                      scan.scan[0].userDocument[0].pivot.metadata
                        ?.document_status
                    ? scan.scan[0].userDocument[0].pivot.metadata
                        .document_status
                    : scan.scan[0].metadata &&
                      scan.scan[0].metadata.checks &&
                      scan.scan[0].metadata.checks.length > 0 &&
                      scan.scan[0].metadata.checks[0].type == "vaccine_document"
                    ? "Unchecked"
                    : "Not Applicable"
                  : "-",
              FullName: scan.user ? scan.user.fullName : "-",
              LastVaccine:
                scan.scan && scan.scan[0] ? scan.scan[0].userDocument[0] : "-",

              // if visit status is Expected (id = 6) and not comp filled in OR visit status is "No show" OR visit status is "Rejected" -> show site only
              site:
                (scan.scan_data_type.id == 6 &&
                  (!scan.scan.find((item) => item.scan_data_type.id == 13) ||
                    scan.scan.filter(
                      (item) =>
                        item.scan_data_type.id == 13 &&
                        item.action_by.type == "Admin"
                    ).length ==
                      scan.scan.filter((item) => item.scan_data_type.id == 13)
                        .length)) ||
                scan.scan_data_type.id == 7 ||
                scan.scan_data_type.id == 16
                  ? scan.scan[0].area.site.name
                  : (scan.scan[0].area
                    ? scan.scan[0].area
                    : "-")
                  ? scan.scan[0].area.site.name +
                    (scan.scan.find(
                      (item) => item.scan_data_type.id == scan.scan_data_type.id
                    )
                      ? " > " +
                        scan.scan.find(
                          (item) =>
                            item.scan_data_type.id == scan.scan_data_type.id
                        ).area.name
                      : "")
                  : "",
              area: scan.scan[0].area,
            };
          })
        : [];
    },
    getCurrentDate() {
      return [moment().format("YYYY-MM-DD"), moment().format("YYYY-MM-DD")];
    },
    dataGrid() {
      return this.$refs[this.dataGridRef].instance;
    },
    subGrid() {
      return this.focusedComponent
        ? this.focusedComponent
        : this.$refs[this.subGridRef].instance;
    },
    availableHours: function() {
      let todayDate = new Date(
        new Date().toLocaleString("en-US", {
          timeZone: this.preRegTimeZone,
        })
      );
      let dateString = todayDate.toISOString().slice(0, 10);
      this.dateValue?.setHours(12);
      if (this.dateValue?.toISOString().slice(0, 10) === dateString) {
        let cTime = todayDate.getHours();
        const arr = this.range(cTime, 23);
        const hrsArr = [];
        arr.map((hours) => {
          if (!hrsArr.includes(hours % 12))
            hrsArr.push(hours % 12 ? hours % 12 : 0);
        });
        return hrsArr;
      }
      return this.range(0, 23);
    },

    availableMinuts: function() {
      let todayDate = new Date(
        new Date().toLocaleString("en-US", {
          timeZone: this.preRegTimeZone,
        })
      );
      let dateString = todayDate.toISOString().slice(0, 10);
      if (this.dateValue?.toISOString().slice(0, 10) === dateString) {
        let cTime = todayDate.getHours();
        let selectedHour = this.timeValue?.getHours();
        if (cTime === selectedHour) {
          return this.range(todayDate.getMinutes() + 5, 59);
        }
      }
      return this.range(0, 59);
    },
  },
  // sockets: {
  //   connect() {
  //     // Fired when the socket connects.
  //     // this.isConnected = true;
  //     console.log("server connected");
  //   },
  //   disconnect() {
  //     // this.isConnected = false;
  //     console.log("server disconnected");
  //   },
  //   welcome(data) {
  //     console.log("welcome", data);
  //   },
  //   update(data) {
  //     console.log("update row", data);
  //     // this.getAll();
  //     // this.dataGrid.refresh().then(function () {
  //     //   console.log("refreshed");
  //     // });
  //   },
  //   joined(data) {
  //     console.log("joined", data);
  //   },
  //   pongUpdateUserRole(data) {
  //     console.log("pongUpdateUserRoleeeeee", data);
  //     if(data.data && data.data.user_id == this.userDetails.user_id && data.data.role_id != this.userDetails.role_id ){
  //       this.updateUserRoleAfterChange({
  //           params : {
  //               entity_id : data.data.entity,
  //               user_id : data.data.user_id,
  //           }
  //       }).then((data)=>{
  //           console.log('ressss',data);
  //           // this.dataGrid.refresh().then(function () {
  //           //     console.log("refreshed");
  //           // });
  //           this.$bvModal.show("changeRoleByDiffAdminModal");
  //       })
  //     }
  //   },
  // },
  created() {
    document.addEventListener("mousedown", (e) => {
      // console.log('mousedown');
      if (e.path) {
        // console.log("path", e.path);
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

    // console.log(
    //   "date",
    //   moment
    //     .utc(new Date(Date.now()))
    //     .tz(moment.tz.guess())
    //     .format("YYYY-MM-DD")
    // );
    // const editor = document.getElementById('gridContainer');
    // var self = this;
    //     setTimeout(() => {
    //       console.log('storeee',this.dataGrid.getDataSource());
    // }, 5000);
    // setTimeout(() => {
    // document.addEventListener("paste", (event) => {
    //   console.log("weee", event, event.clipboardData.getData("text/plain"));
    //   var clipboardData, pastedData;

    //   // event.stopPropagation();
    //   // event.preventDefault();

    //   clipboardData = event.clipboardData || window.clipboardData;
    //   pastedData = clipboardData.getData("Text");

    //   var data = pastedData;

    //   var rows = data.split("\n");
    //   console.log("rows :" + rows);
    //   for (var y in rows) {
    //     var cells = rows[y].split("\t");
    //     if (cells !== "" || cells !== null) {
    //       console.log(
    //         "cells: " + cells,
    //         cells[0],
    //         cells[1],
    //         this.dataGrid.getDataSource()
    //       );
    //       // console.log("customers :" + customers);
    //       // customers.push({"FirstName":cells[0],"LastName":cells[1],"Age":cells[2],"Email":cells[3]});
    //       this.dataGrid
    //         .getDataSource()
    //         .store()
    //         .push([
    //           {
    //             type: "insert",
    //             data: { FirstName: cells[0], LastName: cells[1] },
    //           },
    //         ]);
    //       // setTimeout(() => {
    //       // console.log('selectedTemperature', this.selectedTempreture, this.dataGrid.getDataSource()._items[0].FirstName);
    //       this.dataGrid.getDataSource()._items[0].FirstName = "edittttttttt";
    //       this.dataGrid
    //         .getDataSource()
    //         .store()
    //         .push([
    //           {
    //             type: "update",
    //             key: {
    //               id: "f13ef38f-9fde-4bd7-b57d-65cd34843ce6",
    //               user_id: "069571b3-1f3b-4019-812a-ae423d2a00f6",
    //             },
    //             data: { FirstName: cells[0], LastName: cells[1] },
    //           },
    //           // { type: "remove", key: "Apples" }
    //         ]);
    //       // }, 5000);
    //     }
    //   }
    //   // bindGrid();
    // });
    //  }, 5000);

    // editor.onpaste = this.logPaste();
    // let entity = store.getters["authfack/currentEntity"];

    // this.getUserTypes.map((userType) => {
    //   this.userTypeHeaderFilter.push({
    //     text: userType.name,
    //     value: ["UserType", "contains", [userType.id]],
    //   });
    // });

    //  default walkin user => data.user_id == data.current_entity.entity_id

    // this.orderDateHeaderFilter = [
    //   {
    //     text: "site 1",
    //     value: ["UserType", "contains", ["userType.id"]],
    //     items: [
    //       {
    //         text: "area 1",
    //         value: ["UserType", "contains", ["area.id"]],
    //       },
    //       {
    //         text: "area2",
    //         value: ["UserType", "contains", ["area2.id"]],
    //       },
    //     ],
    //   },
    //   {
    //     text: "site2",
    //     value: ["UserType", "contains", ["userType.id"]],
    //     items: [
    //       {
    //         text: "area1",
    //         value: ["UserType", "contains", ["userType.id"]],
    //       },
    //       {
    //         text: "area2",
    //         value: ["UserType", "contains", ["userType.id"]],
    //       },
    //     ],
    //   },
    // ];

    this.getScanDataTypes.map((status) => {
      this.statusHeaderFilter.push({
        text: status.name,
        value: ["Status", "contains", [status.id]],
      });
    });

    // this.statusHeaderFilter = {
    //   store: {
    //     type: "array",
    //     data: this.getScanDataTypes,
    //     key: "id",
    //   },
    // };
    //         setTimeout(() => {
    //       console.log('selectedTemperature', this.selectedTempreture, this.dataGrid.getDataSource()._items[0].FirstName);
    //       this.dataGrid.getDataSource()._items[0].FirstName = 'edittttttttt';
    //       this.dataGrid.getDataSource().store().push([
    //     { type: "update", key:{id: "f13ef38f-9fde-4bd7-b57d-65cd34843ce6"}, data: { FirstName: 'hjjhjhhjhjhj' } },
    //     // { type: "remove", key: "Apples" }
    // ]);
    //     }, 5000);

    this.getInputTypes.map((inputType) => {
      this.inputTypeHeaderFilter.push({
        text: inputType.name,
        value: ["InputType", "contains", [inputType.id]],
      });
    });

    // console.log("getareas", this.getAreas);
    // this.areaHeaderFilter = this.getAreas;
    this.getAreas.map((site) => {
      // console.log('site', site);
      const areas = [];
      if (site.items)
        for (let i = 0; i < site.items.length; i++) {
          areas.push(site.items[i].value);
          if (site.items[i].items)
            for (let ii = 0; ii < site.items[i].items.length; ii++) {
              areas.push(site.items[i].items[ii].value);
              if (site.items[i].items[ii].items)
                for (
                  let iii = 0;
                  iii < site.items[i].items[ii].items.length;
                  iii++
                ) {
                  areas.push(site.items[i].items[ii].items[iii].value);
                  if (site.items[i].items[ii].items[iii].items)
                    for (
                      let iiii = 0;
                      iiii < site.items[i].items[ii].items[iii].items.length;
                      iiii++
                    ) {
                      areas.push(
                        site.items[i].items[ii].items[iii].items[iiii].value
                      );
                    }
                }
            }
        }
      // console.log('arr', areas);
      this.areaHeaderFilter.push({
        text: site.text,
        value: ["Area", "contains", areas],
        items: site.items
          ? site.items.map((item) => {
              return {
                text: item.text,
                value: ["Area", "contains", [item.value]],
                items: item.items
                  ? item.items.map((item2) => {
                      return {
                        text: item2.text,
                        value: ["Area", "contains", [item2.value]],
                        items: item2.items
                          ? item2.items.map((item3) => {
                              return {
                                text: item3.text,
                                value: ["Area", "contains", [item3.value]],
                                items: item3.items
                                  ? item3.items.map((item4) => {
                                      return {
                                        text: item4.text,
                                        value: [
                                          "Area",
                                          "contains",
                                          [item4.value],
                                        ],
                                        items: item4.items
                                          ? item4.items.map((item5) => {
                                              return {
                                                text: item5.text,
                                                value: [
                                                  "Area",
                                                  "contains",
                                                  [item5.value],
                                                ],
                                                items: item5.items,
                                              };
                                            })
                                          : [],
                                      };
                                    })
                                  : [],
                              };
                            })
                          : [],
                      };
                    })
                  : [],
              };
            })
          : [],
      });
    });
    // this.areaHeaderFilter.map((area) => {
    //   area.value = ["Site", "contains", [area.text]];
    //   area.items.map((item) => {
    //     item.value = ["Site", "contains", [item.text]];
    //     item.items.map((item2) => {
    //       item2.value = ["Site", "contains", [item2.text]];
    //       item2.items.map((item3) => {
    //         item3.value = ["Site", "contains", [item3.text]];
    //         item3.items.map((item4) => {
    //         item4.value = ["Site", "contains", [item4.text]];
    //       });
    //       });
    //     });
    //   });
    // });

    // console.log("this.areaHeaderFilter", this.areaHeaderFilter);

    // console.log("socket connected: ", this.$socket.connected);
    // this.$socket.emit("message", "Socket Works From VUE!!!");
    // this.$socket.emit("join", { entity: entity.id });

    // this.dashboardData.map(item => {
    //   // 'http://placekitten.com/g/200/300'
    //   if (item.Image) {
    //     getBase64Image('http://placekitten.com/g/200/300').then(base64Image => {
    //       // console.log('base64Image', base64Image);
    //       item.Picture = base64Image;
    //     });
    //   }
    // });
    // console.log('dashboard data created', this.dashboardData);
  },
  sockets: {
    update(data) {
      console.log("update row dashboard", data);
      if (!data.session) {
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      }
    },
  },
  methods: {
    ...mapActions("dailyLogbook", [
      "getCounts",
      "getAll",
      "fetchScanDatatypes",
      "fetchUserTypes",
      "fetchAreas",
      "fetchInputTypes",
      "resetDashboardData",
    ]),
    ...mapActions("grid", [
      "onTableHeader",
      "updateTableHeaders",
      "createTableHeaders",
      "resetTableHeaders",
      "resetFilterValues",
      "checkVaccinePCRColumnAppearance",
      "resetSelectedRows",
      "onSelectedRows",
      "onSelectedTempreture",
      "exportBE",
      "exportJobBE",
      "onSetLoading",
    ]),
    ...mapActions("modal", ["onResetModal", "setData"]),
    ...mapActions("compliance", [
      "fetchComplianceList",
      "fetchUserCompliance",
      "checkUserCompliance",
      "selectComplianceCreated",
      "resendUserCompliance",
    ]),
    ...mapActions("users", [
      "fetchDocuments",
      "updateUserAction",
      "addUserWalkin",
    ]),
    ...mapActions("preRegistration", [
      "setVisitApproved",
      "setVisitRejected",
      "setApproveVisit",
      "setRejectVisit",
      "editExpectedVisit",
      "deleteExpectedVisit",
    ]),
    ...mapActions("sites", ["fetchAreaDocument", "fetchSites"]),
    ...mapActions("emergency", ["fetchAreasWithSession"]),
    ...mapActions("authfack", ["fetchSocketDataToRefreshGrid"]),
    focusChanged(e) {
      if (e.rowIndex === -1) return;
      if (this.focusedComponent && this.focusedComponent != e.component) {
        this.focusedComponent.option("focusedRowIndex", -1);
      }
      this.focusedComponent = e.component;
    },
    editRow(data) {
      console.log("editRow", data);
      // Use the DevExtreme DataGrid's API to start editing the row
      data.component.editRow(data.rowIndex);
    },
    startEdit(data) {
      data.component.editRow(data.rowIndex);
      data.component.option("focusedRowIndex", data.rowIndex);
      data.isEditing = true;
      Vue.set(data, "isEditing", true);
      this.editingVisitId = data.data.visit_id;
      console.log("editRow", data);
    },
    saveRow(data) {
      this.dataGrid.saveEditData(data.key);
    },
    cancelEdit(data) {
      this.dataGrid.cancelEditData(data.key);
      this.editingVisitId = null;
    },
    onInitialized(e) {
      e.component.option("stateStoring", { ignoreColumnOptionNames: [] });
    },
    async onSelectionChanged(e) {
      e.component.cancelEditData();
      this.selectedRowsData = e.selectedRowsData
        ?.filter(this.checkIfSelectable)
        ?.map((user) => {
          //Check if there is any expected scan in scans list
          //Note: if user answered the compliances withing grace period ,the expected scan will not be the first scan on the list
          const isExpectedScanExistIndex = user.scans.findIndex(
            (scan) => scan?.scan_data_type?.id == "6"
          );

          //check if user has expected visit on same day
          const isExpectedToday =
            user.ExpectedVisitTime && moment(user.ExpectedVisitTime).isValid()
              ? user.ExpectedVisitTime.isSame(new Date(), "day")
              : null;
          let expectedAreaId = "",
            expectedUserTypeId = "",
            expectedSiteId = "";

          const isSignedOut = user.scan_data_type.id == "3";
          const signedOutAreaId = isSignedOut && user.area.id;
          const signedOutUserTypeId = isSignedOut && user.user_type.id;

          if (isExpectedScanExistIndex >= 0 && isExpectedToday) {
            expectedAreaId = user?.area?.id;
            expectedSiteId = user?.area?.site_id;
            expectedUserTypeId =
              user.scans[isExpectedScanExistIndex].Data.user_type_id;
          }
          return {
            expectedUserTypeId: expectedUserTypeId ?? null,
            expectedAreaId: expectedAreaId ?? null,
            expectedSiteId: expectedSiteId ?? null,
            signedOutAreaId: signedOutAreaId ?? null,
            signedOutUserTypeId: signedOutUserTypeId ?? null,
            id: user?.user_id,
            user_type_id: user?.user?.user_type_id,
            visit_id: user.visit_id,
          };
        });
      this.noOfSelectedRows = this.selectedRowsData?.length;
      this.isSelectionMode = this.selectedRowsData?.length ? true : false;
      this.isSelectAll(e.component);
      this.showCommonActions(e.selectedRowsData);
    },
    showCommonActions(data) {
      let rows = JSON.parse(JSON.stringify(data));
      console.log("rows", rows);
      if (rows.length == 0) {
        this.commonActions = [];
        return;
      }
      if (rows.find((item) => item.CurrentJourneyStage == "-")) {
        this.commonActions = ["Sign in/out"];
        return;
      }
      let expectedVisit;
      let expectedScan;
      let rejectedScan;
      let compliancePending;
      let complianceFailed;
      let adminApproval;
      let adminApprovalCompFailed;
      let readySignIn;
      let rejectedByAdmin;
      let preRegAllowed;
      let preRegApprovalReq;

      const sameUserType = rows.every(
        (row, _, arr) => row.user_type_id === arr[0].user_type_id
      );

      const sameSite = rows.every(
        (row, _, arr) => row.area.site_id === arr[0].area.site_id
      );

      let allSiteAndArea = [];

      rows.map((row) => {
        if (row.Data.scan.find((item) => item.scan_data_type.id == 6)) {
          const scan = row.Data.scan.find(
            (item) => item.scan_data_type.id == 6
          );
          allSiteAndArea.push({
            areaId: scan.area.id,
            siteId: scan.area.site_id,
          });
        }
        if (row.Data.scan.find((item) => item.scan_data_type.id == 15)) {
          const scan = row.Data.scan.find(
            (item) => item.scan_data_type.id == 15
          );
          allSiteAndArea.push({
            areaId: scan.area.id,
            siteId: scan.area.site_id,
          });
        }
      });

      const sameSiteAndArea = allSiteAndArea.every(
        (row, _, arr) =>
          row.siteId === arr[0].siteId && row.areaId === arr[0].areaId
      );

      rows.map((row) => {
        expectedVisit = false;
        expectedScan = false;
        rejectedScan = false;
        compliancePending = false;
        complianceFailed = false;
        adminApproval = false;
        adminApprovalCompFailed = false;
        readySignIn = false;
        rejectedByAdmin = false;
        preRegAllowed = false;
        preRegApprovalReq = false;

        if (row.Data.scan_data_type.id == 6) {
          expectedVisit = true;
        }
        if (row.Data.scan.find((item) => item.scan_data_type.id == 6)) {
          expectedScan = true;
        }
        if (row.Data.scan.find((item) => item.scan_data_type.id == 15)) {
          rejectedScan = true;
        }

        if (row.CurrentJourneyStageID == "compliance_pending") {
          compliancePending = true;
        } else if (row.CurrentJourneyStageID == "compliance_failed") {
          complianceFailed = true;
        } else if (row.CurrentJourneyStageID == "waiting_for_admin_approval") {
          adminApproval = true;
        } else if (
          row.CurrentJourneyStageID ==
          "waiting_for_admin_approval_compliance_failed"
        ) {
          adminApprovalCompFailed = true;
        } else if (row.CurrentJourneyStageID == "ready_to_sign_in") {
          readySignIn = true;
        } else if (row.CurrentJourneyStageID == "rejected_by_admin") {
          rejectedByAdmin = true;
        }
        if (
          row.user_type?.pre_registration_method == "REGISTRATION_ALLOWED" ||
          row.user_type?.pre_registration_method == "PRE_REGISTERED_ONLY"
        ) {
          preRegAllowed = true;
        } else if (
          row.user_type?.pre_registration_method ==
          "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED"
        ) {
          preRegApprovalReq = true;
        }

        if (expectedVisit && expectedScan) {
          if (compliancePending && preRegAllowed) {
            row.actions = ["Delete", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
          } else if (compliancePending && preRegApprovalReq) {
            row.actions = ["Delete", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (complianceFailed && preRegAllowed) {
            row.actions = ["Delete", "Resend compliance", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
          } else if (complianceFailed && preRegApprovalReq) {
            row.actions = ["Delete", "Resend compliance", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApproval && preRegApprovalReq) {
            row.actions = ["Delete", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApproval && preRegAllowed) {
            row.actions = [];
          } else if (adminApprovalCompFailed && preRegApprovalReq) {
            row.actions = ["Delete", "Resend compliance", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApprovalCompFailed && preRegAllowed) {
            row.actions = [];
          } else if (readySignIn && preRegAllowed) {
            row.actions = ["Delete", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
          } else if (readySignIn && preRegApprovalReq) {
            row.actions = ["Delete", "Sign in/out"];
            if (sameSite) row.actions.push("Edit");
            if (sameUserType && sameSiteAndArea) row.actions.push("Reject");
          }
        } else if (expectedScan) {
          if (compliancePending && preRegAllowed) {
            row.actions = ["Sign in/out"];
          } else if (compliancePending && preRegApprovalReq) {
            row.actions = ["Sign in/out"];
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (complianceFailed && preRegAllowed) {
            row.actions = ["Resend compliance", "Sign in/out"];
          } else if (complianceFailed && preRegApprovalReq) {
            row.actions = ["Resend compliance", "Sign in/out"];
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApproval && preRegApprovalReq) {
            row.actions = ["Sign in/out"];
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApproval && preRegAllowed) {
            row.actions = [];
          } else if (adminApprovalCompFailed && preRegApprovalReq) {
            row.actions = ["Resend compliance", "Sign in/out"];
            if (sameUserType && sameSiteAndArea)
              row.actions.push("Manage visit");
          } else if (adminApprovalCompFailed && preRegAllowed) {
            row.actions = [];
          } else if (readySignIn && preRegAllowed) {
            row.actions = ["Sign in/out"];
          } else if (readySignIn && preRegApprovalReq) {
            row.actions = ["Sign in/out"];
            if (sameUserType && sameSiteAndArea) row.actions.push("Reject");
          }
        } else if (rejectedScan) {
          if (rejectedByAdmin && preRegApprovalReq) {
            row.actions = ["Sign in/out"];
            if (sameUserType && sameSiteAndArea) row.actions.push("Approve");
          }
        }
      });

      if (rows.length > 0) {
        const actionsArray = rows.map((row) => {
          return row.actions;
        });

        this.commonActions = actionsArray.reduce((prev, curr) =>
          prev.filter((action) => curr?.includes(action))
        );
        console.log("commonActions", this.commonActions);
      }
    },
    checkIfSelectable(item) {
      return (
        item?.user?.is_active == "1" &&
        !item.isDeletedUser &&
        !item.user_id?.includes("undefined")
      );
    },
    isSelectAll(dataGrid) {
      const currentVisibleRows = dataGrid?.getVisibleRows();
      let selectableRows = currentVisibleRows?.filter((item) =>
        this.checkIfSelectable(item.data)
      );
      selectableRows = selectableRows.filter(
        (item) => !this.disableCheckbox(item.data)
      );

      let selectedRowKeys = dataGrid.option("selectedRowKeys");

      let visibleSelectedCount = 0;
      selectedRowKeys?.forEach((row) => {
        const indx = selectableRows?.findIndex(
          (visibleRow) => visibleRow.data.visit_id == row.visit_id
        );
        if (indx >= 0) visibleSelectedCount++;
      });

      const deselectableRows = currentVisibleRows
        ?.filter((row) => row?.data?.user?.is_active == "0")
        ?.map((row) => {
          return {
            visit_id: row.data?.visit_id,
            user_id: row?.data?.user?.user_id,
          };
        });

      deselectableRows.concat(
        currentVisibleRows.filter((item) => this.disableCheckbox(item.data))
      );

      if (visibleSelectedCount == 0) dataGrid?.deselectAll();
      else if (visibleSelectedCount == selectableRows?.length)
        dataGrid.selectAll();
      else if (deselectableRows?.length)
        dataGrid?.deselectRows(deselectableRows);
      //Get previously selected row count on the current page only
      // const previousSelectedRowKeysOnCurrentPage = selectableRows?.filter(row=>{
      //   const indx = this.previousSelectedRowKeys?.findIndex(item=> item.visit_id == row.data.visit_id )
      //   return indx >= 0
      // })

      // if(previousSelectedRowKeysOnCurrentPage?.length >= visibleSelectedCount ) return 'deselectAll'
      // else if(previousSelectedRowKeysOnCurrentPage?.length < visibleSelectedCount) return 'selectAll'
    },
    async resendCompliance(visit_id, modal_id) {
      await this.resendUserCompliance({ visit_id });
      this.$bvModal.hide("reloadCompliance" + modal_id);
      await this.dataGrid.refresh();
    },
    setVisitData(value) {
      // console.log('setVisitData', value);
      this.visitData = value;
    },
    checkInSubmit(val) {
      val && this.dataGrid.refresh();
    },
    pickDate(e) {
      this.selectedDate = e;
    },
    disableDate(date) {
      return this.selectedDate
        ? date > new Date(this.selectedDate).getTime() + 7.949e9 ||
            date < new Date(this.selectedDate).getTime() - 7.949e9
        : false; // 3 months in milliseconds
    },
    getCompliance(rowData) {
      console.log("rowdata", rowData);
      if (rowData.scan_data_type.id == 13) return []; // comp filled in

      if (
        // if scan is expected & there is comp filled in(13) && there's compliances.length > 0 other than comp filled in
        rowData.scan_data_type.id == 6 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        rowData.Data.scan.find(
          (item) => item.scan_data_type.id != 13 && item.compliances.length > 0
        )
      )
        return [];

      if (
        // if scan is expected & there is comp filled in(13)
        rowData.scan_data_type.id == 6 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        rowData.Data.scan.find((item) => item.scan_data_type.id != 13)
      )
        return "expected";

      if (
        // if scan is rejected and there is comp filled in && there's compliances.length > 0 other than comp filled in
        rowData.scan_data_type.id == 15 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        rowData.Data.scan.find(
          (item) => item.scan_data_type.id != 13 && item.compliances.length > 0
        )
      )
        return [];

      if (
        // if scan is rejected and there is comp filled in and no expected scan
        rowData.scan_data_type.id == 15 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        !rowData.Data.scan.find((item) => item.scan_data_type.id == 6)
      )
        return "expected";

      if (
        // if scan is no show and there is comp filled in && there's compliances.length > 0 other than comp filled in
        rowData.scan_data_type.id == 7 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        rowData.Data.scan.find(
          (item) => item.scan_data_type.id != 13 && item.compliances.length > 0
        )
      )
        return [];

      if (
        // no show & comp filled in & no expected
        rowData.scan_data_type.id == 7 &&
        rowData.Data.scan.find((item) => item.scan_data_type.id == 13) &&
        !rowData.Data.scan.find((item) => item.scan_data_type.id == 6)
      )
        return "expected";
      else return rowData.Compliances;
    },
    hideModal(id) {
      // console.log("hidemodal");
      this.$bvModal.hide(id);
    },

    editVisit() {
      if (this.isEditVisit) {
        let todayDate = new Date(
          new Date().toLocaleString("en-US", {
            timeZone: this.preRegTimeZone,
          })
        );
        let selectedDateTime = this.dateValue;
        selectedDateTime?.setHours(
          this.timeValue?.getHours(),
          this.timeValue?.getMinutes(),
          this.timeValue?.getSeconds()
        );

        // date validations
        if (
          (!this.dateValue && this.timeValue) ||
          (this.dateValue &&
            moment(new Date(this.dateValue)).format("YYYY-MM-DD") <
              moment(todayDate).format("YYYY-MM-DD"))
        ) {
          // this.checkValidation = false;
          this.dateValidation = true;
        }

        // time validation
        if (this.dateValue && !this.timeValue) {
          // this.checkValidation = false;
          this.timeValidation = true;
        }
        // let dateString = todayDate.toISOString().slice(0, 10);
        if (
          moment(new Date(this.dateValue)).format("YYYY-MM-DD") <=
          moment(todayDate).format("YYYY-MM-DD")
        ) {
          let cHours = todayDate.getHours();
          let cMinutes = todayDate.getMinutes() + 5;
          if (cHours === this.timeValue?.getHours()) {
            if (this.timeValue?.getMinutes() < cMinutes) {
              // this.checkValidation = false;
              this.timeValidation = true;
            }
          } else if (this.timeValue?.getHours() < cHours) {
            // this.checkValidation = false;
            this.timeValidation = true;
          }
        }

        if (this.dateValidation || this.timeValidation) return;

        // console.log(
        //   moment.utc(new Date(this.dateValue)).format("YYYY-MM-DD"),
        //   moment.utc(this.timeValue).format("HH:mm:ss")
        // );

        const selectedDateStamp = Date.parse(
          moment(this.dateValue).format("YYYY-MM-DD")
        );
        let selectedDate;
        if (this.daysDiff != 0)
          selectedDate = new Date(
            selectedDateStamp - this.daysDiff * 24 * 60 * 60 * 1000
          );
        const finalDate = this.daysDiff != 0 ? selectedDate : this.dateValue;
        const utcTime = new Date(this.timeValue);
        utcTime.setTime(this.timeValue.getTime() + this.offset);
        const finalTime = utcTime;

        // console.log("final", finalDate, finalTime);
        this.isLoading = true;
        this.editExpectedVisit({
          visit_id: this.visitData.visit_id,
          entity_id: this.visitData.entity_id,
          visit_date: moment(finalDate).format("YYYY-MM-DD"),
          visit_time: moment(finalTime).format("HH:mm:ss"),
          notes: this.changeVisitReason,
        })
          .then(() => {
            this.$bvModal.hide("edit_delete_visit_modal");
            this.isLoading = false;
            this.changeVisitReason = "";
            this.dataGrid.refresh().then(function() {
              console.log("refreshed");
            });
          })
          .catch(() => {
            this.isLoading = false;
          });
      } else {
        this.isLoading = true;
        this.deleteExpectedVisit({
          visit_id: this.visitData.visit_id,
          entity_id: this.visitData.entity_id,
          notes: this.changeVisitReason,
        })
          .then(() => {
            this.$bvModal.hide("edit_delete_visit_modal");
            this.isLoading = false;
            this.changeVisitReason = "";
            this.dataGrid.refresh().then(function() {
              console.log("refreshed");
            });
          })
          .catch(() => {
            this.isLoading = false;
          });
      }
    },

    range(start, end) {
      return Array.from({ length: end - start + 1 }, (_, i) => i + start);
    },

    handleTimeChange() {
      this.timeValidation = false;
      this.dateValidation = false;
      const { dateValue, timeValue, changeVisitReason } = this;
      if (dateValue && timeValue && changeVisitReason) {
        this.checkValidation = true;
      } else {
        this.checkValidation = false;
      }

      const utcTime = new Date(this.timeValue);
      utcTime.setTime(this.timeValue.getTime() + this.offset); // today date utc
      const dateDiff =
        Date.parse(moment(new Date(this.timeValue)).format("YYYY-MM-DD")) -
        Date.parse(moment(utcTime).format("YYYY-MM-DD"));
      this.daysDiff = dateDiff / (60 * 60 * 24 * 1000);
    },

    disableDateBeforeCurrent(date) {
      let cDate = new Date(
        new Date().toLocaleString("en-US", {
          timeZone: this.preRegTimeZone,
        })
      );
      let currentYear = cDate.getFullYear();
      let currentMonth = cDate.getMonth();
      let currentDay = cDate.getDate();
      return date < new Date(currentYear, currentMonth, currentDay);
    },
    disableTimeBeforeCurrent(date) {
      const time = new Date(
        new Date(
          new Date().toLocaleString("en-US", {
            timeZone: this.preRegTimeZone,
          })
        ).getTime() +
          5 * 60000
      );
      const after5Mins = moment(new Date(time)).format("HH:mm:ss");
      const todayDate = moment(
        new Date(
          new Date().toLocaleString("en-US", {
            timeZone: this.preRegTimeZone,
          })
        )
      ).format("YYYY-MM-DD");
      const selectedTime = moment(new Date(date)).format("HH:mm:ss");
      return (
        moment(new Date(this.dateValue)).format("YYYY-MM-DD") == todayDate &&
        selectedTime < after5Mins
      );
    },

    showFillInComp(data) {
      const expectedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 6
      );
      // data.scan_data_type.id == 6;
      // console.log("expectedVisit", expectedVisit, data);
      if (
        expectedVisit &&
        (data.user_type.pre_registration_method == "REGISTRATION_ALLOWED" ||
          data.user_type.pre_registration_method == "PRE_REGISTERED_ONLY")
      ) {
        if (
          expectedVisit.journey_stage_id == "compliance_pending" ||
          expectedVisit.journey_stage_id == "compliance_failed" ||
          (expectedVisit.journey_stage_id == "ready_to_sign_in" &&
            data.scans.find(
              (item) =>
                item.scan_data_type.id == 13 || // compliance filled in status(13)
                (expectedVisit.metadata &&
                  expectedVisit.metadata.checks &&
                  expectedVisit.metadata.checks.length > 0) // all compliance is optional
            ))
        )
          return true;
      }
    },
    showCheckInBtn(data) {
      const expectedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 6
      );
      return expectedVisit ? false : true;
    },
    editDeleteVisit(data, isEdit) {
      // console.log("edit visit", data, isEdit);
      this.visitData = data;
      const expectedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 6 || item.scan_data_type.id == 7
      );
      this.isEditVisit = isEdit;
      if (isEdit) this.checkValidation = false;
      this.fullName = data.FullName;
      this.preRegTimeZone = data.area.site.timezone;

      let utcDate = new Date(
        new Date().toLocaleString("en-US", { timeZone: "UTC" })
      );
      let tzDate = new Date(
        new Date().toLocaleString("en-US", {
          timeZone: this.preRegTimeZone,
        })
      );
      this.offset = utcDate.getTime() - tzDate.getTime();

      this.dateValue = new Date(
        moment
          .utc(expectedVisit.scan_time)
          .tz(data.area.site.timezone)
          .format("YYYY-MM-DD HH:mm:ss")
      );

      this.timeValue = new Date(
        moment
          .utc(expectedVisit.scan_time)
          .tz(data.area.site.timezone)
          .format("YYYY-MM-DD HH:mm:ss")
      );

      // console.log("date0", this.dateValue, this.timeValue);

      setTimeout(() => {
        this.$bvModal.show("edit_delete_visit_modal");
      }, 500);
    },
    showManageVisitBtn(data) {
      console.log(data);
      const expectedOrRejectedVisit = data.scans.find(
        (item) =>
          item.scan_data_type.id == 6 ||
          (item.scan_data_type.id == 15 &&
            item.journey_stage_id == "rejected_by_admin") // grace period not over
      );
      const noShowVisit = data.scans.find(
        (item) => item.scan_data_type.id == 7
      ); // check grace period

      if (
        expectedOrRejectedVisit &&
        !noShowVisit &&
        data.user_type?.pre_registration_method ==
          "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED"
      )
        return true;
      return false;
    },
    getComplianceMsg(arr) {
      let msg = "";
      for (let i = 0; i < arr.length; i++) {
        msg += arr[i] + "\n";
      }
      return msg;
    },
    resetDate() {
      this.dateRange = [
        moment(new Date().setHours(0, 0, 0, 0))
          .utc()
          .format("YYYY-MM-DD HH:mm:ss"),
        moment(new Date().setHours(23, 59, 59, 999))
          .utc()
          .format("YYYY-MM-DD HH:mm:ss"),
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
    async customLoad() {
      if (this.userEmail !== "lt_techteam@visipoint.com" && !this.isEdit) {
        await this.onTableHeader({
          url: "/",
          // headers: reportHistoryColumns,
        });
        let value = this.getTableHeaders;
        // console.log("customLoad");
        // if (this.getTableFilters) {
        //   this.dateRange = JSON.parse(this.getTableFilters);
        //   this.dateChanged();
        // }
        // localStorage.getItem("dashboardGrid");

        if (value) {
          // value = JSON.parse(value);
          // value.searchText = '';
          value.pageIndex = 0;
          value.pageSize = 5;
          for (let i = 0; i < value.columns.length; i++) {
            if (
              value.columns[i].dataField == "ExpectedVisitTime" &&
              value.columns[i].visibleIndex == 19
            ) {
              value.columns[i].visibleIndex = 7;
            } else if (
              value.columns[i].dataField == "CurrentJourneyStage" &&
              value.columns[i].visibleIndex == 18
            ) {
              value.columns[i].visibleIndex = 5;
            } else if (
              value.columns[i].dataField == "currentReason"
              // && value.columns[i].visibleIndex == 19
            ) {
              value.columns[i].visibleIndex = 6;
            } else if (
              value.columns[i].dataField == "UserData" &&
              !this.showUserData
            ) {
              value.columns[i].visible = false;
            }
            // value.columns[i].filterValues = null;
            // value.columns[i].sortOrder = null;
          }
        }
        return value;
      }
    },

    customSave(gridState) {
      if (this.userEmail !== "lt_techteam@visipoint.com" && !this.isEdit) {
        gridState.pageIndex = 0;
        gridState.pageSize = 5;
        gridState.selectedRowKeys = [];
        let value = JSON.stringify(gridState);
        value = value.replace(',"selectedRowKeys":[]', "");

        if (!this.getTableHeaders) {
          this.createTableHeaders({
            url: "/",
            headers: value,
            filters: "[]",
          });
        } else if (value != JSON.stringify(this.getTableHeaders)) {
          this.updateTableHeaders({
            url: "/",
            headers: value,
            filters: "[]",
            // this.getTableFilters
            //   ? this.getTableFilters
            //   : JSON.stringify(this.dateRange),
          });
        }
        // console.log(
        //   "customSave vslue",
        //   // value,
        //   // JSON.stringify(this.getTableHeaders),
        //   value != JSON.stringify(this.getTableHeaders)
        // );
        // console.log("customsave headers", JSON.stringify(this.getTableHeaders));
      }
    },

    handlePropertyChange() {},
    // keyPressed(e) {
    //   console.log(e, this.visitNotes.length);
    //   if (this.visitNotes.length > 255) {
    //     e.preventDefault();
    //   }
    // },
    // calculateFilter(value, operation, target) {
    //   console.log("calc", value, operation, target);
    //   if (target === "headerFilter") {
    //     if (value) {
    //       return [
    //         ["CustomerStoreCity", "=", value],
    //         "or",
    //         ["CustomerStoreState", "=", value],
    //       ];
    //     }
    //   }
    //   return this.defaultCalculateFilterExpression.apply(this, arguments);
    // },
    openCheckInModal(data) {
      this.checkInStatus = data.Status;
      this.checkInData = data.Data;
      // console.log("kkk", this.checkInData);
      setTimeout(() => {
        this.$refs.checkInUser.$el.click();
      }, 400);
    },
    calculateActionBy(rowData) {
      let actionBy =
        rowData.action_by && rowData.scan_data_type.id != 6
          ? rowData.action_by
          : "-";
      try {
        const type = actionBy.type;
        if (type == "Admin" || type == "admin")
          return type + " - " + actionBy.fullName;
        else return type ? type : "-";
      } catch (e) {
        return "-";
      }
    },
    changeFullText(data, sub) {
      // console.log('changeFullText', data.id);
      const newNotes = this.trimText(
        data.originalVisitNotes,
        !data.showingFullText
      );
      if (sub) {
        data.notes = newNotes;
        data.showingFullText = !data.showingFullText;
        this.subGrid
          .getDataSource()
          .store()
          .push([
            {
              type: "update",
              key: { id: data.id },
              data: {
                showingFullText: !data.showingFullText,
                notes: newNotes,
              },
            },
          ]);
      } else {
        this.dataGrid
          .getDataSource()
          .store()
          .push([
            {
              type: "update",
              key: { visit_id: data.visit_id, user_id: data.user_id },
              data: {
                showingFullText: !data.showingFullText,
                visitNotes: newNotes,
              },
            },
          ]);
      }
    },
    trimText(data, showingFullText) {
      if (showingFullText) {
        return data;
      }
      return data && data !== "-" && data.length > 37
        ? `${data.slice(0, 37).trim()}...`
        : data;
    },
    getStatusData(rowData) {
      // console.log('rowdata', rowData);
      return {
        scans: rowData.scans,
        scan_data_type: rowData.scan_data_type,
      };
    },
    getCurrentReason(rowData) {
      if (rowData.scans) {
        const reasonExist = rowData.scans[0];
        return reasonExist ? reasonExist.reason : "-";
      }
    },
    validateUser(e) {
      // console.log("this.isWalkinUser", this.isWalkinUser, e);
      if (!this.isWalkinUser && this.isSystemUser && !e.value) return false;
      return true;
    },
    validatePhone(e) {
      // console.log("validatePhone", this.isWalkinUser, this.isSystemUser, e);
      // var key = e.validator.option("validationGroup").key;
      // var rowIndex = this.dataGrid.getRowIndexByKey(key);
      // this.dataGrid.getDataSource()._items[rowIndex].Phone = e.value;
      if (
        !this.isWalkinUser &&
        this.isSystemUser &&
        !e.value &&
        (!e.data.Email || e.data.countryCode)
      ) {
        // console.log('failed');
        return false;
      } else if (!e.value && e.data.countryCode) {
        return false;
      }
      return true;
      // console.log(this.dataGrid.option("formData").Phone);
    },
    validateEmail(e) {
      // console.log("validateEmail", this.isWalkinUser, this.isSystemUser, e);
      if (
        !this.isWalkinUser &&
        this.isSystemUser &&
        !e.value &&
        !e.data.Phone
      ) {
        // console.log('failed');
        return false;
      }
      return true;
      // console.log(this.dataGrid.option("formData").Phone);
    },
    validateLastName(e) {
      if (this.isWalkinUser) return true;
      else if (!e.value) return false;
      return true;
    },
    validateCountryCode(e) {
      // console.log('val cc', e);
      if (!e.value && e.data.Phone != this.phone) return false;
      // else if (!e.value) return false;
      return true;
    },
    dateChanged() {
      if (this.dateRangeLocal[0])
        this.dateRange[0] = moment(
          new Date(this.dateRangeLocal[0] + "T00:00:00.000")
        )
          .utc()
          .format("YYYY-MM-DD HH:mm:ss");
      if (this.dateRangeLocal[1])
        this.dateRange[1] = moment(
          new Date(this.dateRangeLocal[1] + "T23:59:59.999")
        )
          .utc()
          .format("YYYY-MM-DD HH:mm:ss");
      // console.log(this.dateRange[0], this.dateRange[1]);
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
              .format("YYYY-MM-DD HH:mm:ss A"),
            moment(new Date().setHours(23, 59, 59, 999))
              .utc()
              .format("YYYY-MM-DD HH:mm:ss A"),
          ]);
      }
      // console.log(
      //   "datechanged",
      //   this.dateRange,
      //   JSON.stringify(this.dateRange)
      //   // JSON.stringify(this.dateRange) != this.getTableFilters
      // );
      // let finalFilterObject;
      // if (JSON.stringify(this.dateRange) != this.getTableFilters)
      //   this.updateTableHeaders({
      //     url: "/",
      //     headers: JSON.stringify(this.getTableHeaders),
      //     filters: JSON.stringify(this.dateRange),
      //   });
      if (!this.dateRange[0]) {
        const i = this.multipleFilters.findIndex((item) => item["Date"]);
        // console.log("index", i);
        this.multipleFilters.splice(i, 1);
        // console.log(this.multipleFilters);
      } else {
        this.finalFilterObject["Date"] = {
          start: this.dateRange[0].replace(/\//g, "-"),
          end: this.dateRange[1].replace(/\//g, "-"),
        };
        // const filter = this.multipleFilters.find(item => item['Date']);
        // if (filter) {
        const i = this.multipleFilters.findIndex((item) => item["Date"]);
        this.multipleFilters.splice(i, 1);
        // console.log("finl", this.multipleFilters);
        // }
        this.multipleFilters.push(this.finalFilterObject);
        // console.log(this.finalFilterObject);
      }
      this.dataGrid.refresh().then(function() {
        console.log("refreshed");
      });
    },
    serverSideExport(e) {
      // if (e.itemData == "Excel")
      // console.log(e);
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting)
          columns.push(columnNames[i].dataField);
      }
      this.exportJobBE({
        type: e.itemData,
        headers: columns.reduce((accumulator, value) => {
          return { ...accumulator, [value]: value };
        }, {}),
        gridName: "Dashboard",
        entity_id: this.currentEntity.id,
        filterBy: this.finalFilterObject,
        orderBy: this.sortObject,
      });
    },
    checkInClick(e) {
      // console.log("e", e);
      e.event.preventDefault();
      this.$bvModal.show("dashboardAction");
      this.setData(e.row.data.Data);
      this.dataGrid.refresh().then(function() {
        console.log("refreshed");
      });
    },
    openCompModal(data, manageVisit) {
      this.modalLoading = true;
      this.$bvModal.show("visit_modal");
      this.setVisitApproved(null);
      this.setVisitRejected(null);
      this.setApproveVisit(false);
      this.setRejectVisit(false);
      this.selectComplianceCreated(null);
      this.visitRejected = false;
      this.visitApproved = false;
      this.visitModalTitle = manageVisit
        ? "Manage Visit"
        : "Fill in Compliance";
      this.manageVisit = manageVisit;
      this.visitData = data;
      // console.log("data", data);
      this.firstName = data.FirstName;
      this.lastName = data.LastName;
      this.id = data.user_id;
      this.visitId = data.visit_id;
      this.userTypeId = data.user_type_id;
      this.areaId = data.area.id;
      const rejectedVisit = data.scans.find(
        (item) =>
          item.scan_data_type.id == 15 &&
          item.journey_stage_id == "rejected_by_admin"
      );

      const approvedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 14
      );

      const expectedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 6
      );

      if (
        data.user_type.pre_registration_method ==
        "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED"
      ) {
        if (rejectedVisit) {
          this.visitRejected = true;
          this.action_by = rejectedVisit.action_by.fullName;
          this.scan_time = rejectedVisit.scan_time;
          this.rejectionReason = rejectedVisit.originalVisitNotes;
        } else if (
          expectedVisit &&
          approvedVisit &&
          expectedVisit.journey_stage_id == "ready_to_sign_in"
        ) {
          // Approved Visit
          this.visitApproved = true;
          this.action_by = approvedVisit.action_by.fullName;
          this.scan_time = approvedVisit.scan_time;
        }
      }
      this.fetchUserCompliance({
        user_id: data.user_id,
        user_type_id: data.user_type_id,
        area_id: data.area.id,
        visit_id: data.visit_id,
        entity_id: data.entity_id,
      }).then(() => {
        setTimeout(() => {
          setTimeout(() => {
            this.modalLoading = false;
            this.fetchAreaDocument({
              area_id: data.area.id,
              user_id: data.user_id,
            });
          }, 200);
        }, 500);
      });
    },
    openVisitNotes(visit_id, visitNotes) {
      this.visitNotes = this.visitNotesCopy =
        visitNotes !== "-" ? visitNotes : "";
      this.visit_id = visit_id;
      this.$bvModal.show("visitNotes");
    },
    addVisitNotes() {
      // console.log(this.visit_id, this.visitNotes, this.visitNotesCopy);
      if (!this.visitNotes) return;
      this.$store.dispatch("dailyLogbook/addVisitNotes", {
        visit_id: this.visit_id,
        notes: this.visitNotes,
      });
      this.dataGrid.refresh().then(function() {
        console.log("refreshed");
      });
      this.$bvModal.hide("visitNotes");
    },
    logPaste(event) {
      console.log("paste", event);
      // var clipboardData, pastedData;

      //   event.stopPropagation();
      //   event.preventDefault();

      //   clipboardData = event.clipboardData || window.clipboardData;
      //   pastedData = clipboardData.getData('Text');

      // var data = pastedData;

      // var rows = data.split("\n");
      // console.log("rows :" + rows);
      // for(var y in rows) {
      //   var cells = rows[y].split("\t");
      //   if(cells !== "" || cells !== null){
      //     console.log("cells :" + cells);
      //     console.log("customers :" + customers);
      //     customers.push({"FirstName":cells[0],"LastName":cells[1],"Age":cells[2],"Email":cells[3]});
      //   }
      // }
      // bindGrid();
    },
    setUserData(data) {
      this.setData({
        type: "report_document",
        data,
      });
    },
    getStatusvaccine(metdata) {
      let text = "Not Applicable";
      let status = false;
      metdata.map((data) => {
        if (data.type == "vaccine_document") {
          status = true;
        }
      });
      text = status ? "Unchecked" : "Not Applicable";
      return text;
    },
    setResetModal() {
      this.$store.dispatch("modal/setData", null);
      this.$bvModal.hide("add-edit-user");
    },
    onToggleVisible() {
      this.$bvModal.show("dashboardColumns");
    },
    onRowClicked() {
      return "";
    },
    vaccineDocumentText(docment) {
      let vaccine = null;
      if (docment.type == "covid_pcr") {
        vaccine = "Negative PCR";
      }
      if (docment.type == "covid_vaccine") {
        if (docment.scan_is_expiry) {
          vaccine = "Expired";
        } else {
          vaccine = "Vaccinated";
        }
      }
      return vaccine;
    },
    renderVaccineDocumentColor(type) {
      switch (type) {
        case "Vaccinated":
          return "text-primary font-weight-bold";
        case "Not Applicable":
          return "text-secondary";
        case "Expired":
          return "text-warning font-weight-bold";
        case "Negative PCR":
          return "text-success font-weight-bold";
        default:
          return "text-danger font-weight-bold";
      }
    },
    fetchTableHeaders() {
      this.onTableHeader({
        url: "/",
        headers: dashboardColumns,
      });
    },
    getScanTime(createdAt) {
      let userTimezone = moment.tz.guess();
      if (createdAt)
        return moment
          .utc(createdAt)
          .tz(userTimezone)
          .format("hh:mm");
      return "";
    },
    async exportPDF() {
      // console.log("dx", this.dataGrid.getVisibleColumns());
      await this.resetDashboardData();
      await this.getAll({
        sortObject: this.sortObject,
        finalFilterObject: this.finalFilterObject,
        limit: this.totalCount,
        isExporting: true,
      });
      // console.log("exportpdf");
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting)
          columns.push(columnNames[i].dataField);
      }
      // console.log("ff", columns);
      const doc = new jsPDF("landscape");
      // this.onSetLoading({ value: true });
      const { extractedData } = this;
      const headers = columns;
      this.pdfTableHeaders = headers;
      doc.autoTable({
        columns: this.pdfTableHeaders,
        body: extractedData("pdf"),
        styles: {
          fontSize: this.onSetPdfFont(this.pdfTableHeaders.length),
          cellWidth: "wrap",
        },
        didParseCell: (data) => {
          if (
            data.column.index === 0 &&
            data.cell.section === "body" &&
            headers?.includes("Image")
          ) {
            data.cell.styles.minCellHeight = 10;
            data.cell.styles.minCellWidth = 10;
            data.cell.text = "";
          }
        },
        didDrawCell: (data) => {
          // console.log('coor', data.cell.x, data.cell.y);
          // console.log('dataaa', data);
          if (
            data.column.index === 0 &&
            data.cell.section === "body" &&
            data.row.raw[0] != null
          ) {
            doc.addImage(
              data.row.raw[0],
              "JPEG",
              data.cell.x + 2,
              data.cell.y + 2,
              5,
              5
            );
          }
        },
      });
      doc.save("Dashboard.pdf");
      // this.onSetLoading({ value: false });

      // const doc = new jsPDF();
      // exportDataGridToPdf({
      //   jsPDFDocument: doc,
      //   component: this.dataGrid,
      // }).then(() => {
      //   doc.save("Dashboard.pdf");
      // });
    },
    exportXLSX() {
      this.isExport = true;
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
            "Dashboard.xlsx"
          );
          this.isExport = false;
        });
      });
    },
    exportCSV() {
      this.dataGrid.beginUpdate();
      this.dataGrid.columnOption("Image", "visible", false);

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet("Main sheet");

      exportDataGrid({
        component: this.dataGrid,
        worksheet: worksheet,
        customizeCell: ({ gridCell, excelCell }) => {
          if (gridCell.rowType === "data") {
            if (
              gridCell.column.dataField === "Departure" ||
              gridCell.column.dataField === "Arrival" ||
              gridCell.column.dataField === "ExpectedVisitTime"
            ) {
              if (gridCell.value)
                excelCell.value = moment(new Date(gridCell.value)).format(
                  "DD/MM/YYYY - hh:mm:ss A"
                );
              // excelCell.font = { name: "Arial", size: 12 };
              // excelCell.alignment = { horizontal: "left" };
            }
          }
        },
      }).then(() => {
        workbook.csv.writeBuffer().then((buffer) => {
          saveAs(
            new Blob([buffer], { type: "application/octet-stream" }),
            "Dashboard.csv"
          );
          this.dataGrid.columnOption("Image", "visible", true);
          this.dataGrid.endUpdate();
        });
      });
      // e.cancel = true;
    },
    onItemClick(e) {
      if (e.itemData == "Excel") this.exportXLSX();
      else if (e.itemData == "CSV") this.exportCSV();
      else if (e.itemData == "PDF") this.exportPDF();
    },
    onCellPrepared(e) {
      if (e.rowType === "data" && e.column.command === "edit") {
        if (e.row.data?.user?.current_entity?.is_active == 0) {
          e.cellElement.innerText = " - ";
        }
      }
    },
    // editStart(e) {
    //   console.log("edit start", e);
    //   this.isEdit = true;
    // },
    // onCellPrepared(e) {
    // console.log("prepared", e);
    // console.log(
    //   this.dataGrid
    // );
    // if (this.isEdit && e.rowType === "data") {
    //   e.cellElement.style.backgroundColor = "rgba(98, 215, 172, 0.13)";
    // }
    // },
    start(e) {
      this.editingVisitId = e.data.visit_id;
      if (e.data.Data.user.is_undefined_user || this.isSelectionMode) {
        e.cancel = true;
      }
      // this.hasEmail = !!e.data.Email;
      // this.hasPhone = !!e.data.Phone;
      this.visit_id = e.key.visit_id;
      this.email = e.data.Email;
      this.isWalkinUser = e.data.Data.user.is_default_user;
      this.phone = e.data.Phone;
      // e.data.user_id == e.data.entity_id + "-" + e.data.user_type_id;
      // console.log("isWalkinUser", this.isWalkinUser);
      this.isSystemUser = e.data.user.system_user;
      // console.log("isSystemUser", this.isSystemUser);
      this.isEdit = true;
      this.editedUser = e.data;
    },
    updateRow(event) {
      let formData = new FormData();
      this.isEdit = false;
      // console.log("event", event, this.editedUser);
      const row = this.dataGrid
        .getDataSource()
        ._items.find((item) => item.visit_id == event.key.visit_id);
      // console.log("row", row);
      const { updateUserAction, addUserWalkin } = this;
      const entity_id = store.getters["authfack/currentEntity"].id;
      // console.log(' entity_id',  entity_id)
      // const update = true;
      const { user_user_id, user_type_id, system_user, password } = row.user;
      const FirstName = event.data.FirstName
        ? event.data.FirstName
        : row.FirstName;
      const LastName = event.data.LastName ? event.data.LastName : row.LastName;
      const RFID =
        event.data.RFID || event.data.RFID == ""
          ? event.data.RFID
          : row.RFID
          ? row.RFID.map((rfid) => {
              return rfid.rfid_number;
            })
          : null;
      const companyName =
        event.data.companyName || event.data.companyName == ""
          ? event.data.companyName
          : row.companyName;
      const vehicleRegistration =
        event.data.vehicleRegistration || event.data.vehicleRegistration == ""
          ? event.data.vehicleRegistration
          : row.vehicleRegistration;
      const phone =
        event.data.countryCode ||
        event.data.Phone == "" ||
        (event.data.Phone && event.data.Phone.length > 0)
          ? event.data.countryCode
            ? event.data.countryCode + "" + event.data.Phone
            : event.data.Phone
          : row.Phone
          ? row.Phone
          : null;
      const email =
        event.data.Email == "" ||
        (event.data.Email && event.data.Email.length > 0)
          ? event.data.Email
          : row.Email;
      let data;
      if (this.isWalkinUser) {
        let length = 8,
          charset =
            "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
          retVal = "";
        let i = 0,
          n = charset.length;
        for (; i < length; ++i) {
          retVal += charset.charAt(Math.floor(Math.random() * n));
        }
        data = {
          entity_id,
          user_user_id: "VP-" + retVal,
          first_name: FirstName,
          last_name: LastName,
          email,
          user_type_id,
          system_user: 0,
          password,
          company_name: companyName,
          vehicle_registration: vehicleRegistration,
          visit_id: this.editedUser.visit_id,
        };
        if (RFID) data.rfid_number = RFID;
        if (phone) data.phone = phone;
      } else {
        data = {
          entity_id,
          user_user_id,
          first_name: FirstName,
          last_name: LastName,
          email,
          user_type_id,
          system_user,
          password,
          company_name: companyName,
          rfid_number: RFID,
          phone,
          vehicle_registration: vehicleRegistration,
          // visit_id: this.editedUser.visit_id,
        };
        // if (RFID) data.rfid_number = RFID;
        // if (phone) data.phone = phone;
      }
      formData.append("entity_id", data.entity_id);
      formData.append("user_user_id", data.user_user_id);
      formData.append("first_name", data.first_name);
      formData.append("last_name", data.last_name);
      if (!this.isWalkinUser || data.email)
        formData.append("email", data.email ? data.email : null);
      formData.append("user_type_id", data.user_type_id);
      formData.append("system_user", data.system_user);
      formData.append("password", data.password);
      formData.append(
        "company_name",
        data.company_name ? data.company_name : ""
      );
      if (!this.isWalkinUser || data.rfid_number) {
        if (data.rfid_number?.length) {
          for (let i = 0; i < data.rfid_number.length; i++) {
            formData.append("rfid_number[]", data.rfid_number[i]);
          }
        } else {
          formData.append("rfid_number", "");
        }
      }
      if (!this.isWalkinUser || data.phone)
        formData.append("phone", data.phone ? data.phone : "");
      formData.append(
        "vehicle_registration",
        data.vehicle_registration ? data.vehicle_registration : ""
      );
      if (this.isWalkinUser) formData.append("visit_id", data.visit_id);

      this.isWalkinUser
        ? addUserWalkin({ user: formData })
        : updateUserAction({ id: event.key.user_id, user: formData });

      this.editingVisitId = null;
      setTimeout(() => {
        this.dataGrid.refresh().then(function() {
          console.log("refreshed");
        });
      }, 3000);
    },
    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
      // this.dateRange = [];
      // this.dateChanged();
    },
    contentReady(e) {
      // console.log("ready", e);
      let sortedExp = this.getSortedColumns();
      let filterExp = e.component.getCombinedFilter();
      if (filterExp || sortedExp) {
        this.showClearAll = true;
      } else {
        this.showClearAll = false;
      }
      if (this.pageInit) this.setColumnChooserPosition();
    },
    getSortedColumns() {
      let allColumns = Array.from(
        Array(this.dataGrid.columnCount()).keys()
      ).map((index) => this.dataGrid.columnOption(index));
      allColumns = allColumns.find((col) => col.sortIndex != null);
      return allColumns;
    },
    visitNotesChanged(e) {
      // console.log('visitNotesChanged', e.target.value);
      this.visitNotes = e.target.value;
      if (!e.target.value) this.isDisabled = true;
      else this.isDisabled = false;
    },
    editVisitNotesChanged(e) {
      // console.log('visitNotesChanged', e.target.value);
      this.changeVisitReason = e.target.value.trim();
      this.handleTimeChange();
    },
    onEditorPreparing(e) {
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
      // setTimeout(() => {
      //   const el = document.querySelectorAll(".dx-link-edit");
      // if(this.isSelectionMode){
      //   if (el){
      //     el?.forEach(e=>{
      //       e.classList.add("dx-state-disabled")
      //     })
      //   }
      // }
      // }, 0);

      // let dataGrid = e.component;
      if (e.command === "select") {
        if (e.parentType === "dataRow" && e.row) {
          console.log("row", e.row.data);
          if (!this.checkIfSelectable(e.row.data)) {
            e.editorOptions.disabled = true;
          }
          if (this.disableCheckbox(e.row.data)) {
            e.editorOptions.disabled = true;
            e.editorOptions.readOnly = true;
          }
        }
      }
    },
    // onRowDblClick(e) {
    //   // console.log("onRowDblClick", e);
    //   this.dataGrid.editRow(e.rowIndex);
    //   this.dataGrid.deselectAll();
    // },
    onRowPrepared(e) {
      console.log("row prep");
      // if(e.rowType=='data' && e.isSelected){
      // e.rowElement.classList.remove("dx-selection");
      // }
      if (e.rowType === "data" && e.data.Data.user.is_undefined_user) {
        e.rowElement.classList.add("hideButton");
      }
      if (
        e.data &&
        e.data.CurrentJourneyStageID &&
        (e.data.CurrentJourneyStageID == "waiting_for_admin_approval" ||
          e.data.CurrentJourneyStageID ==
            "waiting_for_admin_approval_compliance_failed")
      ) {
        e.rowElement.classList.add("waiting-for-approval-style");
      }
      // setTimeout(() => {
      //   const el = document.querySelectorAll(".dx-link-edit");
      // if(this.isSelectionMode){
      //   if (el){
      //     el?.forEach(e=>{
      //       e.classList.add("dx-state-disabled")
      //     })
      //   }
      // }
      // }, 0);
    },
    setColumnChooserPosition() {
      // this.dataGrid.showColumnChooser();
      this.pageInit = false;
      // console.log("columnChooserView");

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
    changeTemperature() {
      // console.log("change", this.selectedTempreture);
      // this.dashboardData.length > 0
      //   this.dashboardData.map((row) => {
      //     switch (this.selectedTempreture) {
      //       case "f":
      //         if (row.unit == "c") {
      //           row.unit = "f";
      //           row.deg = row.deg * (9 / 5) + 32;
      //           row.Temperature = Math.round(row.deg * 10) / 10 + " °F";
      //         }
      //         break;
      //       case "c":
      //         if (row.unit == "f") {
      //           row.unit = "c";
      //           row.deg = (row.deg - 32) * (5 / 9);
      //           row.Temperature = Math.round(row.deg * 10) / 10 + " °C";
      //         }
      //         break;
      //       case "default":
      //         row.unit = row.defaultUnitType;
      //         row.deg = row.defaultDeg;
      //         return (row.Temperature = row.defaultDeg + row.defaultUnit);
      //       default:
      //         break;
      //     }

      //     // scans
      //     row.scans.map(scan => {
      //       switch (this.selectedTempreture) {
      //         case "f":
      //           if (scan.unit == "c") {
      //             scan.unit = "f";
      //             scan.deg = scan.deg * (9 / 5) + 32;
      //             scan.Temperature = Math.round(scan.deg * 10) / 10 + " °F";
      //           }
      //           break;
      //         case "c":
      //           if (scan.unit == "f") {
      //             scan.unit = "c";
      //             scan.deg = (scan.deg - 32) * (5 / 9);
      //             scan.Temperature = Math.round(scan.deg * 10) / 10 + " °C";
      //           }
      //           break;
      //         case "default":
      //           scan.unit = scan.defaultUnitType;
      //           scan.deg = scan.defaultDeg;
      //           return (scan.Temperature = scan.defaultDeg + scan.defaultUnit);
      //         default:
      //         break;
      //     }
      //     });
      //   });
      //   this.dataGrid.refresh().then(function() {
      //     console.log('refreshed temps');
      //   });

      this.dataGrid.getDataSource()._items.map((row) => {
        switch (this.selectedTempreture) {
          case "f":
            if (row.unit == "c") {
              this.dataGrid
                .getDataSource()
                .store()
                .push([
                  {
                    type: "update",
                    key: { visit_id: row.visit_id, user_id: row.user_id },
                    data: { unit: "f", deg: row.deg * (9 / 5) + 32 },
                  },
                ]);
              row.unit = "f";
              row.deg = row.deg * (9 / 5) + 32;
              row.Temperature = Math.round(row.deg * 10) / 10 + " °F";
              this.dataGrid
                .getDataSource()
                .store()
                .push([
                  {
                    type: "update",
                    key: { visit_id: row.visit_id, user_id: row.user_id },
                    data: {
                      Temperature: Math.round(row.deg * 10) / 10 + " °F",
                    },
                  },
                ]);

              this.tempHeaderFilter = [
                {
                  name: "<= 90",
                  id: [0, 90],
                },
                {
                  name: "90 - 94",
                  id: [90, 94],
                },
                {
                  name: "94 - 100",
                  id: [94, 100],
                },
                {
                  name: ">= 100",
                  id: [100, 150],
                },
              ];
            }
            break;
          case "c":
            if (row.unit == "f") {
              this.dataGrid
                .getDataSource()
                .store()
                .push([
                  {
                    type: "update",
                    key: { visit_id: row.visit_id, user_id: row.user_id },
                    data: { unit: "c", deg: (row.deg - 32) * (5 / 9) },
                  },
                ]);
              row.unit = "c";
              row.deg = (row.deg - 32) * (5 / 9);
              row.Temperature = Math.round(row.deg * 10) / 10 + " °C";
              this.dataGrid
                .getDataSource()
                .store()
                .push([
                  {
                    type: "update",
                    key: { visit_id: row.visit_id, user_id: row.user_id },
                    data: {
                      Temperature: Math.round(row.deg * 10) / 10 + " °C",
                    },
                  },
                ]);
              this.tempHeaderFilter = [
                {
                  name: "<= 30",
                  id: [0, 30],
                },
                {
                  name: "30 - 34",
                  id: [30, 34],
                },
                {
                  name: "34 - 40",
                  id: [34, 40],
                },
                {
                  name: ">= 40",
                  id: [40, 50],
                },
              ];
            }
            break;
          case "default":
            this.dataGrid
              .getDataSource()
              .store()
              .push([
                {
                  type: "update",
                  key: { visit_id: row.visit_id, user_id: row.user_id },
                  data: { unit: "c", deg: (row.deg - 32) * (5 / 9) },
                },
              ]);
            row.unit = "c";
            row.deg = (row.deg - 32) * (5 / 9);
            row.Temperature = Math.round(row.deg * 10) / 10 + " °C";
            this.dataGrid
              .getDataSource()
              .store()
              .push([
                {
                  type: "update",
                  key: { visit_id: row.visit_id, user_id: row.user_id },
                  data: { Temperature: Math.round(row.deg * 10) / 10 + " °C" },
                },
              ]);
            return (this.tempHeaderFilter = [
              {
                name: "<= 30",
                id: [0, 30],
              },
              {
                name: "30 - 34",
                id: [30, 34],
              },
              {
                name: "34 - 40",
                id: [34, 40],
              },
              {
                name: ">= 40",
                id: [40, 50],
              },
            ]);
          default:
            break;
        }

        // scans
        row.scans.map((scan) => {
          if (scan.deg)
            switch (this.selectedTempreture) {
              case "f":
                if (scan.unit == "c") {
                  scan.unit = "f";
                  scan.deg = scan.deg * (9 / 5) + 32;
                  scan.Temperature = Math.round(scan.deg * 10) / 10 + " °F";
                }
                break;
              case "c":
                if (scan.unit == "f") {
                  scan.unit = "c";
                  scan.deg = (scan.deg - 32) * (5 / 9);
                  scan.Temperature = Math.round(scan.deg * 10) / 10 + " °C";
                }
                break;
              case "default":
                scan.unit = scan.defaultUnitType;
                scan.deg = scan.defaultDeg;
                return (scan.Temperature = scan.defaultDeg + scan.defaultUnit);
              default:
                break;
            }
        });
      });
      this.dataGrid.refresh("changesOnly");
    },
    extractedData(type) {
      const { dashboardData } = this;
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting)
          columns.push(columnNames[i].dataField);
      }
      const columnsObject = columns.reduce((a, v) => ({ ...a, [v]: v }), {});
      // console.log("columnsObject", columnsObject);
      const data = dashboardData;
      // console.log("extracteddata", dashboardData);
      return data && data.length > 0
        ? data.map((row) => {
            ["data", "Data", "Compliances"].forEach((e) => delete row[e]); // reomve unexported columns
            // const keys = Object.keys(row);
            const filterdRow = {};
            columns.forEach((key) => {
              if (key in columnsObject) {
                return (filterdRow[key] = row[key]);
              }
            });

            return type == "pdf" ? Object.values(filterdRow) : filterdRow;
          })
        : [];
    },
    onSetPdfFont(length) {
      if (length >= 10) {
        return 4;
      } else if (length >= 8) {
        return 6;
      } else {
        return 8;
      }
    },

    checkPermissions(data) {
      if (
        (data.scan_data_type.id == 6 && !data.haveExpectedPermittedUserType) ||
        (data.scan_data_type.id != 6 && !data.havePermittedUserType)
      ) {
        if (data.scans.find((item) => item.scan_data_type.id == 6)) {
          // has expected scan
          const expectedScan = data.scans.find(
            (item) => item.scan_data_type.id == 6
          );
          let userTimezone = moment.tz.guess();
          if (
            moment
              .utc(new Date(Date.now()))
              .tz(userTimezone)
              .format("YYYY-MM-DD") <
            moment
              .utc(expectedScan.scan_time)
              .tz(userTimezone)
              .format("YYYY-MM-DD")
          )
            return true;
          return false;
        }
      }
      return false;
    },
    cantEnterArea(data) {
      if (!data.havePermittedUserType) {
        const arr1 = ["16", "1", "5", "4", "8"]; // [Rejected, Checked in, Denied, Signed out / Auto signed out]
        const arr2 = ["1", "5", "4", "8"]; // [Checked in, Denied, Signed out / Auto signed out]
        const visitRejected = data.scans.find(
          (item) => item.scan_data_type.id == 15
        );
        const expectedScan = data.scans.find(
          (item) => item.scan_data_type.id == 6
        );
        const visitDeleted = data.scans.find(
          (item) => item.scan_data_type.id == 12
        );
        const noShow = data.scans.find((item) => item.scan_data_type.id == 7);
        // if (data.scan_data_type.id == 6) return true;
        if (
          arr1.includes(data.scan_data_type.id) &&
          visitRejected &&
          !expectedScan
        )
          return true;
        else if (arr2.includes(data.scan_data_type.id) && !expectedScan)
          return true;
        else if (
          (data.scan_data_type.id == 17 && visitDeleted) ||
          (data.scan_data_type.id == 7 && noShow) ||
          (data.scan_data_type.id == 6 && noShow)
        )
          return true;
        else return false;
      }
      return false;
    },
    disableCheckbox(data) {
      if (!data.havePermittedUserType && data.isGracePeriodExpired) {
        const arr1 = ["16", "1", "5", "4", "8"]; // [Rejected, Checked in, Denied, Signed out / Auto signed out]
        const arr2 = ["1", "5", "4", "8"]; // [Checked in, Denied, Signed out / Auto signed out]
        const visitRejected = data.scans.find(
          (item) => item.scan_data_type.id == 15
        );
        const expectedScan = data.scans.find(
          (item) => item.scan_data_type.id == 6
        );
        const visitDeleted = data.scans.find(
          (item) => item.scan_data_type.id == 12
        );
        const noShow = data.scans.find((item) => item.scan_data_type.id == 7);
        // if (data.scan_data_type.id == 6) return true;
        if (
          arr1.includes(data.scan_data_type.id) &&
          visitRejected &&
          !expectedScan
        )
          return true;
        else if (arr2.includes(data.scan_data_type.id) && !expectedScan)
          return true;
        else if (
          (data.scan_data_type.id == 17 && visitDeleted) ||
          (data.scan_data_type.id == 7 && noShow) ||
          (data.scan_data_type.id == 6 && noShow)
        )
          return true;
        else return false;
      }
      return false;
    },
  },
  directives: {
    hide(el, binding) {
      el.style.display = binding.value ? "none" : "";
    },
  },
  mounted() {
    window.addEventListener("unload", this.resetFilterValues());
    // this.fetchTableHeaders();
    // console.log("getTableHeaders", this.getTableHeaders);
    // console.log("multipleFilters", this.multipleFilters);
    this.getCounts();
    this.fetchComplianceList();
    this.fetchDocuments();
    this.fetchUserTypes().then((data) => {
      // console.log('dataaaaaa', data);
      if (data.data) {
        data.data.map((userType) => {
          this.userTypeHeaderFilter.push({
            text: userType.name,
            value: ["UserType", "contains", [userType.id]],
          });
        });
      }
    });
    const { resetSelectedRows, currentEntity } = this;
    if (currentEntity.setting && currentEntity.setting.length > 0) {
      currentEntity.setting.forEach((row) => {
        if (row.name == "temperature_display_unit_for_company") {
          this.selectedTempreture = row.pivot ? row.pivot.value : "c";
        }
      });
    }
    resetSelectedRows();
  },
  destroyed() {
    // this.resetTableHeaders();
    this.resetFilterValues();
    this.onResetModal();
  },
  beforeMount() {
    this.checkVaccinePCRColumnAppearance();

    // this.fetchAreasWithSession();
    // this.fetchSites();

    this.userRole = this.getUserRole.name.toLowerCase();
    // console.log(this.userRole)
    this.showUserData =
      this.userRole != "employee" && this.userRole != "fire warden";
  },
};
</script>

<template>
  <Layout>
    <!-- exporting -->
    <b-modal
      id="exportingProgress"
      hide-footer
      hide-header
      size="lg"
      :scrollable="false"
    >
      <ExportProgress />
    </b-modal>

    <!-- dashboard compliances  -->
    <b-modal
      id="dashboardCompliances"
      hide-footer
      hide-header
      size="md"
      scrollable
    >
      <Compliances />
    </b-modal>

    <!-- action modal -->
    <b-modal
      id="dashboardActionOne"
      scrollable
      hide-footer
      hide-header
      size="md"
    >
      <UserCheckinAction :parentGrid="'dashboard'" @submitted="checkInSubmit" />
    </b-modal>

    <!-- ACL error modals -->

    <!-- Unpermitted all users modals  -->
    <b-modal
      id="allAttendanceMode"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAllAttendanceMode />
    </b-modal>

    <b-modal
      id="allExpected"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAllExpected />
    </b-modal>

    <b-modal
      id="allHost"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAllHost />
    </b-modal>

    <b-modal
      id="allExpectedNotToday"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAllExpectedNotToday />
    </b-modal>

    <!-- Unpermitted and permitted users modals  -->
    <b-modal
      id="someAttendanceMode"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAttendanceMode />
    </b-modal>

    <b-modal
      id="someExpected"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedExpected />
    </b-modal>

    <b-modal
      id="someExpectedNotToday"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedExpectedNotToday />
    </b-modal>

    <b-modal
      id="someHost"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedHost />
    </b-modal>

    <!-- All users unpermitted -->
    <!-- <b-modal
      id="unpermittedAllUsers"
      hide-footer
      hide-header
      size="lg"
      scrollable
      no-close-on-backdrop
    >
      <UnpermittedAllUsers />
    </b-modal> -->

    <!-- Some users unpermitted -->
    <!-- <b-modal
      id="unpermittedUsers"
      hide-footer
      size="lg"
      scrollable
      hide-header
      no-close-on-backdrop
    >
      <UnpermittedUsers
      />
    </b-modal> -->

    <!-- Attendance Mode Denied Access -->
    <b-modal
      id="attendanceModeDeniedAccess"
      hide-footer
      size="lg"
      scrollable
      hide-header
      no-close-on-backdrop
    >
      <AttendanceModeDeniedAccess />
    </b-modal>

    <!-- Signin mass action -->
    <b-modal
      id="signinMassaction"
      hide-footer
      hide-header
      size="md"
      :scrollable="false"
    >
      <MassactionIndex :selectedUsers="selectedRowsData" />
    </b-modal>

    <!-- list view modal  -->
    <Modal :title="'View List Settings'" modalID="dashboardColumns">
      <template>
        <ColumnsSwitcher
          :vaccineColumn="getVaccinePCRColumnAppearance"
          grid="dashboard"
          :tableHeaders="getTableHeaders"
          url="/"
          modalID="dashboardColumns"
          :fetchTableHeaders="fetchTableHeaders"
        />
      </template>
    </Modal>

    <!-- scan modal -->
    <Modal title="Scan Data Types" modalID="scanDataTypes" :scrollable="true">
      <div>
        <div
          class="p-2 border mb-2"
          v-for="(scan, index) in getModalData"
          :key="scan ? scan.id : index"
        >
          <div v-if="scan && scan.scan_data_type">
            <div class="d-flex align-items-center">
              <h5
                class="mb-0"
                :class="
                  scan.scan_data_type.name == `Checked in`
                    ? 'in-color'
                    : 'out-color '
                "
              >
                {{ scan.scan_data_type.name }}
              </h5>
              <i
                class="mdi mdi-account-arrow-left status-icon mx-2"
                :class="
                  scan.scan_data_type.name == `Checked in`
                    ? `in-color`
                    : `out-color `
                "
              ></i>
            </div>
            <div class="d-flex align-items-center justify-content-between">
              <p class="mb-0 text-secondary">
                {{ scan.input_method.name }}
              </p>
              <p class="mb-0 text-secondary w-25 no-wrap">
                {{ scan.user_type ? scan.user_type.name : "-" }}
              </p>
              <p class="mb-0 text-secondary time">
                {{ getScanTime(scan.created_at) }}
              </p>
              <p class="mb-0 text-secondary area" v-if="scan && scan.device">
                {{ scan.device.name }}
              </p>
              <p class="mb-0 text-secondary area">
                {{ scan.failed_message }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Modal>

    <!-- vaccine details  -->
    <b-modal
      id="vaccineDetailsModal"
      class="popover-modal"
      hide-header
      hide-footer
      no-close-on-esc
      :scrollable="true"
      ref="vaccineDetailsModal"
    >
      <VaccineDetails />
    </b-modal>

    <!-- Fill in Compliance & Manage Visit -->
    <b-modal
      id="visit_modal"
      scrollable
      hide-header
      hide-footer
      no-close-on-esc
      ref="visit_modal"
    >
      <div
        :class="{
          'modal-topheader-left': getApproveVisit || getRejectVisit,
          'modal-topheader': !getApproveVisit && !getRejectVisit,
        }"
      >
        <div class="modal-toptitle">
          <p
            :class="{
              'modal-title-left': getApproveVisit || getRejectVisit,
              'modal-title': !getApproveVisit && !getRejectVisit,
            }"
          >
            {{ visitModalTitle }}
          </p>

          <svg
            style="margin-right: 33px; float: right; margin-top: -30px"
            @click="hideModal('visit_modal')"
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
      </div>
      <ComplianceFillIn
        :modalLoading="modalLoading"
        :firstName="firstName"
        :lastName="lastName"
        :id="id"
        :visitId="visitId"
        :manageVisit="manageVisit"
        :visitRejected="visitRejected"
        :visitApproved="visitApproved"
        :scan_time="scan_time"
        :action_by="action_by"
        :rejectionReason="rejectionReason"
        :userTypeId="userTypeId"
        :areaId="areaId"
        :onlineCompliance="false"
      />
    </b-modal>

    <AlertFoundActiveSession />
    <PageHeader :title="title" :items="items" />
    <div class="row">
      <div class="col-xl-4"></div>
    </div>
    <!-- Counts -->
    <!-- <div class="users-scan-wrapper mb-3" v-if="dashboardCounts">
      <div class="d-flex gap">
        <div class="total-scan scan-box">
          <div class="scan-info m-auto">
            <h5 class="scan-item no-wrap">Checked in Now</h5>
            <p class="mb-0 scan-item-two text-center">
              {{ dashboardCounts.signedInNow }}
            </p>
            <h5 class="scan-item-user m-auto no-wrap">Users</h5>
          </div>
        </div>
        <div class="today-scan scan-box">
          <div class="scan-info m-auto">
            <h5 class="scan-item no-wrap">Checked in Today</h5>
            <p class="mb-0 scan-item-two text-center">
              {{ dashboardCounts.signedInToday }}
            </p>
            <h5 class="scan-item-user m-auto no-wrap">Users</h5>
          </div>
        </div>
        <div
          class="staff-scan scan-box"
          v-for="(userType, propertyName, i) in dashboardCounts.userType"
          :key="i"
        >
          <div class="scan-info m-auto">
            <h5 class="scan-item">{{ propertyName }}</h5>
            <p class="mb-0 scan-item-two text-center">{{ userType }}</p>
            <h5 class="scan-item-user m-auto no-wrap">Users</h5>
          </div>
        </div>
      </div>
    </div> -->

    <!-- grid -->
    <section class="dashboard-white-bg-sec dashboard-grid">
      <DxDataGrid
        id="gridContainer"
        :ref="dataGridRef"
        :data-source="dataStore"
        :remote-operations="true"
        :showBorders="false"
        :columnAutoWidth="true"
        :allowColumnReordering="true"
        :allowColumnResizing="true"
        :rowAlternationEnabled="false"
        :showColumnLines="true"
        :showRowLines="true"
        :repaint-changes-only="true"
        :two-way-binding-enabled="true"
        :selected-row-keys="selectedRowKeys"
        @editing-start="start($event)"
        @edit-canceling="isEdit = false"
        @edit-canceled="
          isEdit = false;
          editingVisitId = null;
        "
        @saved="
          isEdit = false;
          editingVisitId = null;
        "
        @row-updated="updateRow($event)"
        @content-ready="contentReady($event)"
        @editor-preparing="onEditorPreparing($event)"
        @row-prepared="onRowPrepared($event)"
        @option-changed="handlePropertyChange"
        @initialized="onInitialized($event)"
        @selection-changed="onSelectionChanged"
        @cell-prepared="onCellPrepared"
        :selectedRowKeys.sync="selectedRows"
        @focused-row-changed="focusChanged"
      >
        <DxScrolling :use-native="true" />
        <DxEditing
          :use-icons="false"
          :allow-updating="true"
          :allow-adding="false"
          :allow-deleting="false"
          mode="row"
        />

        <DxStateStoring
          :enabled="true"
          type="custom"
          :customLoad="customLoad"
          :customSave="customSave"
          storage-key="dashboardGrid"
        />

        <DxPaging :page-size="5" />
        <DxPager
          :visible="true"
          :allowed-page-sizes="[5, 10, 25, 50, 100]"
          :display-mode="'full'"
          :show-page-size-selector="true"
          :show-info="true"
          :show-navigation-buttons="true"
        />

        <DxSelection mode="multiple" :select-all-mode="'page'" />

        <DxFilterRow :visible="true" />
        <!-- <DxFilterRow :visible="true" :apply-filter="currentFilter"/> -->

        <DxHeaderFilter :visible="true" />

        <!-- <DxSearchPanel :visible="true" placeholder="Search..."/> -->

        <DxColumnChooser :enabled="true" mode="select" />

        <!-- <DxGrouping :context-menu-enabled="true"/>
      <DxGroupPanel :visible="true"/> -->

        <DxExport :enabled="true" :allow-export-selected-data="false" />

        <DxToolbar v-show="!isSelectionMode">
          <!-- <DxItem name="groupPanel"/> -->
          <DxItem template="columnButtonTemplate" location="before" />
          <DxItem template="exportButtonTemplate" location="before" />
          <DxItem template="dateFilterTemplate" location="before" />
          <DxItem template="clearAllTemplate" location="before" />
          <DxItem template="tempUnitsTemplate" location="after" />
          <!-- <DxItem template="exportCSVTemplate"/>
        <DxItem template="exportExcelTemplate"/>
        <DxItem template="exportPDFTemplate"/> -->
          <!-- <DxItem name="searchPanel"/> -->
        </DxToolbar>

        <DxToolbar v-if="isSelectionMode">
          <DxItem template="visitsSelectedCount" location="before" />
          <DxItem
            v-if="commonActions && commonActions.includes('Manage visit')"
            template="manageVisitTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions && commonActions.includes('Approve')"
            template="approveTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions && commonActions.includes('Reject')"
            template="rejectTemplate"
            location="before"
          />
          <DxItem
            v-if="
              commonActions &&
                (commonActions.includes('Manage visit') ||
                  commonActions.includes('Approve') ||
                  commonActions.includes('Reject'))
            "
            template="lineTemplate"
            location="before"
          />
          <!-- <DxItem
            v-if="commonActions.includes('Edit')"
            template="editTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions.includes('Delete')"
            template="deleteTemplate"
            location="before"
          /> -->
          <DxItem
            v-if="
              commonActions &&
                (commonActions.includes('Edit') ||
                  commonActions.includes('Delete'))
            "
            template="lineTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions && commonActions.includes('Resend compliance')"
            template="resendComplianceTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions && commonActions.includes('Resend compliance')"
            template="lineTemplate"
            location="before"
          />
          <DxItem
            v-if="commonActions && commonActions.includes('Sign in/out')"
            template="signInOutTemplate"
            location="before"
          />
        </DxToolbar>

        <DxColumn
          data-field="Image"
          :caption="$t('User Image')"
          cell-template="image-cell"
          :allow-filtering="false"
          :allow-editing="false"
          :show-in-column-chooser="false"
          :visible="true"
          alignment="center"
          css-class="image-index"
        >
          <DxHeaderFilter :allow-search="false" />
        </DxColumn>

        <DxColumn
          data-field="FirstName"
          :caption="$t('First Name')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
          :width="200"
        >
          <DxRequiredRule />
          <DxStringLengthRule
            :max="15"
            message="The maximum length is 15 characters."
          />
        </DxColumn>

        <DxColumn
          data-field="LastName"
          :caption="$t('Last Name')"
          :visible="true"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="200"
        >
          <DxCustomRule
            :validation-callback="validateLastName"
            :message="$t('Last Name is required')"
          />
          <DxStringLengthRule
            :max="15"
            message="The maximum length is 15 characters."
          />
        </DxColumn>

        <DxColumn
          data-field="UserType"
          :caption="$t('User Type')"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
          :allow-header-filtering="true"
        >
          <DxHeaderFilter :data-source="userTypeHeaderFilter" />
        </DxColumn>

        <DxColumn
          data-field="Status"
          :caption="$t('Status')"
          cell-template="status-cell"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
          :allow-header-filtering="true"
        >
          <DxHeaderFilter :data-source="statusHeaderFilter" />
          <!-- <DxLookup
            :data-source="statusHeaderFilter"
            value-expr="id"
            display-expr="name"
          /> -->
        </DxColumn>

        <DxColumn
          data-field="CurrentJourneyStage"
          :caption="$t('Current Journey Stage')"
          :allow-editing="false"
          :visible="true"
          :allow-filtering="false"
          :allow-header-filtering="true"
          cell-template="journeyStage-cell"
        >
          <DxHeaderFilter :data-source="journeyStageHeaderFilter" />
        </DxColumn>

        <template #journeyStage-cell="{ data }">
          <div>
            {{ data.data.CurrentJourneyStage }}
            <!-- <pre>{{ Object.keys(data.data.scans[0]) }}</pre> -->
            <!-- <pre>{{ data.data.scans[0].scan_data_type.id }}</pre> -->
            <!-- data.data.scan_data_type.id == 6 -->
            <!-- <pre>{{ data.data.scans.find( scan => scan.scan_data_type.id == '6') }}</pre> -->
            <button
              :disabled="isSelectionMode"
              class="resend-compliance-btn"
              v-if="
                data.data.scans.find(
                  (scan) =>
                    scan.scan_data_type &&
                    scan.scan_data_type.id &&
                    scan.scan_data_type.id == '6'
                ) &&
                  (data.data.CurrentJourneyStageID ==
                    'waiting_for_admin_approval_compliance_failed' ||
                    data.data.CurrentJourneyStageID == 'compliance_failed')
              "
              @click="$bvModal.show('reloadCompliance' + data.data.scans[0].id)"
            >
              <i class="mdi mdi-refresh refresh-icon"> </i>
            </button>

            <b-modal
              :id="'reloadCompliance' + data.data.scans[0].id"
              class="popover-modal"
              scrollable
              hide-header
              hide-footer
            >
              <div class="reload-compliance-modal-header">
                Resend Compliance
              </div>

              <div class="reload-compliance-modal-content">
                <p>
                  Are you sure you want to <b>"Resend"</b> the compliance to
                  {{ data.data.user.fullName }}?
                </p>
              </div>

              <hr />
              <div class="reload-compliance-modal-footer">
                <button
                  class="resend-btn"
                  @click="
                    resendCompliance(
                      data.data.scans[0].Data.scan[0].visit_id,
                      data.data.scans[0].id
                    )
                  "
                >
                  Resend
                </button>
                <button
                  class="cancel-btn"
                  @click="
                    $bvModal.hide('reloadCompliance' + data.data.scans[0].id)
                  "
                >
                  Cancel
                </button>
              </div>
            </b-modal>
          </div>
        </template>

        <DxColumn
          data-field="currentReason"
          :caption="$t('Current Reason')"
          data-type="string"
          :allow-header-filtering="false"
          :allow-filtering="false"
          :allow-editing="false"
          :calculate-cell-value="getCurrentReason"
          :visible="
            getVaccinePCRColumnAppearance &&
              getVaccinePCRColumnAppearance.scanReason
          "
        />

        <DxColumn
          data-field="site"
          :caption="$t('Site')"
          :allow-filtering="false"
          :allow-header-filtering="true"
          :allow-editing="false"
          :visible="true"
          cell-template="site-cell"
        >
          <DxHeaderFilter
            :group-interval="[['site'], ['area']]"
            :data-source="areaHeaderFilter"
          />
        </DxColumn>

        <DxColumn
          data-field="ExpectedVisitTime"
          :caption="$t('Expected Time')"
          :allow-editing="false"
          data-type="datetime"
          format="dd/MM/yyyy - hh:mm:ss a"
          selected-filter-operation="between"
          :allow-header-filtering="false"
          :allow-filtering="true"
          :filter-operations="['between']"
          :visible="true"
        />

        <DxColumn
          data-field="Arrival"
          :caption="$t('Arrival Time')"
          :allow-editing="false"
          data-type="datetime"
          format="dd/MM/yyyy - hh:mm:ss a"
          selected-filter-operation="between"
          :visible="true"
          :allow-header-filtering="false"
          :allow-filtering="true"
          :filter-operations="['between']"
        />

        <DxColumn
          data-field="Departure"
          :caption="$t('Departure Time')"
          :allow-editing="false"
          data-type="datetime"
          format="dd/MM/yyyy - hh:mm:ss a"
          selected-filter-operation="between"
          :allow-header-filtering="false"
          :allow-filtering="true"
          :filter-operations="['between']"
          :visible="true"
        />

        <DxColumn
          data-field="companyName"
          :caption="$t('Company')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
        />

        <DxColumn
          data-field="visitNotes"
          :caption="$t('Visit Notes')"
          :allow-editing="false"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :width="250"
          :visible="true"
          cell-template="visit-notes-cell"
        />

        <DxColumn
          data-field="Email"
          :caption="$t('Email Address')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
          :width="200"
        >
          <DxPatternRule
            :pattern="pattern"
            message="Email address is invalid"
          />
          <DxCustomRule
            :validation-callback="validateEmail"
            :reevaluate="true"
            message="Email or Phone is required"
          />
          <!-- <DxCompareRule
            :comparison-target="compareEmail"
            message="Phone or Email is required"
          /> -->
        </DxColumn>

        <DxColumn
          data-field="countryCode"
          :caption="$t('Country Code')"
          :allow-header-filtering="false"
          :allow-filtering="false"
          :visible="isEdit"
          :show-in-column-chooser="false"
          :set-cell-value="resetPhone"
        >
          <DxLookup
            :data-source="countryCodes"
            value-expr="dial_code"
            display-expr="finalCode"
          />
          <DxCustomRule
            :validation-callback="validateCountryCode"
            :reevaluate="true"
            message="Country Code is required"
          />
        </DxColumn>

        <DxColumn
          data-field="Phone"
          :caption="$t('Phone Number')"
          data-type="number"
          alignment="left"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
        >
          <DxCustomRule
            :validation-callback="validatePhone"
            :reevaluate="true"
            message="Phone is required"
          />
          <!-- <DxCompareRule
            :comparison-target="comparePhone"
            message="Phone or Email is required"
          /> -->
        </DxColumn>

        <DxColumn
          data-field="vehicleRegistration"
          :caption="$t('Vehicle Registration')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :visible="true"
        />

        <DxColumn
          data-field="RFID"
          :caption="$t('RFID')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :allow-sorting="false"
          :visible="true"
          :allow-editing="false"
          cell-template="rfid-template"
        />
        <template #rfid-template="{data}">
          {{
            data.data.scan_data_type_id == 5 &&
            data.data.user_id.includes("undefined")
              ? "-"
              : data.data.RFID
              ? rfidFormatter(data.data.RFID)
              : "-"
          }}
        </template>

        <DxColumn
          data-field="ID"
          :caption="$t('ID')"
          :allow-header-filtering="false"
          :filter-operations="allowedOperations"
          :allow-editing="false"
          :width="200"
          :visible="false"
        />

        <DxColumn
          data-field="UserData"
          :caption="$t('User Data')"
          type="buttons"
          :allow-filtering="false"
          :allow-exporting="false"
          :allow-editing="false"
          :visible="showUserData"
          :showInColumnChooser="showUserData"
          :width="164"
          cell-template="user-edit-template"
        >
          <!-- <DxButton class="edit-user" name="edit" text="Edit User" /> -->

          <!-- <DxButton class="edit-user" :disabled="isSelectionMode" name="edit" text="Edit User" /> -->
        </DxColumn>

        <template #user-edit-template="{data}">
          <div>
            <p
              v-if="
                (data.data.scan_data_type_id == 5 &&
                  data.data.user_id.includes('undefined')) ||
                  (data.data.scan_data_type.id == 6 &&
                    !data.data.haveExpectedPermittedUserType) ||
                    (data.data.scan_data_type.id != 6 &&
                      !data.data.havePermittedUserType)
              "
            >
              -
            </p>

            <template
              v-else-if="
                editingVisitId == data.data.visit_id &&
                  !data.data.user_id.includes('undefined')
              "
            >
              <button class="save-user-button" @click="saveRow(data)">
                Save
              </button>
              <button class="cancel-user-button" @click="cancelEdit(data)">
                Cancel
              </button>
            </template>
            <template
              v-else-if="
                editingVisitId != data.data.visit_id &&
                  !data.data.user_id.includes('undefined')
              "
            >
              <button class="edit-user-button" @click="startEdit(data)">
                Edit User
              </button>
            </template>
          </div>
        </template>

        <DxColumn
          data-field="Actions"
          :caption="$t('Actions')"
          :min-width="420"
          :allow-filtering="false"
          :allow-exporting="false"
          :allow-editing="false"
          :visible="true"
          css-class="select-actions select-actionsDAsh"
          cell-template="action-cell"
        />

        <DxMasterDetail :enabled="true" template="master-detail" />
        <template #master-detail="{ data }">
          <div>
            <h5 class="master-detail-caption text-dark">Visit History</h5>
            <!-- <DxScrollView direction="horizontal" :use-native="true"> -->
            <DxDataGrid
              :data-source="data.data.scans"
              :ref="subGridRef"
              :showBorders="false"
              :columnAutoWidth="true"
              :allowColumnReordering="true"
              :allowColumnResizing="true"
              :rowAlternationEnabled="false"
              :showColumnLines="true"
              :showRowLines="true"
              :focusedRowEnabled="true"
              @focused-row-changed="focusChanged"
              keyExpr="id"
            >
              <DxPaging :page-size="1000" />

              <DxColumn
                data-field="action"
                :caption="$t('Action')"
                cell-template="status-cell"
                :calculate-cell-value="getStatusData"
              />

              <DxColumn
                data-field="action_by"
                :caption="$t('By')"
                :calculate-cell-value="calculateActionBy"
              />
              <DxColumn
                data-field="attendance_code"
                :caption="$t('Attendance Code')"
                :width="400"
                css-class="attendanceCodeColumn"
                data-type="string"
                :allow-header-filtering="false"
                :allow-filtering="false"
                :visible="
                  getVaccinePCRColumnAppearance &&
                    getVaccinePCRColumnAppearance.scanAttendanceCode
                "
              />

              <DxColumn
                data-field="reason"
                :caption="$t('Reason')"
                data-type="string"
                :allow-header-filtering="false"
                :allow-filtering="false"
                :visible="
                  getVaccinePCRColumnAppearance &&
                    getVaccinePCRColumnAppearance.scanReason
                "
              />

              <DxColumn data-field="created_at" :caption="$t('At')" />
              <DxColumn
                data-field="journey_stage"
                :caption="$t('Journey Stage')"
              />

              <DxColumn
                data-field="Image"
                css-class="dash-imgPosition"
                :caption="$t('Scan Image')"
                id="ScanImage"
                cell-template="image-cell"
                :allow-filtering="false"
                :allow-editing="false"
                :allow-sorting="false"
              >
                <DxHeaderFilter :allow-search="false" />
              </DxColumn>

              <DxColumn data-field="Area"  :caption="$t('Area')" />

              <DxColumn
                data-field="Host"
                :caption="$t('Host')"
                :visible="
                  getVaccinePCRColumnAppearance &&
                    getVaccinePCRColumnAppearance.scanHost
                "
              />

              <DxColumn data-field="device"  :caption="$t('Device')" />

              <DxColumn data-field="InputType" :caption="$t('Input')" />

              <DxColumn
                data-field="Temperature"
                :caption="$t('Temperature')"
                cell-template="temperature-cell"
              />

              <DxColumn
                data-field="hasMask"
                cell-template="mask-cell"
                :caption="$t('Has a Mask?')"
              />

              <DxColumn
                data-field="Compliances"
                :caption="$t('Compliance')"
                cell-template="compliance-cell"
                :allow-filtering="false"
              >
                <DxHeaderFilter :allow-search="false" />
              </DxColumn>

              <DxColumn
                data-field="VaccineDocument"
                :caption="$t('Document - Vaccine/PCR')"
                cell-template="document-cell"
                :visible="
                  getVaccinePCRColumnAppearance &&
                    getVaccinePCRColumnAppearance.scanDocument
                "
              />

              <DxColumn
                data-field="notes"
                :caption="$t('Notes')"
                :width="250"
                cell-template="visit-notes-cell"
              />

              <template #visit-notes-cell="{ data }">
                <div
                  style="
                    white-space: normal;
                    overflow-wrap: break-word;
                    height: 90;
                    width: 90;
                  "
                >
                  {{ data.value }}

                  <a
                    class="read_more"
                    style="cursor: pointer"
                    v-if="
                      data.data.originalVisitNotes &&
                        data.data.originalVisitNotes.length > 37 &&
                        data.data.originalVisitNotes !== '-'
                    "
                    @click="changeFullText(data.data, true)"
                  >
                    Read {{ data.data.showingFullText ? "Less" : "More" }}
                  </a>
                </div>
              </template>

              <template #status-cell="{ data }">
                <div>
                  <!-- DENIED & AUTO SIGNED OUT & DELETED STATUS -->
                  <div
                    v-if="
                      data.data.scan_data_type.id == 5 ||
                        data.data.scan_data_type.id == 8
                    "
                  >
                    <span class="text-red font-weight-bold">{{
                      data.data.scan_data_type.name
                    }}</span>

                    <svg
                      tabindex="0"
                      v-b-tooltip
                      :id="data.data.id"
                      style="margin-left: 10px; outline: none"
                      width="17.73"
                      height="17.73"
                      viewBox="0 0 17.73 17.73"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                        fill="#ACACAC"
                      />
                    </svg>

                    <b-tooltip
                      placement="bottomright"
                      :target="data.data.id"
                      triggers="click blur"
                    >
                      {{
                        data.data && data.data.failed_message
                          ? data.data.failed_message
                          : "-"
                      }}
                    </b-tooltip>
                  </div>

                  <!-- AUTO SIGNED IN STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 9">
                    <span class="text-green font-weight-bold">
                      {{ data.data.scan_data_type.name }}</span
                    >
                    <svg
                      tabindex="0"
                      v-b-tooltip
                      :id="data.data.id"
                      style="margin-left: 10px; outline: none"
                      width="17.73"
                      height="17.73"
                      viewBox="0 0 17.73 17.73"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                        fill="#ACACAC"
                      />
                    </svg>
                    <b-tooltip
                      placement="bottomright"
                      :target="data.data.id"
                      triggers="click blur"
                    >
                      {{
                        data.data && data.data.failed_message
                          ? data.data.failed_message
                          : "-"
                      }}
                    </b-tooltip>
                  </div>

                  <!-- SIGNED OUT & VISIT REJECTED & VISIT DELETED STATUS -->
                  <div
                    v-else-if="
                      data.data.scan_data_type.id == 4 ||
                        data.data.scan_data_type.id == 15 ||
                        data.data.scan_data_type.id == 12
                    "
                  >
                    <span class="text-red font-weight-bold">{{
                      data.data.scan_data_type.name
                    }}</span>
                  </div>

                  <!-- VISIT UPDATED STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 10">
                    <span>{{ data.data.scan_data_type.name }}</span>
                    <svg
                      tabindex="0"
                      v-b-tooltip
                      :id="data.data.id"
                      style="margin-left: 10px; outline: none"
                      width="17.73"
                      height="17.73"
                      viewBox="0 0 17.73 17.73"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                        fill="#ACACAC"
                      />
                    </svg>
                    <b-tooltip
                      placement="bottomright"
                      :target="data.data.id"
                      triggers="click blur"
                    >
                      {{
                        data.data && data.data.failed_message
                          ? data.data.failed_message
                          : "-"
                      }}
                    </b-tooltip>
                  </div>

                  <!-- COMPLIANCE FILLED IN STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 13">
                    <span>{{ data.data.scan_data_type.name }}</span>
                    <svg
                      tabindex="0"
                      v-b-tooltip.html
                      :id="data.data.id"
                      style="margin-left: 10px; outline: none"
                      width="17.73"
                      height="17.73"
                      viewBox="0 0 17.73 17.73"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                        fill="#ACACAC"
                      />
                    </svg>
                    <b-tooltip
                      placement="bottomright"
                      :target="data.data.id"
                      triggers="click blur"
                    >
                      <ul>
                        <li
                          v-for="(msg, index) in data.data.failed_message"
                          :key="index"
                          :class="{
                            'tool-customization':
                              index != data.data.failed_message.length - 1,
                            'tool-customization2':
                              index == data.data.failed_message.length - 1,
                          }"
                        >
                          {{ msg }}
                        </li>
                      </ul>
                      <!-- </div>                                            
                      </template> -->
                    </b-tooltip>
                  </div>

                  <!-- NO SHOW VISIT STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 7">
                    <span
                      style="font-weight: 700; font-size=16px; color: #000000"
                      >{{ data.data.scan_data_type.name }}</span
                    >
                    <svg
                      tabindex="0"
                      v-b-tooltip
                      :id="data.data.id"
                      style="margin-left: 10px; outline: none"
                      width="17.73"
                      height="17.73"
                      viewBox="0 0 17.73 17.73"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                        fill="#ACACAC"
                      />
                    </svg>
                    <b-tooltip
                      placement="bottomright"
                      :target="data.data.id"
                      triggers="click blur"
                    >
                      {{
                        data.data.failed_message
                          ? data.data.failed_message
                          : "-"
                      }}
                    </b-tooltip>
                  </div>

                  <!-- EXPECTED VISIT STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 6">
                    <span class="text-warning font-weight-bold">{{
                      data.data.scan_data_type.name
                    }}</span>
                  </div>

                  <!-- ADDED AS EXPECTED STATUS -->
                  <div
                    v-else-if="
                      data.data.scan_data_type.id == 11 ||
                        data.data.scan_data_type.id == 18
                    "
                  >
                    <span>{{ data.data.scan_data_type.name }}</span>
                  </div>

                  <!-- VISIT APPROVED STATUS -->
                  <div v-else-if="data.data.scan_data_type.id == 14">
                    <span
                      style="font-weight: 700; font-size=16px; color: #2680EB"
                      >{{ data.data.scan_data_type.name }}</span
                    >
                  </div>

                  <div v-else class="text-green font-weight-bold">
                    {{ data.data.scan_data_type.name }}
                  </div>
                </div>
              </template>

              <template #image-cell="{ data }">
                <div v-viewer class="images dash-img clearfix">
                  <ImageCell
                    v-if="!data.data.Image"
                    :image="data.data.Image"
                    :name="
                      data.data.FirstName ? data.data.FirstName.charAt(0) : ''
                    "
                  />
                  <img
                    class="img-fluid rounded-circle"
                    v-if="data.data.Image"
                    style="cursor: pointer"
                    :src="data.data.Image"
                  />
                </div>
              </template>

              <template #temperature-cell="{ data }">
                <div class="float-left">
                  <span
                    v-if="data.value == '-'"
                    class="dash-normal-color font-weight-bold"
                    >{{ data.value }}</span
                  >
                  <span
                    v-else
                    class="font-weight-bold"
                    :class="
                      data.data.failedKey == 'high_temperature'
                        ? 'text-red'
                        : 'text-green'
                    "
                    >{{ data.value }}</span
                  >
                </div>
              </template>

              <template #mask-cell="{ data }">
                <span
                  :class="
                    data.data.hasMask == 'Yes'
                      ? 'text-green'
                      : data.data.hasMask == 'No'
                      ? 'text-red'
                      : 'dash-normal-color'
                  "
                  class="font-weight-bold"
                  >{{ data.data.hasMask }}</span
                >
              </template>

              <template #compliance-cell="{ data }">
                <div class="dash-comp">
                  <CompliancesCell
                    :scan="data.data.Data"
                    :data="data.value"
                    :user_id="data.data.Data.user_id"
                    :visit_id="data.data.Data.id"
                    :entity_id="data.data.Data.entity_id"
                    :scan_id="data.data.id"
                  />
                </div>
              </template>

              <template #document-cell="{ data }">
                <span
                  class="text-capitalize"
                  @click="
                    data.data.vaccine_document != 'Not Applicable' &&
                      data.data.vaccine_document != '-' &&
                      setUserData(data.data)
                  "
                  v-b-modal="
                    data.data.vaccine_document != 'Not Applicable' &&
                      data.data.vaccine_document != '-' &&
                      'vaccineDetailsModal'
                  "
                  :class="
                    renderVaccineDocumentColor(data.data.vaccine_document)
                  "
                  >{{ data.data.vaccine_document }}
                  <!-- <svg
                    v-if="
                      data.data.vaccine_document == '-' &&
                      data.data.scan_data_type.id != 6 &&
                      data.data.scan_data_type.id != 7 &&
                      data.data.scan_data_type.id != 11
                    "
                    tabindex="0" 
                    v-b-tooltip
                    :id="data.data.id + 'vaccine'"
                    style="margin-left: 10px; outline: none"
                    width="17.73"
                    height="17.73"
                    viewBox="0 0 17.73 17.73"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                      fill="#ACACAC"
                    />
                  </svg>
                  <b-tooltip
                    v-if="data.data.vaccine_document == '-'"
                    placement="bottomright"
                    :target="data.data.id + 'vaccine'"
                    triggers="click blur"
                  >
                    Not required according to the compliance frequency settings
                  </b-tooltip> -->
                </span>
              </template>
            </DxDataGrid>
            <!-- </DxScrollView> -->
          </div>
        </template>

        <template #image-cell="{ data }">
          <div v-viewer class="images dash-img clearfix">
            <ImageCell
              v-if="!data.data.Image"
              :image="data.data.Image"
              :name="data.data.FirstName ? data.data.FirstName.charAt(0) : ''"
            />
            <img
              class="img-fluid rounded-circle"
              v-if="data.data.Image"
              style="cursor: pointer"
              :src="data.data.Image"
            />
          </div>
        </template>

        <template #visitsSelectedCount>
          <p class="toolbar-visits-count">
            {{ noOfSelectedRows }}
            {{ noOfSelectedRows > 1 ? "Visits" : "Visit" }} selected
          </p>
        </template>

        <template #manageVisitTemplate>
          <button class="toolbar-action-buttons toolbar-primary">
            <span class="custom-text">Manage Visit</span>
          </button>
        </template>

        <template #approveTemplate>
          <button class="toolbar-action-buttons toolbar-success">
            <span class="custom-text">Approve</span>
          </button>
        </template>

        <template #rejectTemplate>
          <div class="d-flex justify-content-between align-items-center">
            <button class="toolbar-action-buttons toolbar-alert">
              <span class="custom-text">Reject</span>
            </button>
          </div>
        </template>

        <template #editTemplate>
          <button class="toolbar-action-buttons toolbar-main">
            <span class="custom-text">Edit</span>
          </button>
        </template>

        <template #deleteTemplate>
          <div class="d-flex justify-content-between align-items-center">
            <button class="toolbar-action-buttons toolbar-alert">
              <span class="custom-text">Delete</span>
            </button>
          </div>
        </template>

        <template #resendComplianceTemplate>
          <div class="d-flex justify-content-between align-items-center">
            <button class="toolbar-action-buttons toolbar-main">
              <span class="custom-text">Resend Compliance</span>
            </button>
          </div>
        </template>

        <template #signInOutTemplate>
          <button
            v-b-modal="'signinMassaction'"
            class="toolbar-action-buttons toolbar-primary"
          >
            <span class="custom-text">Sign in/out</span>
          </button>
        </template>

        <template #lineTemplate>
          <div class="v-line"></div>
        </template>

        <template #tempUnitsTemplate>
          <div class="tempreture-settings my-2 d-flex align-items-center p-1">
            <label class="mb-0 mr-3 text-muted" for="radio-slots"
              >Temperature Units</label
            >
            <b-form-group class="mb-0 custom-activeRadio circle-position">
              <b-form-radio-group
                id="radio-slots"
                v-model="selectedTempreture"
                :options="options"
                v-on:change="changeTemperature()"
                name="radio-options-slots"
              >
              </b-form-radio-group>
            </b-form-group>
          </div>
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

        <template #dateFilterTemplate>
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
                  range-separator=""
                  ref="datePick"
                  :class="{
                    'date-noDataWidth': !dateRange[0],
                    'date-dataWidth': !!dateRange[0],
                  }"
                  v-model="dateRangeLocal"
                  @change="dateChanged()"
                  @open="selectedDate = null"
                  @pick="pickDate($event)"
                  :disabled-date="disableDate"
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
        </template>

        <template #exportButtonTemplate>
          <DxDropDownButton
            :items="buttonData"
            text="Exportt"
            @item-click="serverSideExport"
            v-if="isServerSideExport"
          />

          <DxDropDownButton
            :items="buttonData"
            text="Export"
            @item-click="onItemClick"
            v-else
          />
        </template>

        <template #columnButtonTemplate>
          <button
            class="custom-columns mx-1"
            @click="dataGrid.showColumnChooser()"
          >
            <span class="custom-text">{{ $t('Columns') }} </span>

            <span class="custom-icon">
              <b-icon icon="caret-down-fill"></b-icon>
            </span>
          </button>
        </template>

        <!-- <template #exportCSVTemplate>
          <DxButton icon="export" hint="Export to CSV" @click="exportCSV()" />
        </template>

        <template #exportExcelTemplate>
          <DxButton
            icon="exportxlsx"
            hint="Export to Excel"
            @click="exportXLSX()"
          />
        </template>

        <template #exportPDFTemplate>
          <DxButton
            icon="exportpdf"
            hint="Export to PDF"
            @click="exportPDF()"
          />
        </template> -->

        <template #status-cell="{ data }">
          <!-- <StatusCell :status="data.data.Status" :data="data.data.Data" /> -->

          <div
            v-if="
              data.data.scan_data_type.id == 4 ||
              data.data.scan_data_type.id == 5 ||
              data.data.scan_data_type.id == 8 ||
              data.data.scan_data_type.id == 16 || // REJECTED
                data.data.scan_data_type.id == 17 // DELETED
            "
          >
            <span class="text-red font-weight-bold">{{
              data.data.scan_data_type.name
            }}</span>
          </div>

          <!-- EXPECTED VISIT STATUS -->
          <div v-else-if="data.data.scan_data_type.id == 6">
            <span class="text-warning font-weight-bold">{{
              data.data.scan_data_type.name
            }}</span>
          </div>

          <!-- NO SHOW VISIT STATUS -->
          <div v-else-if="data.data.scan_data_type.id == 7">
            <span style="font-weight: 700; font-size=16px; color: #000000">{{
              data.data.scan_data_type.name
            }}</span>
          </div>

          <!-- ADDED AS EXPECTED STATUS -->
          <div v-else-if="data.data.scan_data_type.id == 11">
            <span>{{ data.data.scan_data_type.name }}</span>
          </div>

          <div v-else class="text-green font-weight-bold">
            {{ data.data.scan_data_type.name }}
          </div>
        </template>

        <template #site-cell="{ data }">
          <div>
            <span>{{ data.value }}</span>
            <svg
              tabindex="0"
              v-b-tooltip
              :id="data.data.visit_id"
              style="margin-left: 10px; outline: none"
              width="17.73"
              height="17.73"
              viewBox="0 0 17.73 17.73"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              v-if="
                (data.data.scan_data_type.id != 6 ||
                  (data.data.scans.find(
                    (item) => item.scan_data_type.id == 13
                  ) &&
                    data.data.scans.filter(
                      (item) =>
                        item.scan_data_type.id == 13 &&
                        item.action_by.type == 'Admin'
                    ).length !=
                      data.data.scans.filter(
                        (item) => item.scan_data_type.id == 13
                      ).length)) &&
                  data.data.scan_data_type.id != 7 &&
                  data.data.scan_data_type.id != 16 &&
                  data.data.area &&
                  data.data.area.full_path.includes('>')
              "
            >
              <path
                d="M8.86201 5.64211e-08C7.10912 0.000197833 5.39565 0.520172 3.93827 1.49417C2.48089 2.46817 1.34505 3.85245 0.674388 5.47197C0.00372177 7.09149 -0.171673 8.87351 0.170421 10.5927C0.512514 12.3119 1.35671 13.891 2.59626 15.1304C3.83582 16.3698 5.41506 17.2139 7.13429 17.5558C8.85351 17.8977 10.6355 17.7221 12.255 17.0512C13.8744 16.3804 15.2586 15.2444 16.2324 13.7869C17.2062 12.3294 17.726 10.6159 17.726 8.86299C17.726 7.699 17.4967 6.54641 17.0513 5.47104C16.6058 4.39567 15.9529 3.41857 15.1297 2.59555C14.3066 1.77253 13.3295 1.11971 12.254 0.674362C11.1786 0.229014 10.026 -0.000131275 8.86201 5.64211e-08ZM10.021 13.5C10.021 13.8074 9.89891 14.1022 9.68156 14.3195C9.4642 14.5369 9.1694 14.659 8.86201 14.659C8.55462 14.659 8.25982 14.5369 8.04246 14.3195C7.82511 14.1022 7.70301 13.8074 7.70301 13.5V8C7.70301 7.69261 7.82511 7.39781 8.04246 7.18045C8.25982 6.9631 8.55462 6.84099 8.86201 6.84099C9.1694 6.84099 9.4642 6.9631 9.68156 7.18045C9.89891 7.39781 10.021 7.69261 10.021 8V13.5ZM8.86201 5.388C8.63336 5.3874 8.41001 5.31913 8.2201 5.19179C8.0302 5.06445 7.88223 4.88374 7.79487 4.67244C7.70751 4.46114 7.68466 4.22871 7.7292 4.00444C7.77373 3.78017 7.88368 3.57412 8.04515 3.41223C8.20661 3.25035 8.41239 3.13987 8.63655 3.09476C8.8607 3.04964 9.09317 3.07191 9.3047 3.15872C9.51622 3.24554 9.69732 3.39302 9.82514 3.5826C9.95297 3.77217 10.0218 3.99536 10.023 4.224C10.0237 4.37674 9.9941 4.5281 9.93602 4.66937C9.87793 4.81064 9.79246 4.93902 9.68455 5.04712C9.57664 5.15522 9.4484 5.24091 9.30723 5.29924C9.16606 5.35757 9.01475 5.38739 8.86201 5.38699V5.388Z"
                fill="#ACACAC"
              />
            </svg>
            <b-tooltip
              placement="bottomright"
              :target="data.data.visit_id"
              triggers="click blur"
              v-if="
                (data.data.scan_data_type.id != 6 ||
                  data.data.scans.find(
                    (item) => item.scan_data_type.id == 13
                  )) &&
                  data.data.scan_data_type.id != 7 &&
                  data.data.area &&
                  data.data.area.full_path.includes('>')
              "
            >
              {{
                data.data.area
                  ? data.data.area.full_path + " > " + data.data.area.name
                  : ""
              }}
            </b-tooltip>
          </div>
        </template>

        <template #departure-cell="{ data }">
          {{ data.data.Departure ? data.data.Departure : "-" }}
        </template>

        <template #visit-notes-cell="{ data }">
          <div
            style="white-space: normal; overflow-wrap: break-word; height: 90; width: 90"
          >
            {{ data.value }}

            <a
              class="read_more"
              style="cursor: pointer"
              v-if="
                data.data.originalVisitNotes &&
                  data.data.originalVisitNotes.length > 37 &&
                  data.data.originalVisitNotes !== '-'
              "
              @click="changeFullText(data.data, false)"
            >
              Read {{ data.data.showingFullText ? "Less" : "More" }}
            </a>
          </div>
        </template>

        <template #action-cell="{ data }">
          <div class="d-flex align-items-center">
            <div class="text-center" style="display: none">
              <ActionCell
                :status="checkInStatus"
                :data="checkInData"
                id="checkInUser"
                ref="checkInUser"
              />
              <!-- <DxButton icon="fas fa-edit font-16 mr-2" name="edit"> </DxButton> -->
              <!-- <DxColumn icon="fas fa-edit font-16 mr-2" name="edit" [onClick]="editOrderItem">
                    </DxColumn> -->
            </div>

            <!-- <b-dropdown
              id="#selectDashActions"
              text="Select Actions"
              class="
                d-flex
                align-items-center
                mx-3
                top-page-btn
                m-md-2
                custom-selectWidth
              "
              variant="primary"
              size="sm"
            >
              <template v-slot:button-content>
                <span class="custom-fontActions">Select Actions</span>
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

              <b-dropdown-item
                href="#"
                @click="
                  openVisitNotes(
                    data.data.visit_id,
                    data.data.originalVisitNotes
                  )
                "
                :class="{
                  'action-padding':
                    !showFillInComp(data.data) &&
                    data.data.scan_data_type.id != 6,
                }"
                >Add Visit Notes</b-dropdown-item
              >

              <b-dropdown-divider
                v-if="showFillInComp(data.data)"
              ></b-dropdown-divider>

              <b-dropdown-item
                v-if="showFillInComp(data.data)"
                href="#"
                @click="openCompModal(data.data, false)"
                :class="{ 'action-padding': data.data.scan_data_type.id != 6 }"
                >Fill in Compliance</b-dropdown-item
              >

              <b-dropdown-divider
                v-if="
                  data.data.scan_data_type.id == 6 &&
                  data.data.scans.find((item) => item.scan_data_type.id == 6)
                "
              ></b-dropdown-divider>

              <b-dropdown-item
                v-if="
                  data.data.scan_data_type.id == 6 &&
                  data.data.scans.find((item) => item.scan_data_type.id == 6)
                "
                href="#"
                @click="editDeleteVisit(data.data, 1)"
                >Edit Expected Visit</b-dropdown-item
              >

              <b-dropdown-divider
                v-if="
                  data.data.scan_data_type.id == 6 &&
                  data.data.scans.find((item) => item.scan_data_type.id == 6)
                "
              ></b-dropdown-divider>

              <b-dropdown-item
                v-if="
                  data.data.scan_data_type.id == 6 &&
                  data.data.scans.find((item) => item.scan_data_type.id == 6)
                "
                href="#"
                @click="editDeleteVisit(data.data, 0)"
                class="action-padding text-red"
                >Delete Expected Visit</b-dropdown-item
              >
            </b-dropdown> -->

            <Actions
              :isSelectionModeEnabled="isSelectionMode"
              :dailyLogData="data.data"
              @onSetVisitData="setVisitData"
            />

            <button
              v-if="showManageVisitBtn(data.data)"
              class="custom-managevisit"
              :disabled="isSelectionMode"
              @click="openCompModal(data.data, true)"
            >
              Manage Visit
            </button>

            <template
              v-if="
                data.data.user.is_active &&
                  !data.data.isDeletedUser &&
                  !data.data.user_id.includes('undefined')
              "
            >
              <div
                v-b-tooltip.hover
                :id="data.data.Data.id + 'signinout'"
                :tabindex="data.data.Data.id"
              >
                <button
                  v-hide="cantEnterArea(data.data)"
                  :disabled="isSelectionMode || checkPermissions(data.data)"
                  class="custom-signinout"
                  @click="openCheckInModal(data.data)"
                >
                  Sign in/out
                </button>
              </div>

              <b-tooltip
                v-if="checkPermissions(data.data)"
                placement="bottomright"
                :target="data.data.Data.id + 'signinout'"
                triggers="hover blur"
              >
                {{ "The action is available on visit day" }}
              </b-tooltip>
            </template>
          </div>
        </template>
      </DxDataGrid>
    </section>
  </Layout>
</template>

<style lang="scss" scoped>
.refresh-icon {
  background-color: #103f5e;
  border-radius: 50%;
  color: white;
}

.edit-user-button {
  color: #fff !important;
  background-color: #103f5e !important;
  border-color: #103f5e !important;
  width: 116px !important;
  height: 27px !important;
  border-radius: 4px;
}

.save-user-button {
  background: #34c38f;
  border-radius: 4px;
  width: 54px !important;
  height: 27 !important;
  color: #fff !important;
  margin-right: 14px !important;
  border: none;
}

.cancel-user-button {
  background: none;
  color: #f46a6a !important;
  border: none;
}
.mdi-refresh::before {
  width: 18px;
  height: 18px;
  margin-left: 1.5px;
}
.reload-compliance-modal-header {
  font-weight: 700;
  font-family: "Lato";
  font-size: 17px;
  line-height: 20.4px;
  margin-bottom: 50px;
}
.reload-compliance-modal-content {
  font-weight: 400;
  min-width: 400px;
  font-family: "Lato";
  font-size: 20px;
  text-align: center;
  color: #787878;
  opacity: 0.9;
  margin-bottom: 60px;
}
.reload-compliance-modal-content b {
  font-weight: 700;
  color: #868686;
  opacity: 1;
}
.reload-compliance-modal-footer {
  width: 250px;
  margin: auto;
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
}

.reload-compliance-modal-footer button {
  border: 0px;
  border-radius: 25px;
  width: 110px;
  height: 33px;
  font-family: "Lato";
  font-weight: 400;
  font-size: 16px;
  line-height: 19.2px;
}

.reload-compliance-modal-footer .resend-btn {
  background-color: #103f5e;
  color: #ffffff;
}

.reload-compliance-modal-footer .cancel-btn {
  color: #f46a6a;
  background-color: #ffffff;
  border: 1px solid #f46a6a;
}

.action-padding {
  padding-bottom: 12px;
}

div#gridContainer {
  min-height: 600px !important;
}
.custom-selectWidth {
  width: 142px !important;
  height: 27px !important;
}
.tempreture-settings {
  position: relative;
}

.read_more {
  width: 69px;
  height: 17px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 17px;
  text-decoration-line: underline;
  color: #2680eb;
}
.visitNotesText {
  left: 32.99%;
  right: 33.12%;
  top: 42.67%;
  bottom: 43.56%;
  background-color: #f2f2f2;
  border-color: #f2f2f2;
  border-radius: 4px;
}
h4 {
  left: 33.01%;
  right: 61.09%;
  top: 36.11%;
  bottom: 61.67%;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 1rem;
  line-height: 20px;
  color: #495057;
}
// counts
.scan-box {
  flex: 0 0 121px;
  height: 96px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 0.875rem;
  margin-bottom: 1%;
  -webkit-box-shadow: 1px 13px 12px 6px rgba(242, 242, 242, 0.98);
  box-shadow: 1px 13px 12px 6px rgba(242, 242, 242, 0.98);

  .scan-info {
    .scan-item {
      font-family: "Lato";
      font-style: normal;
      font-weight: 900;
      line-height: 12px;
      text-transform: uppercase;
      color: #c7c7c7;
      // font-size: 0.625;
      font-size: 10px;
      text-align: center;
      @media only screen and (max-width: 1120px) {
        font-size: 0.7rem;
      }
      @media only screen and (max-width: 768px) {
        width: 100%;

        .scan-item {
          font-size: 0.6rem;
        }
      }
    }
    .scan-item-user {
      font-family: "Lato";
      font-style: normal;
      font-weight: 900;
      line-height: 12px;
      color: #000000;
      opacity: 0.2;
      font-size: 10px;
      text-align: center;
      @media only screen and (max-width: 1120px) {
        font-size: 0.7rem;
      }
      @media only screen and (max-width: 768px) {
        width: 100%;

        .scan-item-user {
          font-size: 0.6rem;
        }
      }
    }
    .scan-item-two {
      font-family: "lato";
      font-style: normal;
      font-weight: 900;
      font-size: 30px;
      line-height: 36px;
      color: #103f5e;

      @media only screen and (max-width: 1120px) {
        font-size: 1.25rem;
      }
      @media only screen and (max-width: 768px) {
        width: 100%;

        .scan-item-two {
          font-size: 0.625rem;
        }
      }
    }
  }

  .icon-wrapper {
    background-color: #103f5e;
    width: 25px;
    height: 25px;
    line-height: 25px;
    border-radius: 50%;
    text-align: center;

    i {
      color: #fff;
      font-size: 1rem;
    }

    @media only screen and (max-width: 1120px) {
      width: 20px;
      height: 20px;
      line-height: 20px;

      i {
        color: #fff;
        font-size: 0.7rem;
      }
    }
  }
}

.visible-icon {
  font-size: 2rem;
  color: #103f5e;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    color: aquamarine;
  }
}

.clear-icon {
  font-size: 1.1rem;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    color: #f46a6a;
  }
}

.toggle-cols-wrapper {
  background-color: #fff;
  padding: 1%;
}

.in-color {
  color: #34c38f;
}

.float-left {
  float: left !important;
}

.out-color {
  color: #f46a6a;
}

.status-icon {
  font-size: 1.5rem;
}

.dashboard-grid {
  @media only screen and (max-width: 700px) {
    font-size: 0.6rem !important;
  }
}

#exportButton {
  margin-bottom: 10px;
}
</style>

<style lang="scss">
.dx-datagrid-rowsview .dx-row-focused.dx-data-row .dx-command-edit .dx-link,
.dx-datagrid-rowsview .dx-row-focused.dx-data-row > td:not(.dx-focused),
.dx-datagrid-rowsview .dx-row-focused.dx-data-row > tr > td:not(.dx-focused) {
  background: unset;
  color: unset;
}
.dx-toolbar .dx-toolbar-item {
  padding: 0px !important;
}
.attendanceCodeColumn {
  white-space: break-spaces;
}
div[id*="reloadCompliance"] {
  .modal-dialog.modal-md.modal-dialog-scrollable {
    margin-top: 200px;
  }

  div[class*="modal-content"] {
    border-radius: 26px;
    div[class*="modal-body"] {
    }
  }
}

.dx-item-content.dx-list-item-content {
  white-space: normal;
}

.tool-customization {
  border-bottom: solid #f2f2f2 1px;
  padding-bottom: 9px;
  padding-right: 20px;
  margin-bottom: 9px;
  text-align: left;
}
.tool-customization2 {
  padding-right: 20px;
  padding-bottom: 0px !important;
  margin-bottom: 0px !important;
}
.hideButton a.dx-link.dx-link-edit {
  display: none !important;
}
.waiting-for-approval-style {
  background-color: #ffa50021;
}
.image-viewer {
  width: 600px;
  height: 600px;
  left: 35%;
  top: 10%;
  border-radius: 16px;
  .image-viewer-close {
    font-size: 20px;
    color: #f46a6a;
  }
}
.image-viewer-content {
  img {
    border-radius: 50%;
    width: 350px;
    height: 350px;
  }
}

.dash-imgPosition {
  display: flex;
  justify-items: center;
  align-items: center;
  justify-content: center;
}
.dash-img {
  width: 40px;
  height: 40px;

  & img {
    height: 40px !important;
    width: 40px;
  }
}
.tooltip .tooltip-inner {
  border-radius: 6px;
  background-color: #fff;
  box-shadow: 0px 3px 3px rgba(0, 0, 0, 0.161);
  color: #787878;
  // width: 137px;
}
.dashboard-grid {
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
  .dx-toolbar .dx-toolbar-items-container {
    height: 75px !important;
    overflow: visible !important;
  }
}

.user-col,
.dash-comp,
.dash-img {
  display: flex;
  justify-items: center;
  align-items: center;
  justify-content: center;
}
.user-col {
  height: 59px !important;
}

.dx-datagrid-header-panel {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
.select-actionsDAsh {
  ul.dropdown-menu {
    // transform: translate3d(0px, 66px, 0px)!important;
  }
  ul.dropdown-menu.show {
    background: #ffffff !important;
    box-shadow: 0px 3px 3px rgba(0, 0, 0, 0.161) !important;
    border-radius: 6px !important;
    text-align: center !important;
    min-width: 142px !important;
    max-height: 94px !important;
    margin-top: 8px !important;
    overflow-y: scroll !important;
    transform: translate3d(0px, 8px, 0px) !important;
  }
  li.action-padding.text-red {
    a.dropdown-item {
      margin: auto !important;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400 !important;
      font-size: 16px !important;
      line-height: 19px !important;
      text-align: center !important;
      color: #f46a6a !important;
      // padding-right: 22px !important;
      max-width: 142px !important;
      white-space: normal !important;
      padding: 1px 5px 1px 5px !important;
    }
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
    // padding-right: 22px !important;
    max-width: 142px !important;
    white-space: normal !important;
    padding: 1px 5px 1px 5px !important;
  }
  .dropdown-menu.show::-webkit-scrollbar {
    width: 9px;
  }
  .dropdown-menu.show::-webkit-scrollbar-track {
    background: #ffffff;
    height: 129px;
    border-radius: 8.5px;
    -webkit-box-shadow: #ffff;
  }
  .dropdown-menu.show::-webkit-scrollbar-thumb {
    background: #666666;
    border-radius: 8.5px;
    height: 50px;
  }

  // a.dropdown-item, .dropdown .dropdown-menu .has-link a, button.dropdown-item{

  // }
}

// a.dx-link.dx-link-edit {
//   width: 116px !important;
//  font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 19px;
// text-align: center;
// color: #FFFFFF;
// margin-bottom:20px;

// }

// td.dx-command-edit.dx-cell-focus-disabled {
//   height:59px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
// }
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
}
.custom-columns {
  display: inline-flex;
  margin-left: 32px !important;
  margin-right: 20px !important ;
  width: 97px;
  height: 27px !important;
  border: none;
  outline: none;
  border-radius: 4px;
  letter-spacing: 0.04em;
  background: #2680eb;
  overflow: hidden;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  position: relative;
  cursor: pointer;
  .custom-text,
  .custom-icon {
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    height: 100%;
  }
  .custom-text {
    padding: 0 5px 0 5px !important;
  }
  .custom-icon {
    position: absolute;
    padding: 0 5px !important;
    bottom: -5%;
    right: -1%;
    border-radius: 0%;
    font-size: 12px !important;
    line-height: 16px !important;
  }
}

.custom-activeRadio.circle-position
  .custom-radio
  .custom-control-label::before {
  top: 0;
}
.custom-activeRadio.circle-position .custom-radio .custom-control-label::after {
  top: 0.245rem;
}

.tooltip .arrow {
  display: none !important;
}
// .date-close-style {
//   width: 18px;
//   height: 18px;
//   border-radius: 50%;
//   justify-content: center;
//   justify-items: center;
//   left: 70.21%;
//   right: 28.26%;
//   top: 33.67%;
//   bottom: 63.89%;
//   color: blue !important;
//   margin-right: 34px !important;
//   background: #f46a6a !important;
// }
// .date-close {
//   color: #ffffff;
//   font-size: large;
//   line-height: 1.7 !important;
//   font-weight: bold !important;
//   background-color: transparent !important;
//   border: none !important;
// }
// .date-close:active {
//   outline: none;
// }
.datee {
  .date-noDataWidth {
    .mx-input {
      width: 134px !important;
      // margin-right: 5px!important;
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
      margin-right: 5px;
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

filter-input {
  justify-items: center;
  align-items: center;
}
.center-icon {
  align-items: center;
  justify-content: center;
}
.custom-clo {
  height: 200px;
  width: 20px;
  background-color: blue;
}
.datee {
  margin-left: 20px !important;
  margin-right: 20px !important;
  .mx-datepicker {
    .mx-icon-calendar {
      color: #ffffff !important;
    }
    .mdi {
      color: #ffffff !important;
    }
    .mx-input::placeholder {
      color: #ffffff !important;
      margin-right: 5px !important;
    }
    .mx-input {
      margin-right: 5px !important;
    }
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

.dash-normal-color {
  color: #495057 !important;
}
.custom-managevisit {
  margin-left: 10px;
  margin-right: 10px;
  width: 124.24px;
  height: 27px;
  background: #2680eb;
  border-radius: 12.5px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  border: none !important;
  color: #ffffff;
}
.custom-managevisit:disabled {
  opacity: 0.5;
  color: #c3c3c3;
}
.custom-signinout {
  margin-left: 10px;
  width: 146px;
  height: 27px;
  color: #ffffff;
  background: #2680eb;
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
  opacity: 0.5;
  color: #c3c3c3;
}
.dashboard-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  padding-top: 8px;
  border-radius: 8px !important;
}
.toolbar-action-buttons {
  border-radius: 13.5px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #ffffff;
  border: none;
  padding: 5px 15px 6px 15px;
  margin: 0 8px;
}
.toolbar-primary {
  background-color: #2680eb;
}
.toolbar-success {
  background-color: #34c38f;
}
.toolbar-alert {
  background-color: #f46a6a;
}
.toolbar-main {
  background-color: #103f5e;
}
.v-line {
  width: 1px;
  height: 23px;
  margin: 0 16px;
  opacity: 0.08;
  background-color: #000000;
}
.toolbar-visits-count {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;
  letter-spacing: 0em;
  color: rgba(147, 147, 147, 0.87);
  margin-left: 28px;
}
.dx-datagrid-rowsview .dx-selection > td .dx-link {
  color: #a5a5a5;
}
.dx-datagrid-rowsview .dx-selection.dx-row:hover > td .dx-link {
  color: #a5a5a5;
}
.resend-compliance-btn {
  border: none;
  background-color: #ffffff;
  padding: 0;
  margin: 0.5px 0 0 9px;
}
.resend-compliance-btn:disabled {
  opacity: 0.5;
  color: #a5a5a5;
}
.dx-checkbox-checked .dx-checkbox-icon {
  background-color: #757575;
}
.dx-checkbox-checked .dx-checkbox-icon::before {
  font-weight: 900;
  top: 55%;
}

// .dx-datagrid-headers {
//   .dx-checkbox-checked .dx-checkbox-icon::before {
//       content: "\f28d"
//   }
// }
.dx-checkbox-indeterminate .dx-checkbox-icon {
  background-color: #757575;
}
.dx-checkbox.dx-state-disabled {
  // .dx-checkbox-icon{
  //   background:#FFFFFF;
  // }
  .dx-checkbox-icon::after {
    content: "";
  }
  .dx-checkbox-icon::before {
    content: "";
  }
}

.dx-checkbox.dx-state-disabled.dx-checkbox-checked {
  .dx-checkbox-icon {
    background: #ffffff;
  }
}
.dx-checkbox.dx-checkbox-checked.dx-state-disabled .dx-checkbox-icon {
  border: 2px solid rgba(0, 0, 0, 0.54);
  border-radius: 2px;
}

// // .dx-selection{}
// .dx-row.dx-data-row.dx-row-lines.dx-column-lines, .dx-row.dx-data-row.dx-row-lines.dx-column-lines.dx-selection{
//   background:rgb(247, 247, 247)!important;
// }

.dx-row.dx-selection:has(.dx-checkbox.dx-state-disabled) {
  background-color: #efefef !important;
}
.dx-link.dx-link-edit.dx-state-disabled {
  pointer-events: none;
  cursor: default;
  opacity: 0.38;
}
// .dx-row{
//   background-color: #fdfdfd !important;
// }
.modal-content {
  border-radius: 26px !important;
}

[aria-label="Column RFID"] {
  .dx-sort.dx-sort-up,
  .dx-sort.dx-sort-down {
    display: none !important;
  }
}
</style>
