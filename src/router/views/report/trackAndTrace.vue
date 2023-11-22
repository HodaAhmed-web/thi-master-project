<template>
    <Layout>
  
        <PageHeader className="d-flex align-items-center " :title="title"/>

        <!-- grid -->
        <section class="emergency-list-table track-trace-white-bg-sec" :class="!showTable ? 'white-section-height' : ''" style="background-color:white">

            <div class="filters-wrapper">

                <div class="filters d-flex align-items-center">

                    <div class="filter user-filter mr-4">

                        <VpMultiselect :showPlaceholderIcon="true" :width="'361'" :isLoading="usersLoading" :showOptionsBorder="true" :showNoResults="true"
                         v-model="user" label="fullName" :options="usersOptions" :allowEmpty="true" :show-labels="true"
                        :title="'User'" :disabled="!usersOptions.length" :backgroundColor="'#f2f2f2'"
                        :noResultMessage="'No results found'" />

                    </div>
                    <div class="filter date-filte mr-4">
                        <date-picker v-model="date" append-to-body lang="en" value-type="YYYY-MM-DD" format="YYYY-MM-DD"
                        placeholder="Date" class="pre-reg-datepicker" :clearable="true" range @input="changeDateFilter" >
                            <i slot="icon-calendar">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                                    :fill="date ? '#103F5E' : '#787878'"/>
                                </svg>
                            </i>
                        </date-picker>
                    </div>
                    
                    <b-button :disabled="!user || !date || isFilter"  pill class="d-flex align-items-center  justify-content-center text-center  filter-btn "  
                        variant="primary" size="sm" @click="onFilterSubmit"> Filter 
                        <i v-if="isFilter" style="margin-left:5px" class="bx bx-loader bx-spin font-size-16 align-middle rounded"></i>
                    </b-button>

                </div>
            </div>
            <div class="emptyspace-ubder-btn">
                <div class="sep-btn-line"></div>
            </div>

            <div v-if="!usersData.length && !showTable" >
                <h6 class="track-trace-hint-grid">Select a user and date range to show information.</h6>
            </div>

            <DxDataGrid v-else id="trackAndTraceGridContainer" :data-source="rowsData" :ref="dataGridRefName" :remote-operations="false"
                :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
                :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true" :repaint-changes-only="true"
                :two-way-binding-enabled="true" :no-data-text="'No data yet'" @content-ready="contentReady($event)"
                @editor-preparing="onEditorPreparing($event)" :class="{ 'no-content': rowsData.length <= 0 } ">

                <DxScrolling  mode="standard" :use-native="true"/>
  
                <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>
  
                <DxFilterRow :visible="true" />
  
                <DxHeaderFilter :visible="true" />
  
                <DxColumnChooser :enabled="true" mode="select" />

                <DxPager :visible="true" :allowed-page-sizes="[5, 10, 25, 50, 100]" :display-mode="'full'" 
                :show-page-size-selector="true" :show-info="true" :show-navigation-buttons="true"/>

  
                <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate" />
                    <DxItem location="before" template="exportButtonTemplate" />
                    <DxItem location="before" template="clearAllTemplate"/>
                </DxToolbar>
                
                <DxColumn data-field="firstName" caption="First Name" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true" :width="200"/>
            
                <DxColumn data-field="lastName" caption="Last Name" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true" :width="200"/>

                <DxColumn data-field="userType" :visible="true" :filter-operations="allowedOperations"
                :allow-filtering="false" :allow-header-filtering="true" :width="200"/>

                <DxColumn data-field="inputType"  caption="Input Type" css-class="whiteSpaceColumn" :allow-filtering="true" :allow-header-filtering="false"
                :visible="true" :filter-operations="allowedOperations" :width="200"/>

                <DxColumn data-field="device" caption="Device" css-class="whiteSpaceColumn"  :allow-filtering="true" :allow-header-filtering="false"
                :visible="true" :filter-operations="allowedOperations" :width="200"/>

                <DxColumn data-field="sites" caption="Site" css-class="whiteSpaceColumn" :visible="true" :allow-filtering="true"
                :allow-header-filtering="false" :filter-operations="allowedOperations" :width="200" />

                <DxColumn data-field="areas" caption="Area" css-class="whiteSpaceColumn"  :visible="true" :allow-filtering="true"
                :allow-header-filtering="false" :filter-operations="allowedOperations" :width="200"/>

                <DxColumn data-field="date" caption="Date" css-class="whiteSpaceColumn" :visible="true" :allow-filtering="false"
                :allow-header-filtering="false" :filter-operations="allowedOperations" :width="200" />

                <template #exportButtonTemplate>

                    <DxDropDownButton
                        :items="buttonData"
                        text="Export"
                        @item-click="onItemClick"
                    />

                </template>
  
                <template #columnButtonTemplate>
                    <button class="custom-columns mx-1" @click="dataGrid.showColumnChooser()">
                        <span class="custom-text">Columns </span>
                        <span class="custom-icon">
                            <b-icon icon="caret-down-fill"></b-icon>
                        </span>
                    </button>
                </template>
  
                <template #clearAllTemplate>
                    <div v-if="showClearAll" class="clear-cols">
                        <div class="custom-line"></div>
                        <Button text="Clear All" @click="reset()" styling-mode="outlined"
                        type="danger" class="clear-CustomColums"/>
                    </div>
                </template>

            </DxDataGrid>
        </section>
    </Layout>
