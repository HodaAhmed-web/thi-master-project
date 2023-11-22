<template>
    <Layout>
        <b-modal id="announcement-data-modal" size="lg" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="announcement-data-modal">
            <viewAnnouncementData/>  
        </b-modal>

        <b-modal id="deleteAnnouncementModal" size="lg"  class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="deleteAnnouncementModal">
            <deleteAnnouncementModal @deleteAnnouncementEvent="fetchAllAnnouncementsData"/>  
        </b-modal>
        <div class="d-flex" style="align-items: baseline;">
            <PageHeader className="d-flex align-items-center" :title="title"/>
            <b-button @click="redirectToAddAnnouncement()" pill class="d-flex align-items-center 
            justify-content-center text-center add-announcement-btn " variant="primary" size="sm">Add</b-button>
        </div>

          <!-- grid -->
        <section class="announcements-table announcements-white-bg-sec" style="background-color:white">
            <DxDataGrid
            id="gridAnnouncementsData"
            :data-source="announcements"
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
            :no-data-text="'No announcements yet'"
            @editor-preparing="onEditorPreparing($event)"
            @content-ready="contentReady($event)"
            >
                <DxScrolling mode="standard" :use-native="true" />
                <DxPaging :page-size="5" />
                <DxPager
                    :visible="true"
                    :allowed-page-sizes="[5, 10, 25, 50, 100]"
                    :display-mode="'full'"
                    :show-page-size-selector="true"
                    :show-info="true"
                    :show-navigation-buttons="true"
                />

                <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>

                <DxFilterRow :visible="true" />

                <DxHeaderFilter :visible="true" />

                <DxColumnChooser :enabled="true" mode="select" />

                <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate" />
                    <DxItem location="before" template="exportButtonTemplate" />
                    <DxItem location="before" template="clearAllTemplate" />
                </DxToolbar>

                <DxColumn
                    data-field="title"
                    caption="Title"
                    :allow-header-filtering="false"
                    :allow-filtering="true"
                    :filter-operations="allowedOperations"
                    :visible="true"
                    :width="200"
                    data-type="string"
                />

                <DxColumn
                    data-field="createdBy"
                    caption="Created By"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="true"
                    :allow-header-filtering="false"
                    data-type="string"
                />

                <DxColumn
                    data-field="createdAt"
                    caption="Created At"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="true"
                    :allow-header-filtering="false"
                    data-type="string"
                />

                <DxColumn
                    data-field="user_types"
                    caption="User Types"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="true"
                    :allow-header-filtering="false"
                    data-type="string"
                    :width="400"  
                    css-class="userTypesAnnouncementsColumn"
                />

                <DxColumn
                    data-field="status"
                    caption="Status"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="false"
                    :allow-header-filtering="true"
                    data-type="string"
                    cell-template="status-cell"
                />

                <DxColumn
                    data-field="publish_time"
                    caption="Publish Time"
                    :allow-header-filtering="false"
                    :filter-operations="allowedOperations"
                    :visible="true"
                    data-type="string"
                />

                <DxColumn
                    data-field="expiry_time"
                    caption="Expiry Time"
                    :allow-header-filtering="false"
                    :filter-operations="allowedOperations"
                    :visible="true"
                    data-type="string"
                />

                <DxColumn
                    data-field="urgent"
                    caption="Urgent"
                    :allow-header-filtering="true"
                    :filter-operations="allowedOperations"
                    :visible="true"
                    :allow-filtering="false"
                    data-type="string"
                />

                <DxColumn
                    data-field="pinned"
                    caption="Pinned"
                    :allow-header-filtering="true"
                    :filter-operations="allowedOperations"
                    :visible="true"
                    :allow-filtering="false"
                    data-type="string"
                />

                <DxColumn
                    data-field="editBy"
                    caption="Last Edit By"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="true"
                    :allow-header-filtering="false"
                    data-type="string"
                />

                <DxColumn
                    data-field="editAt"
                    caption="Last Edit At"
                    :allow-editing="false"
                    :visible="true"
                    :filter-operations="allowedOperations"
                    :allow-filtering="true"
                    :allow-header-filtering="false"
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
                    cell-template="action-cell"
                    data-type="object"
                    :width="400"
                />

                    <template #status-cell="{ data }">
                        <span :class="data.data.is_active ? 'active-announcements' : data.data.is_scheduled ? 'scheduled-announcements' : 'expire-announcements' " >{{ data.data.status }}</span>
                    </template>

                    <template #action-cell="{ data }">
                        <ActionCell :announcementData="data.data"/>
                    </template>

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
                    <Button text="Clear All" @click="reset()" styling-mode="outlined" type="danger"
                        class="clear-CustomColums" />
                    </div>
                </template>

            </DxDataGrid>
        </section>
    </Layout>
