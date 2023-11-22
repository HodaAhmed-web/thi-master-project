<template>
  <Layout>
        <PageHeader className="d-flex align-items-center" :title="title">
            <b-button @click="startSessionModal()" pill class="d-flex align-items-center justify-content-center text-center session-btn"  variant="primary" size="sm" >
                Start Session
            </b-button>
        </PageHeader>

        <!-- grid -->
        <section class="emergency-list-table emergency-sessions-white-bg-sec" style="background-color:white">

            <DxDataGrid id="gridEmergencySessions" :data-source="rowsData" :ref="dataGridRefName" :remote-operations="false"
            :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
            :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true" :repaint-changes-only="true"
            :two-way-binding-enabled="true" :no-data-text="'No sessions yet'" @editor-preparing="onEditorPreparing($event)"
            @content-ready="contentReady($event)">

                <DxScrolling  mode="standard" :use-native="true"/>
                <DxPaging :page-size="5" />
                <DxPager :visible=" rowsData.length  ? true : false" :allowed-page-sizes="[5, 10, 25, 50, 100]" :display-mode="'full'"
                :show-page-size-selector="true" :show-info="true" :show-navigation-buttons="true"/>
                
                <DxStateStoring :enabled="true" type="custom" :customSave="customSave" :customLoad="customLoad"/>
                <DxFilterRow :visible="true" />
                <DxSorting mode="single"/>
                <DxHeaderFilter :visible="true" />

                <DxColumnChooser :enabled="true" mode="select" />

                <DxExport :enabled="true" :allow-export-selected-data="false" />

                <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate" />
                    <DxItem location="before" template="exportButtonTemplate" />
                    <DxItem location="before" template="clearAllTemplate"/>
                </DxToolbar>
            
                <DxColumn  data-field="name" caption="Session Name" :allow-header-filtering="false" 
                :filter-operations="allowedOperations" :visible="true" cell-template="session-name-cell" />

                <DxColumn data-field="started_by" caption="Started By" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true"/>

                <DxColumn data-field="started_at" format="yyyy/MM/dd HH:mm:ss" caption="Started At" :allow-editing="false" :visible="true"
                :allow-filtering="true" :filter-operations="allowedOperations"/>

                <DxColumn data-field="ended_by" caption="Ended By" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true"/>

                <DxColumn data-field="ended_at" caption="Ended At" format="yyyy/MM/dd HH:mm:ss" :allow-editing="false" :visible="true"
                :allow-filtering="true" :filter-operations="allowedOperations" :allow-header-filtering="false" />

                <DxColumn data-field="areas" :allow-filtering="false" :allow-header-filtering="true"
                :allow-editing="false" :visible="true"/>

                <DxColumn data-field="type" caption="Type" :allow-header-filtering="false"
                :visible="true" :width="200" :allow-filtering="true" :filter-operations="allowedOperations"/>

                <DxColumn data-field="actions" caption="Actions" :allow-filtering="false"
                :allow-exporting="false" :allow-editing="false" :visible="true" :allow-sorting="false"
                cell-template="action-session-cell"/>

                <template #exportButtonTemplate>
                    <DxDropDownButton :items="buttonData" text="Export" @item-click="onItemClick" />
                </template>

                <template #columnButtonTemplate>
                    <button class="custom-columns mx-1" @click="dataGrid.showColumnChooser()">
                        <span class="custom-text">Columns </span>
                        <span class="custom-icon">
                            <b-icon icon="caret-down-fill"></b-icon>
                        </span>
                    </button>
                </template>

                <template #action-session-cell="{ data }">
                    <b-button v-if="data.data.status == 'active'" @click="viewSessionData( data.data.id , data.data.name)"  class="d-flex align-items-center text-center  join-btn"  
                        >Join</b-button>                
                </template>

                <template #session-name-cell="{ data }">
                    <div @click="viewSessionData( data.data.id , data.data.name)" v-if="data.data.status != 'active'" class="inactive-session" >
                        <span>{{ data.data.name }}</span>
                    </div>

                    <div @click="viewSessionData( data.data.id , data.data.name)" v-else class="text-green bold-cell active-session">
                        <span> 
                            <svg style="margin-right:9px" width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="4.5" cy="4.5" r="4.5" fill="#34C38F"/> 
                            </svg> {{ data.data.name }}  
                        </span>  
                    </div>
                </template>

                <template #clearAllTemplate>
                    <div v-if="showClearAll" class="clear-cols">
                        <div class="custom-line"></div>
                        <Button text="Clear All" @click="reset()"
                        styling-mode="outlined" type="danger" class="clear-CustomColums"/>
                    </div>
                </template>


            </DxDataGrid>
        </section>

        <!-- Start Sessin Modal  -->
        <startSessionForm />
    </Layout>