</template>
  
<script>
    const dataGridRefName = "dataGridEmergencyList";
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main.vue";
    import PageHeader from "../../../components/page-header.vue";
    import DxDropDownButton from "devextreme-vue/drop-down-button";
    import { tracAndTraceColumns } from "@/utils/dataSource";
    import "jspdf-autotable";
    import { default as Button } from "devextreme-vue/button";
    import { exportDataGrid } from "devextreme/excel_exporter";
    import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
    import { Workbook } from "exceljs";
    import { jsPDF } from "jspdf";
    import saveAs from "file-saver";

    import DxDataGrid , {
        DxColumn,
        DxFilterRow,
        DxHeaderFilter,
        DxColumnChooser,
        DxToolbar,
        DxItem,
        DxStateStoring,
        DxScrolling,
        DxPager,
    } from "devextreme-vue/data-grid";
    export default {
        name: "trackAndTrace",
        title:"Track and Trace",
        components: {
            Layout,
            PageHeader,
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
            DxPager
        },
        data() {
            return {
                title : "Track and Trace",
                dataGridRefName,
                allowedOperations: ["contains"],
                selectedOperation: "contains", // default icon
                buttonData: ["Excel", "CSV", "PDF"],
                tracAndTraceColumns: tracAndTraceColumns,
                showClearAll : false,
                usersData : [],
                usersOptions : [],
                showTable : false,
                usersLoading : true,
                isFilter : false,
                backgroundColor : '#f2f2f2',
                user: null,
                date: null,
            }
        },
        methods: {
            ...mapActions("grid", [
                "onTableHeader",
                "updateTableHeaders",
                "createTableHeaders",
                "onSetLoading",
                "exportJobBE",
            ]),
            ...mapActions("reports", [
                "fetchTrackTrace",
                "fetchUsers",
                "clearTrackTraceData",
            ]),
            fetchTableHeaders() {
                this.onTableHeader({
                    url: "/track-and-trace-list",
                    headers: tracAndTraceColumns,
                });
            },
            onToggleVisible() {
                this.$bvModal.show("emergencyListColumns");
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
            async customLoad() {
                if (this.userEmail != "lt_techteam@visipoint.com") {
                    await this.onTableHeader({
                        url: "/track-and-trace-list",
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
                    if (!this.getTableHeaders) {
                    this.createTableHeaders({
                        url: "/track-and-trace-list",
                        headers: value,
                        filters: "[]",
                    });
                    } else if (value != JSON.stringify(this.getTableHeaders)) {
                    this.updateTableHeaders({
                        url: "/track-and-trace-list",
                        headers: value,
                        filters: "[]",
                    });
                    }
                    console.log("customSave values",value != JSON.stringify(this.getTableHeaders));
                }
            },
            onEditorPreparing(e) {
                if (e.parentType == "filterRow") {
                    e.editorOptions.placeholder = "Search";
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
                            "Track-and-Trace-List.xlsx"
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
                        "Track-and-Trace-List.csv"
                        );
                    });
                    });
                } else if (e.itemData == "PDF") {
                    const doc = new jsPDF('landscape');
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
                            const header = 'Track and Trace List';
                            const headerWidth = doc.getTextDimensions(header).w;
                            const footer = `Page ${i} of ${pageCount}`;

                            // Header
                            doc.text(header, (pageWidth - headerWidth) / 2, 10);

                            // Footer
                            doc.text(footer, pageWidth / 2 - (doc.getTextWidth(footer) / 2), pageHeight - 5, { baseline: 'bottom' });
                        }

                        doc.save("Track-and-Trace-List.pdf");
                    });
                }

            },
            reset() {
                this.dataGrid.clearFilter("row");
                this.dataGrid.clearFilter("header");
                this.dataGrid.clearSorting();
            },
            changeDateFilter(value){
                // console.log('value', value);
                if(value && value[0] == null) this.date = null;
            },
            formattingString(string){
                console.log('string', string);
                string = string.toString();
                string = string.split(",");
                string = string.join("\n");

                console.log(string);

                return string;
            },
            onFilterSubmit() {
                this.isFilter = true;
                this.fetchTrackTrace({
                    id: [this.user.id],
                    date: this.date,
                }).then((data)=>{
                    console.log('data', data);
                    this.showTable = true;
                    this.isFilter = false;
                    this.usersData = data.data;
                });
            },
        },
        watch: {
            getTableHeaders(value) {
                console.log("watch", value);
            },
            getExportProgessAppearance(value) {
                value && this.$bvModal.show("exportingProgress");
            },
        },
        computed: {
            ...mapGetters("reports", ["getTrackTrace", "getUsers"]),       
            ...mapGetters("grid", [
                "getTableHeaders",
                "getTableFilters",
                "getExportProgessAppearance",
                "getVaccinePCRColumnAppearance",
            ]),
            ...mapGetters("authfack", [ 
                "userDetails",
                "currentEntity",  
            ]),
            rowsData() {
                return this.usersData &&
                this.usersData.length > 0
                    ? this.usersData.map((row) => {
                        return {
                            firstName: row.first_name ? row.first_name : "-",
                            lastName: row.last_name ? row.last_name : "-",
                            userType: row.current_entity.user_type ? row.current_entity.user_type.name : "-",
                            inputType: row.inputTypes && row.inputTypes.length > 0 ? this.formattingString(row.inputTypes) : "-",
                            device: row.devices && row.devices.length > 0 ? this.formattingString(row.devices) : "-",
                            date: row.dates && row.dates.length > 0 ? this.formattingString(row.dates) : "-",
                            sites: row.sites && row.sites.length > 0 ? this.formattingString(row.sites) : "-",
                            areas: row.areas && row.areas.length > 0 ? this.formattingString(row.areas) : "-",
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
            this.backgroundColor = '';
            this.backgroundColor = 'red';
            this.fetchUsers().then((data)=>{
                // console.log('data', data);   
                this.usersLoading = false;
                this.usersOptions = data.data
            });
        },
        created() {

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
    }
  </script>
  
  
  <style lang="scss" scoped>
    button.btn.d-flex.align-items-center.justify-content-center.text-center.filter-btn.btn-primary.btn-sm.rounded-pill {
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
    .filters-wrapper {
        margin-left: 31px;
        .filter-title {
            color: #495057;
            font-weight: 400;
        }
        .filter {
            width: 361px !important;
            height: 55px !important;
        }
    }
    .search-wrapper {
        width: 20%;
        margin: 1% 0;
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
    
    p {
        font-size: 12px;
        color: #b9b7b7;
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
    h6.track-trace-hint-grid {
        margin-top: 3rem !important;
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        
        margin-bottom: 15px !important;
        color: #939393;
        margin-left: 31px;
        
    }

    .filter-users-track-trace {
        margin-left: 100px !important;
    }




</style>
  
<style lang="scss">
    .pre-reg-datepicker{
        .mx-input{
            height: 55px !important;
        }
        input.mx-input::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            letter-spacing: 0.25px;
            margin-left: 20px;
            padding-left: 10px;
            color: #787878;
        }
        .mx-input:disabled{
            &::placeholder{
                color: #787878;
                opacity: 0.2;
            }
        }

    }
  
    div#trackAndTraceGridContainer {
        .dx-datagrid-headers .dx-datagrid-table .dx-row > td {
            font-family: 'Lato';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 17px;
            /* identical to box height */
            color: #939393;
        }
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
            padding-bottom: 55px!important;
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
            height: 56px;
            overflow: visible;
            margin-bottom: 10px;
        }
        .custom-line {
            width: 1px;
            height: 27px;
            opacity: 0.08;
            background: #000000;
            opacity: 0.08;
            position: absolute;
            margin-left: 15px;
        }

        .dx-datagrid-headers .dx-datagrid-content {
            margin-bottom: -5px !important; 
        }

        .dx-placeholder{
            margin-top: 3px !important;
        }

    }

    .whiteSpaceColumn {
        white-space: break-spaces !important;
    }


  

    .track-trace-white-bg-sec {
        background-color: white;
        padding-left: 0px;
        padding-top: 25px;
        border-radius: 8px!important;
    }

    .white-section-height{
        height: 490px;
    }

    // .user-filter{
    //     .multiselect__tags {
    //         background: #f2f2f2 !important;
    //     }
    // }


</style>
  