</template>
  
<script>
    const dataGridRefName = "announcementsDataGrid";
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main";
    import PageHeader from "../../../components/page-header.vue";
    import ActionCell from "@/components/announcements/ActionCell";
    import viewAnnouncementData from "@/components/announcements/viewAnnouncementData";
    import deleteAnnouncementModal from "@/components/announcements/deleteAnnouncementModal";
    import DxDropDownButton from "devextreme-vue/drop-down-button";
    import { announcementsColumns } from "@/utils/dataSource";
    import "jspdf-autotable";
    import { default as Button } from "devextreme-vue/button";
    import { exportDataGrid } from "devextreme/excel_exporter";
    import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
    import { Workbook } from "exceljs";
    import saveAs from "file-saver";
    import { jsPDF } from "jspdf";
    import moment from "moment";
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
        name: "announcements",
        title: "Announcements",
        components: {
            Layout,
            PageHeader,
            deleteAnnouncementModal,
            viewAnnouncementData,
            ActionCell,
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
        },
        data() {
            return {
                title: "Announcements",
                dataGridRefName,
                announcements : [],
                isLoading : true,
                announcementsColumns: announcementsColumns,
                allowedOperations: ["contains"],
                selectedOperation: "contains", // default icon
                buttonData: ["Excel", "CSV", "PDF"],
                showClearAll: false,
            };
        },
        computed: {
            ...mapGetters("authfack", [ "userDetails", "currentEntity" ]),
            ...mapGetters("grid", [ "getTableHeaders", "getTableFilters" ]),
            dataGrid() {
                return this.$refs[this.dataGridRefName].instance;
            },
            userEmail() {
                return this.userDetails && this.userDetails.email;
            }, 
        },
        watch: {
            getTableHeaders(value) {
                console.log("watch", value);
            },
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
        methods: {
            ...mapActions("announcements", [ "fetchAllAnnouncements" ]),
            ...mapActions("grid", [
                "onTableHeader",
                "updateTableHeaders",
                "createTableHeaders",
                "onSetLoading",
            ]),
            redirectToAddAnnouncement() {
                this.$router.push({ path: `/add-announcement` });
            },
            goToAnnouncementDetails(announcement){
                this.$router.push({
                    path: "/announcement-details",
                    query: {
                        id: announcement.id,
                        title: announcement.title,
                    },
                });
            },
            fetchAllAnnouncementsData(){
                // console.log('deleted');
                this.gridLoader();
                this.announcements = [];
                this.isLoading = true;
                let currentDateTime = new Date();
                // console.log('currentDateTime',currentDateTime);
                this.fetchAllAnnouncements().then((data)=>{
                    // console.log('data', data);
                    if(data && data.length){
                        data.map((announcement)=>{

                            let publish_date = new Date(announcement.publish_date);
                            let expiry_date = announcement.expiry_date ? new Date(announcement.expiry_date) : null; 

                            if(publish_date > currentDateTime){
                                announcement.status = 'Scheduled';
                                announcement.is_scheduled = true;
                            }else if(publish_date < currentDateTime && expiry_date > currentDateTime || !expiry_date){
                                announcement.status = 'Active';
                                announcement.is_active = true;
                            }else if(expiry_date < currentDateTime){
                                announcement.status = 'Expired';
                                announcement.is_expire = true;
                            }
                            announcement.user_types = announcement.userTypes.join(' - ');
                            announcement.createdBy = `Admin - ${announcement.created_by}`;
                            announcement.createdAt = moment(announcement.created_at).format('DD/MM/YYYY - hh:mm A');
                            announcement.publish_time = moment(announcement.publish_date).format('DD/MM/YYYY - hh:mm A');
                            announcement.expiry_time = announcement.expiry_date ? moment(announcement.expiry_date).format('DD/MM/YYYY - hh:mm A') : 'Never';
                            announcement.urgent = announcement.urgent ? 'Yes' : 'No';
                            announcement.pinned = announcement.is_pinned ? 'Yes' : 'No';
                            announcement.editAt = announcement.updated_at ? moment(announcement.updated_at).format('DD/MM/YYYY - hh:mm A') : '-';
                            announcement.editBy = announcement.updated_by ? `Admin - ${announcement.updated_by}` : '-';
                            // announcement.data = announcement;
                            this.announcements.push(announcement);
                        })
                    }
                    this.isLoading = false;
                    this.dataGrid.endCustomLoading();
                });
            },
            async customLoad() {
                if (this.userEmail != "lt_techteam@visipoint.com") {
                    await this.onTableHeader({
                    url: "/announcements",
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
                        console.log('createTableHeaders');
                        this.createTableHeaders({
                            url: "/announcements",
                            headers: value,
                            filters: "[]",
                        });
                    } else if (value != JSON.stringify(this.getTableHeaders)) {
                        console.log('updateTableHeaders');
                        this.updateTableHeaders({
                            url: "/announcements",
                            headers: value,
                            filters: "[]",
                        });
                    }
                    console.log("customSave value",value != JSON.stringify(this.getTableHeaders));
                }
            },
            fetchTableHeaders() {
                this.onTableHeader({
                    url: "/announcements",
                    headers: announcementsColumns,
                });
            },
            onToggleVisible() {
                this.$bvModal.show("announcementsColumns");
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
                let allColumns = Array
                .from(Array(this.dataGrid.columnCount()).keys())
                .map((index) => this.dataGrid.columnOption(index));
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
                            "announcements.xlsx"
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
                            "announcements.csv"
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
                            const header = 'Announcements';
                            const headerWidth = doc.getTextDimensions(header).w;
                            const footer = `Page ${i} of ${pageCount}`;

                            // Header
                            doc.text(header, (pageWidth - headerWidth) / 2, 10);

                            // Footer
                            doc.text(footer, pageWidth / 2 - (doc.getTextWidth(footer) / 2), pageHeight - 5, { baseline: 'bottom' });
                        }

                        doc.save("announcements.pdf");
                    });
                }
            },
            reset() {
                this.dataGrid.clearFilter("row");
                this.dataGrid.clearFilter("header");
                this.dataGrid.clearSorting();
            },
            gridLoader(){
                setTimeout(()=>{
                    this.dataGrid.beginCustomLoading();
                },100);
            }
        },
        beforeMount() {
            this.fetchAllAnnouncementsData();
        },
    };