</template>

<script>
    const dataGridRefName = "dataGridEmergencySessions";
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main.vue";
    import PageHeader from "../../../components/page-header.vue";
    import { exportDataGrid } from "devextreme/excel_exporter";
    import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
    import { Workbook } from "exceljs";
    import DxDropDownButton from "devextreme-vue/drop-down-button";
    import saveAs from "file-saver";
    import { jsPDF } from "jspdf";
    import { emergencySessionsListColumns } from "@/utils/dataSource";
    import startSessionForm from "@/components/emergency/startSession";
    import moment from "moment";
    import "jspdf-autotable";
    import { default as Button } from "devextreme-vue/button";


    import DxDataGrid , {
        DxColumn,
        DxFilterRow,
        DxHeaderFilter,
        DxColumnChooser,
        DxExport,
        DxStateStoring,
        DxToolbar,
        DxItem,
        DxPaging,
        DxPager,
        DxSorting,
        DxScrolling,
    } from "devextreme-vue/data-grid";
    export default {
        name: "EmergencySessionsList",
        title:"Emergency Sessions",
        components: {
            Layout,
            PageHeader,
            DxDataGrid,
            DxColumn,
            DxFilterRow,
            DxHeaderFilter,
            DxColumnChooser,
            DxExport,
            DxStateStoring,
            DxToolbar,
            DxItem,
            DxDropDownButton,
            DxPaging,
            DxPager,
            startSessionForm,
            DxSorting,
            Button,
            DxScrolling
        },
        data() {
            return {
                title : "Emergency Sessions",
                dataGridRefName,
                allowedOperations: ["contains"],
                selectedOperation: "contains", // default icon
                isServerSideExport: false,
                buttonData: ["Excel", "CSV", "PDF"],
                emergencySessionsListColumns: emergencySessionsListColumns,
                statusHeaderFilter: [],
                areaHeaderFilter: [],
                userTypeHeaderFilter: [],
                isDisabled: false,
                loggedUser:'',
                showClearAll : false,
                emergencySessionsListData : [],
            }
        },
        methods: {
            ...mapActions("grid", [
                "onTableHeader",
                "updateTableHeaders",
                "createTableHeaders",
                "onSetLoading",
            ]),
            ...mapActions("emergency", [
                "fetchGridEmergencySessionsListData",
                "getAllEmergencySessions",
                // "fetchSessionData",
            ]),
            async customLoad() {
                if (this.userEmail !== "lt_techteam@visipoint.com") {
                    await this.onTableHeader({
                    url: "/emergencies-sessions",
                    });
                    let value = this.getTableHeaders;
                    console.log("customLoad");
                    return value;
                }
            },
            customSave(gridState) {
                if (this.userEmail !== "lt_techteam@visipoint.com") {
                    gridState.pageIndex = 0;
                    gridState.pageSize = 5;
                    let value = JSON.stringify(gridState);
                    value = value.replace(',"selectedRowKeys":[]', "");

                    if (!this.getTableHeaders) {
                    this.createTableHeaders({
                        url: "/emergencies-sessions",
                        headers: value,
                        filters: "[]",
                    });
                    } else if (value != JSON.stringify(this.getTableHeaders)) {
                    this.updateTableHeaders({
                        url: "/emergencies-sessions",
                        headers: value,
                        filters: "[]",
                    });
                    }
                    console.log("customSave value",value != JSON.stringify(this.getTableHeaders));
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
                        "Emergency-Sessions-List.xlsx"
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
                        "Emergency-Sessions-List.csv"
                        );
                    });
                    });
                } else if (e.itemData == "PDF") {
                    const doc = new jsPDF("landscape");
                    exportDataGridToPdf({
                        jsPDFDocument: doc,
                        component: this.dataGrid,
                        showHead: "everyPage",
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
                            const header = 'Emergency Sessions List';
                            const headerWidth = doc.getTextDimensions(header).w;
                            const footer = `Page ${i} of ${pageCount}`;

                            // Header
                            doc.text(header, (pageWidth - headerWidth) / 2, 10);

                            // Footer
                            doc.text(footer, pageWidth / 2 - (doc.getTextWidth(footer) / 2), pageHeight - 5, { baseline: 'bottom' });
                        }
                        doc.save("Emergency-Sessions-List.pdf");
                    });
                }
            },
            // onItemClick(e) {
            //     if (e.itemData == "Excel") this.exportXLSX();
            //     else if (e.itemData == "CSV") this.exportCSV();
            //     else if (e.itemData == "PDF") this.exportPDF();
            // },
            // async exportPDF() {
            //     await this.getAllEmergencySessions({
            //         sortObject: this.sortObject,
            //         finalFilterObject: this.finalFilterObject,
            //         limit: this.totalCount,
            //         isExporting: true,
            //     });
            //     const columnNames = this.dataGrid.getVisibleColumns();
            //     const columns = [];
            //     for (let i = 0; i < columnNames.length; i++) {
            //         if (columnNames[i].allowExporting)
            //         columns.push(columnNames[i].caption);
            //     }
            //     const doc = new jsPDF("landscape");
            //     // this.onSetLoading({ value: true });
            //     const { extractedData } = this;
            //     const headers = columns;
            //     this.pdfTableHeaders = headers;
            //     doc.autoTable({
            //         columns: this.pdfTableHeaders,
            //         body: extractedData("pdf"),
            //         styles: {
            //         fontSize: this.onSetPdfFont(this.pdfTableHeaders.length),
            //         cellWidth: "wrap",
            //         },
            //         didParseCell: (data) => {
            //         if (
            //             data.column.index === 0 &&
            //             data.cell.section === "body" &&
            //             headers.includes("Image")
            //         ) {
            //             data.cell.styles.minCellHeight = 10;
            //             data.cell.styles.minCellWidth = 10;
            //             data.cell.text = "";
            //         }
            //         },
            //         didDrawCell: (data) => {

            //         // Header
            //         doc.setFontSize(15);
            //         doc.text("Emergency Sessions List", 10, 10);

            //         if (
            //             data.column.index === 0 &&
            //             data.cell.section === "body" &&
            //             data.row.raw[0] != null
            //         ) {
                        
            //             doc.addImage(
            //             data.row.raw[0],
            //             "JPEG",
            //             data.cell.x + 2,
            //             data.cell.y + 2,
            //             5,
            //             5
            //             );
            //         }
            //         },
            //     });
            //     doc.save("Emergency-Sessions-List.pdf");
            // },
            // exportXLSX() {
            //     this.isExport = true;
            //     const workbook = new Workbook();
            //     const worksheet = workbook.addWorksheet("Main sheet");

            //     exportDataGrid({
            //         component: this.dataGrid,
            //         worksheet,
            //         autoFilterEnabled: true,
            //         // topLeftCell: { row: 2, column: 2 },
            //         customizeCell: ({ gridCell, excelCell }) => {
            //         if (gridCell.rowType === "data") {
            //             if (gridCell.column.dataField === "image" && gridCell.value) {
            //             excelCell.value = undefined;

            //             const image = workbook.addImage({
            //                 base64: gridCell.value,
            //                 extension: "png",
            //             });

            //             worksheet.getRow(excelCell.row).height = 90;
            //             worksheet.addImage(image, {
            //                 tl: { col: excelCell.col - 1, row: excelCell.row - 1 },
            //                 br: { col: excelCell.col, row: excelCell.row },
            //             });
            //             }
            //         }
            //         },
            //     }).then(() => {
            //         workbook.xlsx.writeBuffer().then((buffer) => {
            //         saveAs(
            //             new Blob([buffer], { type: "application/octet-stream" }),
            //             "Emergency-Sessions-List.xlsx"
            //         );
            //         this.isExport = false;
            //         });
            //     });
            // },
            // exportCSV() {
            //     this.dataGrid.beginUpdate();
            //     const workbook = new Workbook();
            //     const worksheet = workbook.addWorksheet("Main sheet");

            //     exportDataGrid({
            //         component: this.dataGrid,
            //         worksheet: worksheet,
            //     }).then(() => {
            //         workbook.csv.writeBuffer().then((buffer) => {
            //         saveAs(
            //             new Blob([buffer], { type: "application/octet-stream" }),
            //             "Emergency-Sessions-List.csv"
            //         );
            //         this.dataGrid.endUpdate();
            //         });
            //     });
            // },
            // extractedData(type) {
            //     const { rowsData } = this;
            //     const columnNames = this.dataGrid.getVisibleColumns();
            //     const columns = [];
            //     for (let i = 0; i < columnNames.length; i++) {
            //         if (columnNames[i].allowExporting)
            //         columns.push(columnNames[i].dataField);
            //     }
            //     const columnsObject = columns.reduce((a, v) => ({ ...a, [v]: v }), {});
            //     console.log("columnsObject", columnsObject);
            //     const data = rowsData;
            //     console.log("extracteddata", rowsData);
            //     return data && data.length > 0
            //         ? data.map((row) => {
            //             ["data", "Data", "Compliances"].forEach((e) => delete row[e]); // reomve unexported columns
            //             // const keys = Object.keys(row);
            //             const filterdRow = {};
            //             columns.forEach((key) => {
            //             if (key in columnsObject) {
            //                 return (filterdRow[key] = row[key]);
            //             }
            //             });

            //             return type == "pdf" ? Object.values(filterdRow) : filterdRow;
            //         })
            //         : [];
            // },
            // onSetPdfFont(length) {
            //     if (length >= 10) {
            //         return 4;
            //     } else if (length >= 8) {
            //         return 6;
            //     } else {
            //         return 8;
            //     }
            // },
            onToggleVisible() {
                this.$bvModal.show("emergencySessionsListColumns");
            },
            contentReady(e) {
                let sortedExp = this.getSortedColumns();
                let filterExp = e.component.getCombinedFilter();
                if(filterExp || sortedExp) {
                    this.showClearAll = true;
                }else{
                    this.showClearAll = false;
                }
                this.setColumnChooserPosition();
            },
            getSortedColumns() {
                let allColumns = Array.from(Array(this.dataGrid.columnCount()).keys()).map(index => this.dataGrid.columnOption(index));
                allColumns = allColumns.find(col => col.sortIndex != null);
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
            viewSessionData(id, name ) {
                document.getElementById("preloader").style.display = "block";
                document.getElementById("status").style.display = "block";
                this.$router.push({ path: `/emergency-sessions/${name}/${id}`});
                // this.fetchSessionData({ id, name, redirect: true });
            }, 
            startSessionModal(){
                this.$bvModal.show("startSessionModal");
                setTimeout(() => {
                    const selectAllText = document.querySelector(".dx-treeview-select-all-item .dx-checkbox-text");
                   if(selectAllText) selectAllText.innerHTML = "All";
                }, 110);
            },
            onEditorPreparing(e) {
                if (e.parentType == "filterRow") {
                    e.editorOptions.placeholder = "Search";
                }
            },
            fetchTableHeaders() {
                this.onTableHeader({
                    url: "/emergencies-sessions",
                    headers: emergencySessionsListColumns,
                });
            },
            reset() {
                this.dataGrid.clearFilter("row");
                this.dataGrid.clearFilter("header");
                this.dataGrid.clearSorting();
            },
        },
        watch: {
            getTableHeaders(value) {
                console.log("watch", value);
            },
        },
        computed: {
            ...mapGetters("emergency", [
                "getGridEmergencySessionsListData",
            ]),            
            ...mapGetters("dailyLogbook", [
                "getAreas",
            ]),
            ...mapGetters("grid", [
                "getTableHeaders",
                "getTableFilters",
            ]),
            ...mapGetters("authfack", [ 
                "userDetails",
                "currentEntity",
            ]),
            rowsData() {
                // console.log("emergencySessionsListData", this.getGridEmergencySessionsListData);
                return this.emergencySessionsListData &&
                    this.emergencySessionsListData.length > 0
                    ? this.emergencySessionsListData.map((row) => {
                        let startBy = '';
                        let endBy = '-';
                        let areasString = '';
                        for(let i=0 ;i < row.areas.length ; i++){
                            areasString += row.areas[i].name + (((i+1) < row.areas.length)? ', ' : '');
                        }

                        if(row.user_started){
                            if(row.user_started.email !== 'lt_techteam@visipoint.com'){
                                startBy = 'Admin - '+row.user_started.fullName;
                            }else{
                                startBy = 'Admin - CS';
                            }
                        }

                        if(row.user_ended && row.user_ended != null){
                            if(row.user_ended.email !== 'lt_techteam@visipoint.com'){
                                endBy = 'Admin - '+row.user_ended.fullName;
                            }else{
                                endBy = 'Admin - CS';
                            }
                        }

                        
                        return {
                            name: row.name,
                            status:(!row.user_ended || row.user_ended == null)? "active" : "inactive",
                            started_by: startBy,
                            started_at: moment(new Date(row.start_time + " UTC")).format("YYYY-MM-DD hh:mm:ss A"),
                            ended_by: endBy,
                            ended_at: (row.end_time && row.end_time != null) ?  moment(new Date(row.end_time + " UTC")).format("YYYY-MM-DD hh:mm:ss A") : "-",
                            type: (row.type && row.type != null) ? row.type : "-",
                            areas : areasString,
                            id : row.id,
                        };
                }): [];
            },
            dataGrid() {
                return this.$refs[this.dataGridRefName].instance;
            },
            userEmail() {
                return this.userDetails && this.userDetails.email;
            },  
        },
        beforeMount() {
            this.fetchGridEmergencySessionsListData().then((data)=>{
                // console.log(data);
                this.emergencySessionsListData = data.data;
                this.dataGrid.endCustomLoading();
            });
        },
        created() {
            setTimeout(()=>{
                this.dataGrid.beginCustomLoading();
            },100);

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
            // let entityId = this.currentEntity.id;

            // console.log("socket connected: ", this.$socket.connected);
            // this.$socket.emit("message", "Socket Works From EmergencySessionsList !!!");
            // this.$socket.emit("join", { entity: entityId });
        },
        // sockets: {
        //     connect() {
        //         // Fired when the socket connects.
        //         console.log("server connected");
        //     },
        //     disconnect() {
        //         console.log("server disconnected");
        //     },

        //     welcome(data) {
        //         console.log("welcome", data);
        //     },
        //     update(data) {
        //         console.log("update row", data);
        //         this.dataGrid.refresh().then(function () {
        //             console.log("refreshed");
        //         });
        //     },
        //     joined(data) {
        //         console.log("joined", data);
        //     },
        // },        
    }
</script>


<style lang="scss" scoped>
button.btn.d-flex.align-items-center.text-center.join-btn.btn-secondary.dx-template-wrapper {
    display: flex;
    background: #34C38F;
    border-radius: 12.5px;
    height: 25px!important;
    width: 124px!important;
    display: flex;
    justify-content: center;
    border: none;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 18px;
    text-align: center;
    color: #FFFFFF;
}
    .circle {
      width: 100px;
      height: 100px;
        background: #34c38f;
      border-radius: 50%
    }
  .text-success {
    color: #34c38f;
  }

h6.hint-grid {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 19px;
  // margin-left:30px;
  margin-bottom: 0 !important;
  color: #495057;
  margin-left: 30px;
}

p {
  font-size: 12px;
  color: #b9b7b7;
}

img {
  height: 42px;
}

.emergency-list-table {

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

.white-bg-sec {
  background-color: white;
  border-radius:8px
//   padding-left: 30px;
//   padding-top: 32px;
}


button.btn.d-flex.align-items-center.justify-content-center.text-center.session-btn.btn-primary.btn-sm.rounded-pill {
    margin-left:45px;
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

</style>

<style lang="scss">
.no-content {
                background: #FFFFFF;
display: flex;
    // align-items: center;
    justify-content: center;
height:300px;
color: #495057;
p{
    margin-top:100px;
    color: #495057;
     font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 19px;
text-align: center;
}
}

    .dx-datagrid-header-panel {
        padding-left: 0 !important;
        padding-right: 0 !important;
    }


    div#gridEmergencySessions {
        .dx-datagrid-rowsview.dx-datagrid-nowrap.dx-empty.dx-scrollable.dx-visibility-change-handler.dx-scrollable-both.dx-scrollable-simulated {
    height: 200px;
    .dx-datagrid-nodata {
    font-family: 'Lato';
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
        margin-bottom: 109px!important;
    }
.dx-datagrid-header-panel {
        padding-left: 0 !important;
        padding-right: 0 !important;
    }
    tr.dx-row.dx-column-lines.dx-header-row {
  font-family: 'Lato';
font-style: normal;
font-weight: 400!important;
font-size: 14px!important;
line-height: 17px!important;
color: #939393!important;
height: 68px!important;
}
.dx-toolbar .dx-toolbar-items-container {
    height:76px;
    overflow: visible;
    // margin-bottom: 10px;
}
// .dx-datagrid-rowsview .dx-row{
//     height:59px!important;
// } 
.dx-datagrid-filter-row .dx-menu .dx-menu-horizontal .dx-menu-items-container{
    top:0px !important;
}
.dx-editor-cell .dx-texteditor .dx-texteditor-input{
    height:48px!important;
    line-height: 17px!important;
}
.custom-line {
  width: 1px;
  height: 27px;
  opacity: 0.08;
//   margin-left:34px;
  background: #000000;
  opacity: 0.08;
  position: absolute;
  margin-left: 15px;
  // left: 69%;
  // top: 10px;
}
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
}

.inactive-session{
    text-decoration: underline;
    cursor: pointer;
}

.active-session{
    cursor: pointer;
}

.emergency-sessions-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  padding-top: 25px;
  border-radius: 8px!important;
}


</style>