</script>
  
<style lang="scss">
    button.btn.d-flex.align-items-center.justify-content-center.text-center.add-announcement-btn.btn-primary.btn-sm.rounded-pill{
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

    // .announcement-text{
    //     width: 96%;
    // }

    // .announcement-icon{
    //     width: 4%;
    // }

    // .announcementsActions.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget{
    //     width: 52px !important;
    //     height: 40px !important;
    // }

    // .announcementsActions i.dx-icon.dx-icon-right.dx-icon-overflow {
    //     font-size: 36px;
    //     color: #787878 !important;
    // }
    

    .announcementsGrid {
        min-height: 693px !important;
        background-color: white;
        padding: 38px 38px 38px 38px;
        border-radius: 8px;
        

        .no-announcements-message{
            margin-top: 300px;
            color: #495057;
            text-align: center;
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: normal;
        }

        .announcementsCard{
            margin-bottom: 16px;
            padding: 24px 24px 24px 24px;
            width: 100%;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
            border-radius: 5px;
            background: #F6F6F6;
        }

        .announcement-title{
            color: #495057;
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: normal;
        }

        .d-flex.announcemet-disc{
            width: 100%;
            word-break: break-all;
        }
        .announcement-descriptionn{
            color: #495057;
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            margin-bottom:16px;
            line-height: 24px; /* 150% */
        }

        .active-announcements{
            color: var(--34-c-38-f, #34C38F);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: 24px; /* 150% */
            margin-bottom:0px;
        }

        .expire-announcements{
            color: var(--Error, #F46A6A);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            margin-bottom:0px;
            line-height: 24px; /* 150% */
        }

        .scheduled-announcements{
            color: var(--2680-eb, #2680EB);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            margin-bottom:0px;
            line-height: 24px; /* 150% */
        }

        .ml-29{
            margin-left: 29px;
        }

        .mt-60{
            margin-top: 37px;
        }

        .spinner-announcements{
            margin : 200px 600px 200px 700px !important;
        }


    }

    div#gridAnnouncementsData {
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

        .active-announcements{
            color: var(--34-c-38-f, #34C38F);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: 24px; /* 150% */
            margin-bottom:0px;
        }

        .expire-announcements{
            color: var(--Error, #F46A6A);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            margin-bottom:0px;
            line-height: 24px; /* 150% */
        }

        .scheduled-announcements{
            color: var(--2680-eb, #2680EB);
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            margin-bottom:0px;
            line-height: 24px; /* 150% */
        }

        .userTypesAnnouncementsColumn {
            white-space: break-spaces;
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

    .announcements-white-bg-sec {
        background-color: white;
        padding-left: 0px;
        padding-top: 25px;
        border-radius: 8px !important;
    }   

    .announcements-table {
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
