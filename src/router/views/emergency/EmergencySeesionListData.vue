<template>
  <Layout>

        <b-modal id="exportingProgress" hide-footer hide-header size="lg" :scrollable="false">
            <ExportProgress />
        </b-modal>

        <div :class="windowWidth > 600 ? 'd-flex' : 'headerInMobView' " class="align-items-center justify-content-start text-center">
           
            <Breadcrumb style="background-color: transparent" :items="items"/>
            <b-button :class="windowWidth <= 768 ? 'endSessionInMobView' : '' " v-if="!sessionEnded" @click="showEndSessionModal()" pill class="d-flex align-items-center justify-content-center text-center session-btn"  variant="primary" size="sm" >
                    End Session
            </b-button>
        </div>
        <!-- grid -->
        <section class="emergency-data-list-table emergency-session-data-white-bg-sec" style="background-color:white">

            <DxDataGrid id="gridEmergencySessionData" :data-source="windowWidth > 768 ? rowsData : []" :ref="dataGridRefName" :remote-operations="false"
                :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
                :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true" :repaint-changes-only="true"
                :two-way-binding-enabled="true" :no-data-text="'No records yet'" @editor-preparing="onEditorPreparing($event)"
                @content-ready="contentReady($event)"  :visible=" windowWidth > 768 ? true : false">
                <DxScrolling  mode="standard" :use-native="true"/>

                <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>

                <DxFilterRow :visible="true" />

                <DxHeaderFilter :visible="true" />

                <DxColumnChooser :enabled="true" mode="select" />

                <!-- <DxExport :enabled="true" :allow-export-selected-data="false" /> -->

                <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate" />
                    <DxItem location="before" template="exportButtonTemplate" />
                    <DxItem location="before" template="clearAllTemplate"/>

                </DxToolbar>

                <DxColumn data-field="image" caption="User Image" cell-template="image-cell" :allow-filtering="false" :allow-editing="false"
                :show-in-column-chooser="true" :visible="true" data-type="object" alignment="center" css-class="image-index" :allow-exporting="false"/>

                <DxColumn data-field="fullName" caption="Full Name" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true" :width="200" data-type="string"/>

                <DxColumn data-field="status" caption="Status" :allow-editing="false" :visible="true" :allow-filtering="false"
                :allow-header-filtering="true" data-type="object" cell-template="status-cell" :filter-type="this.sessionEnded ? '' : filterType"
                :filter-values=" this.sessionEnded ? [] : filterValues" />

                <DxColumn data-field="host" caption="Host" :allow-filtering="true" :allow-header-filtering="true" :allow-exporting="true"
                :allow-editing="false" data-type="string" :visible="isFlowHasHost || isUserHasHost" :width="200" :filter-operations="allowedOperations"/>
                
                <DxColumn data-field="phone" caption="Phone Number" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true" data-type="string"/>

                <DxColumn data-field="site" :allow-filtering="true" :allow-header-filtering="true"
                :allow-editing="false" :visible="true" :filter-operations="allowedOperations" data-type="string" />

                <DxColumn data-field="area" :allow-filtering="true" :allow-header-filtering="true"
                :allow-editing="false" :visible="true" :filter-operations="allowedOperations" data-type="string" />

                <DxColumn data-field="userType" :allow-editing="false" :visible="true" :filter-operations="allowedOperations"
                :allow-filtering="true" :allow-header-filtering="true" data-type="string"  />

                <DxColumn data-field="by" caption="By" :allow-filtering="false" :allow-exporting="true"
                :allow-editing="false" :visible="true" :width="200" data-type="string" />

                <DxColumn data-field="company" caption="Company" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :visible="true" data-type="string" />

                <DxColumn data-field="email" caption="Email Address" :allow-header-filtering="false" 
                :filter-operations="allowedOperations" :visible="true" :width="200" data-type="string"/>

                <DxColumn data-field="vehicleRegistration" caption="Vehicle Registration" :allow-header-filtering="false" 
                :filter-operations="allowedOperations" :visible="true" data-type="string"/>

                <DxColumn data-field="rfid" caption="RFID" :allow-header-filtering="false" 
                :filter-operations="allowedOperations" :visible="true" data-type="string"  cell-template="rfid-template" />

                <template #rfid-template="{data}">
                    {{ data.data.rfid ? data.data.rfid: '-'}}
                </template>

                <DxColumn data-field="user_id" caption="ID" :allow-header-filtering="false"
                :filter-operations="allowedOperations" :allow-editing="false"  :visible="false" data-type="string"/>

                <template #image-cell="{ data }">
                    <div v-viewer class="images dash-img clearfix">
                        <ImageCell v-if="!data.data.image" :image="data.data.image"
                        :name="data.data.fullName ? data.data.fullName.charAt(0) : '' "/>

                        <img class="img-fluid rounded-circle" v-if="data.data.image"
                        style="cursor: pointer" :src="data.data.image"/>
                    </div>
                </template>

                <template #status-cell="{ data }">
                    <div class="my-2 d-flex align-items-center p-1">
                        <div  class="d-flex" v-if="data.data.sessionStatus == 'Stared'" >
                             <b-form-radio-group class="first-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">   
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Present' ? 'text-success' :''" 
                                value="Present">Present</b-form-radio>
                            </b-form-radio-group> 

                            <b-form-radio-group class="second-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">   
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Not Present'?'text-danger' :''" 
                                value="Not Present">Not Present</b-form-radio>
                            </b-form-radio-group>

                            <b-form-radio-group class="third-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">   
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Out'? 'text-blue' :''" 
                                value="Out">Out</b-form-radio> 
                            </b-form-radio-group> 

                        </div>

                        <div v-if="data.data.sessionStatus == 'Ended'" :class="data.data.status == 'Present' ? 'text-success' : data.data.status == 'Not Present' ? 
                        'text-danger' : data.data.status == 'Out' ? 'text-blue':''" >
                            <span>{{ data.data.status }}</span>
                        </div>
                    </div>
                </template>

                <template #exportButtonTemplate>
                    <DxDropDownButton :items="buttonData" text="Export" @item-click="onItemClick"/>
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


            <DxDataGrid id="gridEmergencySessionDataMobView" :data-source="windowWidth <= 768 ? rowsData : []" :ref="dataGridRefNameMob" :remote-operations="false"
                :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
                :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true" :repaint-changes-only="true"
                :two-way-binding-enabled="true" :no-data-text="'No records yet'" @editor-preparing="onEditorPreparing($event)"
                :visible=" windowWidth <= 768 ? true : false" @content-ready="contentReadyMobView($event)">

                <DxStateStoring :enabled="true" type="custom"/>
                
                <DxHeaderFilter :visible="true" />

                <DxFilterRow :visible="true" />

                <DxToolbar>
                    <DxItem location="before" template="siteTemplate" />
                    <DxItem location="before" template="areaTemplate" />
                    <DxItem location="before" template="clearAllTemplateMobView"/>

                </DxToolbar>

                <DxColumn data-field="fullName" caption="User" cell-template="user-cell" :allow-filtering="true" :allow-editing="false"
                :visible="true" :allow-header-filtering="false" width="65%" data-type="object"/>

                <DxColumn data-field="status" caption="Status" :allow-editing="false" :visible="true" :allow-filtering="false"
                    :allow-header-filtering="true"  cell-template="status-cell" :filter-type="this.sessionEnded ? '' :filterType"
                    :filter-values=" this.sessionEnded ? [] : filterValues" width="35%" data-type="object" />

                <template #user-cell="{ data }">
                    <div class="my-2 d-flex align-items-center p-1">

                        <div v-viewer class="imageMobView" :class="data.data.image ? 'userImageInMobView' : ''" >
                            <ImageCell v-if="!data.data.image" :image="data.data.image"
                                :name="data.data.fullName ? data.data.fullName.charAt(0) : '' "/>

                            <img class="img-fluid rounded-circle" v-if="data.data.image"
                            style="cursor: pointer" :src="data.data.image"/>
                        </div>

                        <div class="userInformationInMobView">
                            <div>
                                <span>{{ data.data.fullName }}</span>
                            </div>
                            <br/>
                            <div>
                                <span>{{ data.data.userType }}</span>
                            </div>
                            <br/>
                            <div v-if="(isFlowHasHost || isUserHasHost) && data.data.hostMobView">
                                <span> {{ data.data.hostMobView }} </span>
                            </div>
                            <br v-if="(isFlowHasHost || isUserHasHost) && data.data.hostMobView"/>
                            <div>
                                <span>{{ data.data.site }}</span>
                            </div>
                            <br/>
                            <div>
                                <span>{{ data.data.area }}</span>
                            </div>
                            <br/>
                            <div>
                                <span>{{ data.data.phone }}</span>
                            </div>
                        </div>

                    </div>
                    
                </template>

                <template #status-cell="{ data }">
                    <div class="my-2 d-flex align-items-center p-1">
                        <div  v-if="data.data.sessionStatus == 'Stared'" >
                            <b-form-radio-group class="second-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">                                    
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Not Present'?'text-danger' :''" 
                                value="Not Present">Not Present</b-form-radio>
                            </b-form-radio-group> 
                            <br/>
                            <b-form-radio-group class="first-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">   
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Present' ? 'text-success' :''" 
                                value="Present">Present</b-form-radio>
                            </b-form-radio-group> 
                            <br/>
                            <b-form-radio-group class="third-radio" @change="changeStatus( $event,data.data.id )" v-model="data.data.status">   
                                <b-form-radio :name="'present'+data.data.user_id" :class="data.data.status == 'Out'? 'text-blue' :''" 
                                value="Out">Out</b-form-radio> 
                            </b-form-radio-group> 

                        </div>

                        <div v-if="data.data.sessionStatus == 'Ended'" :class="data.data.status == 'Present' ? 'text-success' : data.data.status == 'Not Present' ? 
                        'text-danger' : data.data.status == 'Out' ? 'text-blue':''" >
                            <span>{{ data.data.status }}</span>
                        </div>
                    </div>
                </template>

                <template #siteTemplate>
                    <DxDropDownButton @item-click="filterBySite" :items="sitesMobViewData" class="mobile-view-container-site" display-expr="name" key-expr="id" text="Site"/>
                </template>

                <template #areaTemplate>
                    <DxDropDownButton @item-click="filterByArea" :items="areasMobViewData" display-expr="name" key-expr="id" text="Area" />
                </template>

                <template #clearAllTemplateMobView>
                    <div v-if="showClearAllMobView" class="clear-cols">
                        <Button text="Clear All " @click="resetMobView()" styling-mode="outlined"
                        type="danger" class="clear-CustomColums filter-mobile-view"/>
                    </div>
                </template>

            </DxDataGrid>

        </section>

        <!-- End Sessin Modal  -->
        <b-modal id="endSessionModal" class="popover-modal" hide-header hide-footer no-close-on-esc ref="endSessionModal">
            <div class="content-cont">
                <p   class="header-title">End Session</p>
                <div class="hint-modal">Are you sure you want to <b>End</b> this session?</div>
                <!-- action btns  -->
                <hr class="h-line" />
                <div class="action-btns">
                    <button class="start-btn btn btn-primary" @click="endSessionSubmission(id)" size="md">End</button>
                    <button class="btn cancel-btn" type="button" @click="$bvModal.hide('endSessionModal')">Cancel</button>
                </div>
            </div>
        </b-modal>

    </Layout>
</template>

<script>
    const dataGridRefName = "dataGridEmergencySessionListData";
    const dataGridRefNameMob = "dataGridEmergencySessionListDataMobView";
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main.vue";
    import DxDropDownButton from "devextreme-vue/drop-down-button";
    import { emergencySessionListDataColumns } from "@/utils/dataSource";
    import ImageCell from "@/components/sharedCells/ImageCell";
    import "jspdf-autotable";
    import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
    import ExportProgress from "@/components/grid/ExportProgress";
    import { default as Button } from "devextreme-vue/button";
    import { exportDataGrid } from "devextreme/excel_exporter";
    import { exportDataGrid as exportDataGridToPdf } from "devextreme/pdf_exporter";
    import { Workbook } from "exceljs";
    import saveAs from "file-saver";
    import { jsPDF } from "jspdf";

    import DxDataGrid , {
        DxColumn,
        DxFilterRow,
        DxHeaderFilter,
        DxColumnChooser,
        DxToolbar,
        DxItem,
        DxStateStoring,
        DxScrolling,
    } from "devextreme-vue/data-grid";
    import { rfidFormatterMixin } from '@/utils/mixins/rfidFormatterMixin';

    export default {
        name: "EmergencyList",
        title:"Emergency List",
        mixins:[rfidFormatterMixin],
        components: {
            Layout,
            DxDataGrid,
            DxColumn,
            DxFilterRow,
            DxHeaderFilter,
            DxColumnChooser,
            DxToolbar,
            DxItem,
            DxDropDownButton,
            ImageCell,
            Breadcrumb,
            DxStateStoring,
            ExportProgress,
            Button,
            DxScrolling,
        },
        data() {
            return {
                sessionId :'',
                id : this.$route.params.sessionId,
                name : this.$route.params.sessionName,
                dataGridRefName,
                dataGridRefNameMob,
                allowedOperations: ["contains"],
                selectedOperation: "contains", // default icon
                buttonData: ["Excel", "CSV", "PDF"],
                emergencySessionListDataColumns: emergencySessionListDataColumns,
                statusHeaderFilter: [],
                areaHeaderFilter: [],
                userTypeHeaderFilter: [],
                selectedStatus :'',
                sessionEnded :false,
                diffAdminEndSession :'',
                userStartedSessionEmail :'',
                isEdit: false,
                filterType: "include", // or "exclude" 
                filterValuesWithSessionEnded: ['Not Present' , 'Present', 'Out'],
                filterValues: ['Not Present'],
                windowWidth: window.innerHeight,
                sitesMobViewData : [],
                areasMobViewData : [],
                filterBy: {
                    sites : [],
                    areas : [],
                },
                items: [
                    {
                        text: "Emergency Sessions",
                        to: { name: "EmergencySessionsList" },
                    },
                    {
                        text: this.$route.params.sessionName,
                        active: true,
                        to: {
                            name: "EmergencySeesionListData",
                            params: {
                                sessionName: this.$route.params.sessionName,
                                sessionId: this.$route.params.sessionId,
                            },
                        },
                    },
                ],
                isFlowHasHost : false,
                isUserHasHost : false,
                fileName : 'Active Session List',
                showClearAll  : false,
                showClearAllMobView : false,
            }
        },
        methods: {
            ...mapActions("grid", [
                "onTableHeader",
                "updateTableHeaders",
                "createTableHeaders",
                "exportJobBE",
                "onSetLoading",
                "checkVaccinePCRColumnAppearance"
            ]),
            ...mapActions("emergency", [
                "fetchSessionData",
                "getAllSession",
                "changeUserStatusSession",
                "endSession",
            ]),
            async customLoad() {
                if (this.userEmail != "lt_techteam@visipoint.com") {
                    await this.onTableHeader({
                        url: "/emergency_session_all_data",
                    });
                    let value = this.getTableHeaders;
                    console.log("customLoad");
                    return value;
                }
            },
            customSave(gridState) {
                if (this.userEmail != "lt_techteam@visipoint.com") {
                    gridState.pageIndex = 0;
                    gridState.pageSize = 1000000;
                    let value = JSON.stringify(gridState);
                    value = value.replace(',"selectedRowKeys":[]', "");

                    if (!this.getTableHeaders) {
                    this.createTableHeaders({
                        url: "/emergency_session_all_data",
                        headers: value,
                        filters: "[]",
                    });
                    } else if (value != JSON.stringify(this.getTableHeaders)) {
                    this.updateTableHeaders({
                        url: "/emergency_session_all_data",
                        headers: value,
                        filters: "[]",
                    });
                    }
                    console.log("customSave value", value != JSON.stringify(this.getTableHeaders));
                }
            },
            fetchTableHeaders() {
                this.onTableHeader({
                url: "/emergency_session_all_data",
                headers: emergencySessionListDataColumns,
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
            contentReadyMobView(e){
                let sortedExp = this.getSortedColumnsMobView();
                let filterExp = e.component.getCombinedFilter();
                if(filterExp || sortedExp) {
                    this.showClearAllMobView = true;
                }else{
                    this.showClearAllMobView = false;
                }
            },
            getSortedColumns() {
                let allColumns = Array.from(Array(this.dataGrid.columnCount()).keys()).map(index => this.dataGrid.columnOption(index));
                allColumns = allColumns.find(col => col.sortIndex != null);
                return allColumns;
            },
            getSortedColumnsMobView() {
                let allColumns = Array.from(Array(this.dataGridMobView.columnCount()).keys()).map(index => this.dataGridMobView.columnOption(index));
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
            onEditorPreparing(e) {
                if (e.parentType == "filterRow") {
                    e.editorOptions.placeholder = "Search";
                }
            },
            showEndSessionModal(){
                this.$bvModal.show("endSessionModal");
            },
            endSessionSubmission(id) {
                const { endSession } = this;
                endSession({
                    id: id,
                    sessionId : this.id
                });
                this.sessionEnded = true;
                this.$bvModal.hide("endSessionModal");

                this.fetchSessionData({
                    id: this.id,
                    params : {
                        sites : [],
                        areas : [],
                    }
                }).then(() => {
                    this.sessionStatus();
                });
                this.$socket.emit("pingEndSessionDiffAdmin", {
                    sessionId : this.id,
                    sessionName : this.name,
                    entity : this.currentEntity.id,
                    user : this.userDetails,
                });
                this.dataGrid.refresh().then(function () {
                    console.log("refreshed");
                });
            },
            sessionStatus(){
                if(this.getSessionData.data && this.getSessionData.data.session ) {
                    (this.getSessionData.data.session.status == "Ended") ? this.sessionEnded = true : false
                }
            },
            changeStatus(value,id) {
                let newValue = '';
                const { changeUserStatusSession } = this;
                if(value == "Present"){
                    newValue = "PRESENT"
                }else if(value == "Not Present"){
                    newValue = "NOT_PRESENT"
                }else if(value == "Out"){
                    newValue = "OUT"
                }
                changeUserStatusSession({
                    id : id,
                    found : newValue,
                    sessionId : this.id
                }).then(()=>{
                    this.fetchSessionData({
                        id: this.id,
                        params : this.filterBy
                    })
                });
            },
            serverSideExport(e) {
                // console.log(e);
                const columnNames = this.dataGrid.getVisibleColumns();
                const columns = [];
                for (let i = 0; i < columnNames.length; i++) {
                    if (columnNames[i].allowExporting){
                        if(columnNames[i].caption == "User Image"){
                            columnNames[i].caption = 'Image'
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
                    emergency_session_id : this.id,
                    entity_id: this.currentEntity.id,
                    filterBy: {},
                    orderBy: {
                        "sortField": null,
                        "sortOrder": null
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
                        `${this.fileName}.xlsx`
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
                        `${this.fileName}.csv`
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
                            const header = this.fileName;
                            const headerWidth = doc.getTextDimensions(header).w;
                            const footer = `Page ${i} of ${pageCount}`;

                            // Header
                            doc.text(header, (pageWidth - headerWidth) / 2, 10);

                            // Footer
                            doc.text(footer, pageWidth / 2 - (doc.getTextWidth(footer) / 2), pageHeight - 5, { baseline: 'bottom' });
                        }

                        doc.save(`${this.fileName}.pdf`);
                    });
                }
            },
            // onItemClick(e) {
            //     if (e.itemData == "Excel") this.exportXLSX();
            //     else if (e.itemData == "CSV") this.exportCSV();
            //     else if (e.itemData == "PDF") this.exportPDF();
            // },
            // async exportPDF() {
            //     await this.getAllSession({
            //         sortObject: this.sortObject,
            //         finalFilterObject: this.finalFilterObject,
            //         limit: this.totalCount,
            //         isExporting: true,
            //         params : {
            //             sites : [],
            //             areas : [],
            //         }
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
            //         doc.text(this.fileName, 10, 10);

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
            //     doc.save(`${this.fileName}.pdf`);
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
            //     // console.log("columnsObject", columnsObject);
            //     const data = rowsData;
            //     // console.log("extracteddata", rowsData);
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
            //             `${this.fileName}.xlsx`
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
            //             `${this.fileName}.csv`
            //         );
            //         this.dataGrid.endUpdate();
            //         });
            //     });
            // // e.cancel = true;
            // },
            filterBySite(e){
                let sitesFiltered = [];
                sitesFiltered.push(e.itemData.id);
                this.filterBy.sites = sitesFiltered;                
                this.fetchSessionData({
                    id: this.id,
                    params : this.filterBy
                }).then(() => {
                    this.sessionStatus();
                });
                
                this.dataGridMobView.refresh().then(function () {
                    console.log("refreshed");
                });   
            },
            filterByArea(e){
                let areasFiltered = [];
                areasFiltered.push(e.itemData.id);
                this.filterBy.areas = areasFiltered;
                this.fetchSessionData({
                    id: this.id,
                    params : this.filterBy
                }).then(() => {
                    this.sessionStatus();
                });

                this.dataGridMobView.refresh().then(function () {
                    console.log("refreshed");
                });
            },
            reset() {
                this.dataGrid.clearFilter("row");
                this.dataGrid.clearFilter("header");
                this.dataGrid.clearSorting();
            },
            resetMobView() {
                this.filterBy = {
                    sites : [],
                    areas : [],
                };
                this.fetchSessionData({
                    id: this.id,
                    params : this.filterBy
                }).then(() => {
                    this.sessionStatus();
                });
                this.dataGridMobView.clearFilter("row");
                this.dataGridMobView.clearFilter("header");
                this.dataGridMobView.clearSorting();
            },
        },
        watch: {
            getTableHeaders(value) {
                console.log("watch", value);
            },
            sessionEnded(value){
                console.log(value);
            },
            getExportProgessAppearance(value) {
                value && this.$bvModal.show("exportingProgress");
            },
        },
        computed: {
            ...mapGetters("emergency", [
                "getSessionData",
            ]),            
            ...mapGetters("dailyLogbook", [
                "getAreas",
            ]),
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
                // console.log("sessionData", this.getSessionData);
                let sessionStatus = 'Stared';
                if(this.getSessionData.data && this.getSessionData.data.session){
                    if(this.getSessionData.data.session.status == "Ended") sessionStatus = 'Ended';   
                }
                return this.getSessionData.data && this.getSessionData.data.data &&
                    this.getSessionData.data.data.length > 0
                    ? this.getSessionData.data.data.map((row) => {
                        let foundBy = '-';
                        
                        if(row.by && row.by != null && row.by != '-'){
                            if(row.by !== 'Admin - default user'){
                                foundBy = row.by;
                            }else{
                                foundBy = 'Admin - CS';
                            }
                        }
                        
                        return {
                            id: row.id,
                            user_id: row.user_user_id,
                            image: (row.image && row.image != null) ? row.image : "",
                            fullName: (row.fullName && row.fullName != null) ? row.fullName : "",
                            phone: (row.phone && row.phone != null) ? row.phone : "",
                            userType: (row.userType && row.userType != null) ? row.userType : "",
                            site: (row.site && row.site != null) ? row.site : "",
                            area: (row.area && row.area != null) ? row.area : "",
                            host:  (row.host && row.host != null) ? row.host + ' ('+row.userTypeHost+')' : '-',
                            hostMobView : (row.host && row.host != null) ? 'Host ('+row.host+')' : '',
                            company: (row.company && row.company != null) ? row.company : "",
                            email: (row.email && row.email != null) ? row.email : "",
                            rfid: row?.rf_ids?.length ? this.rfidFormatter(row.rf_ids) : null ,                            
                            status: (row.status && row.status != null) ? row.status : "",                            
                            by: foundBy,
                            vehicleRegistration: (row.vehicleRegistration && row.vehicleRegistration != null) ? row.vehicleRegistration : "-",
                            sessionStatus : sessionStatus,
                        };
                }): [];
            },
            dataGrid() {
                return this.$refs[this.dataGridRefName].instance;
            },
            dataGridMobView() {
                return this.$refs[this.dataGridRefNameMob].instance;
            },
            userEmail() {
                return this.userDetails && this.userDetails.email;
            },
            checkUserStartedSession() {
                let sameUserStartedAndEnded = false;
                if(this.getSessionData.data.session){
                    if(this.getSessionData.data.session.user_id_started != this.userDetails.user_id){
                        sameUserStartedAndEnded = true
                    }
                }
                return sameUserStartedAndEnded;
            },
        },
        beforeMount() {
            this.checkVaccinePCRColumnAppearance();
            this.fetchSessionData({
                id: this.id,
                params : this.filterBy,
            }).then(() => {
                this.sessionStatus();
            });
        },
        created() {
            this.windowWidth = window.innerWidth;
            
            if(this.getVaccinePCRColumnAppearance && this.getVaccinePCRColumnAppearance.scanHost){
               this.isFlowHasHost = true;
            }

            if(this.getSessionData.data && this.getSessionData.data.data){
                this.getSessionData.data.data.map((row) => {
                    if(row.host && row.host != null){
                        this.isUserHasHost = true;
                    }
                });
            }

            if(this.getSessionData.data && this.getSessionData.data.session){
                if(this.getSessionData.data.session.type){
                    this.fileName = this.getSessionData.data.session.type;
                }
                this.areasMobViewData = this.getSessionData.data.session.areas; 
                this.getSessionData.data.session.areas.map((row) => {
                    if(!this.sitesMobViewData.some(siteSelected => siteSelected.id == row.site.id)){
                        this.sitesMobViewData.push(row.site);
                    }
                    
                });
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

            // let entityId = this.currentEntity.id;
            console.log("socket connected: ", this.$socket.connected);
            this.$socket.emit("message", "Socket Works From EmergencySessionListData!!!");
            this.$socket.emit("join", { session: this.id });

        },
        mounted() {
            window.onresize = () => {
                this.windowWidth = window.innerWidth
            }
        },
        // sockets: {
        //     connect() {
        //         // Fired when the socket connects.
        //         console.log("server connected");
        //     },
        //     disconnect() {
        //         console.log("server disconnected");
        //     },
        //     update(data) {
        //         console.log("update row", data);

        //         this.fetchSessionData({ id: this.id , params : this.filterBy })
        //         this.dataGrid.refresh().then(function () {
        //             console.log("refreshed");
        //         });

        //     },
        //     welcome(data) {
        //         console.log("welcome", data);
        //     },
        //     pongEndSessionDiffAdmin(data) {
        //         if(data.data.user.email != this.userEmail){
        //             this.sessionEnded = true;
        //             this.fetchSessionData({
        //                 id: this.id,
        //                 params : this.filterBy
        //             }).then(() => {
        //                 this.sessionStatus();
        //             });
        //             this.dataGrid.refresh().then(function () {
        //                 console.log("refreshed");
        //             });
        //             // console.log("pongEndSessionDiffAdmin", data.data);
        //             this.diffAdminEndSession = data.data.user.fullName;
        //             this.$bvModal.show("endSessionWithDiffAdminModal");   
        //         }
        //     },
        // },
    }
</script>

<style lang="scss" scoped>

.custom-control-input:checked .custom-control-label::before {
    color: #fff;
    width: 20px;
height: 20px;
    border-color: #C7C7C7!important;
    background: #C7C7C7!important;
    opacity: 0.3;
}
.custom-control-input:checked .custom-control-label::before {
    color: #fff;
    width: 20px;
height: 20px;
    border-color: #C7C7C7!important;
    background: #C7C7C7!important;
    opacity: 0.3;
}
  .text-danger {
    font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 19px;

color: #F46A6A!important;
  }
  .text-success {
    font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 19px;


color: #34C38F!important;
  }
  .text-blue {
    font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 19px;

color: #103F5E!important;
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

img {
  height: 41px;
  width: 41px;
}

.emergency-data-list-table {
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

.imageMobView{
    margin-bottom: 92px;
}

.headerInMobView{
    margin-bottom: 10px;
}

.endSessionInMobView{
    margin-left: 11px !important; 
}

.userImageInMobView{
    display: contents;
}

.userInformationInMobView{
    margin-left: 15px;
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


    div#gridEmergencySessionData {
        label.custom-control-label {
            position: relative;
            padding-left:9px;
        }
        .custom-radio .custom-control-label::before  {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
        .first-radio{
            .custom-control-input:checked ~ .custom-control-label::before {
                color: #fff;
                width: 20px;
                height: 20px;
                border-color: #C7C7C7!important;
                background: #C7C7C7!important;
                opacity: 0.3;
            }
            .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                background-image: none;
                background: #34C38F!important;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                position: absolute;
                top: 5.5px;
                left: -20px;
            }
        }
        .second-radio{
            .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                background-image: none;
                background: #F46A6A!important;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                position: absolute;
                top: 5.5px;
                left: -20px;
            }
        }
        .third-radio{
            .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                background-image: none;
                background: #103F5E!important;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                position: absolute;
                top: 5.5px;
                left: -20px;
            }
        }

        label.custom-control-label {
            position: relative;
            padding-left:9px;
        }
        .custom-radio .custom-control-label::before  {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
        .custom-control-input:checked ~ .custom-control-label::before {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
        .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
            background-image: none;
            background: #34C38F;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            position: absolute;
            top: 5.5px;
            left: -20px;
        }
        .dx-widget.dx-dropdownbutton.dx-dropdownbutton-has-arrow {
            margin-right:20px;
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
            height: 56px;
            overflow: visible;
            margin-bottom: 10px;
        }
        .dx-datagrid .dx-row > td {
            // padding: 14px 16px;
            font-size: 16px!important;
            font-weight: 400!important;
            line-height: 19px!important;
        }
        // .dx-datagrid .dx-row > td {
        //     padding: 14px 16px;
        //     font-size: 14px!important;
        //     font-weight: 400!important;
        //     line-height: 17px!important;
        // }
    }

    div#gridEmergencySessionDataMobView {
        label.custom-control-label {
            position: relative;
            padding-left:9px;
        }
        .custom-radio .custom-control-label::before  {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
            .first-radio{
                .custom-control-input:checked ~ .custom-control-label::before {
                    color: #fff;
                    width: 20px;
                    height: 20px;
                    border-color: #C7C7C7!important;
                    background: #C7C7C7!important;
                    opacity: 0.3;
                }
                .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                    background-image: none;
                    background: #34C38F!important;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    position: absolute;
                    top: 5.5px;
                    left: -20px;
                }
            }
            .second-radio{
                .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                    background-image: none;
                    background: #F46A6A!important;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    position: absolute;
                    top: 5.5px;
                    left: -20px;
                }
            }
            .third-radio{
                .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
                background-image: none;
                background: #103F5E!important;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                position: absolute;
                top: 5.5px;
                left: -20px;
            } 
        }

        label.custom-control-label {
            position: relative;
            padding-left:9px;
        }
        .custom-radio .custom-control-label::before  {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
        .custom-control-input:checked ~ .custom-control-label::before {
            color: #fff;
            width: 20px;
            height: 20px;
            border-color: #C7C7C7!important;
            background: #C7C7C7!important;
            opacity: 0.3;
        }
        .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
            background-image: none;
            background: #34C38F;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            position: absolute;
            top: 5.5px;
            left: -20px;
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
        // .dx-datagrid {
        //     margin-bottom: 109px!important;
        // }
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
        .dx-datagrid .dx-row > td {
            // padding: 14px 16px;
            font-size: 16px!important;
            font-weight: 400!important;
            line-height: 19px!important;
        }
        // .dx-datagrid .dx-row > td {
        //     padding: 14px 16px;
        //     font-size: 14px!important;
        //     font-weight: 400!important;
        //     line-height: 17px!important;
        // }

        .dx-item.dx-toolbar-item.dx-toolbar-button {
            padding-left: 4px !important;
        }

        .dx-widget.dx-button.dx-button-mode-outlined.dx-button-danger.dx-button-has-text.clear-CustomColums.filter-mobile-view{
                margin-left: 0px!important;
        }
        tr.dx-row.dx-data-row.dx-row-lines.dx-column-lines {
            white-space: pre-wrap;
        }
    }   

    div#endSessionModal {
        // background: #F3F3F3;
        padding-right:0px!important;
        div#endSessionModal___BV_modal_content_ {
            width:580px;
            width:580px;
            position: absolute;
            top: 200px;
            left: 30px;
        }
        .modal-content .modal-body {
            padding: 0px !important; 
            border-radius: 26px;
            p.header-title {
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
                margin:41px auto 36px 46px;
                color: #000000;
            }
        .hint-modal{
            font-family: 'Lato';
            font-style: normal;
            font-weight: 400;
            font-size: 20px;
            line-height: 24px;
            margin:0 105px 43px 105px;
            text-align: center;
            color: #787878;
        }
        .h-line{
            opacity: 0.15;
            background: #707070;
            width:488px;
            margin:0px auto 20px auto
        }
        .action-btns{
            margin-bottom:20px;
                .start-btn{
                background:  #103F5E;;
                border-radius: 16.6275px;
                width:111px;
                height:33px;
                color:#FFFFFF;
                font-family: 'Lato';
                font-style: normal;
                font-weight: 400;
                font-size: 16px;
                line-height: 19px;
                text-align: center;
                margin-right: 31px;
            }
            .cancel-btn{
                border: 1.5px solid #F46A6A;
                border-radius: 16.6275px;
                color:#F46A6A;
                font-family: 'Lato';
                font-style: normal;
                font-weight: 400;
                font-size: 16px;
                line-height: 19px;
                text-align: center;
            }
        }

        }
        .modal-content .modal-body {
            padding: 0px !important; 
            border-radius: 26px;
            p.header-title {
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
                margin:41px auto 36px 46px;
                color: #000000;
            }
            .hint-modal{
                font-family: 'Lato';
                font-style: normal;
                font-weight: 400;
                font-size: 20px;
                line-height: 24px;
                margin:0 105px 43px 105px;
                text-align: center;
                color: #787878;
            }
            .h-line{
                opacity: 0.15;
                background: #707070;
                width:488px;
                margin:0px auto 20px auto
            }
            .action-btns{
                margin-bottom:20px;
                .start-btn{
                    background:  #103F5E;;
                    border-radius: 16.6275px;
                    width:111px;
                    height:33px;
                    color:#FFFFFF;
                    font-family: 'Lato';
                    font-style: normal;
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 19px;
                    text-align: center;
                    margin-right: 31px;
                }
                .cancel-btn{
                    border: 1.5px solid #F46A6A;
                    border-radius: 16.6275px;
                    color:#F46A6A;
                    font-family: 'Lato';
                    font-style: normal;
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 19px;
                    text-align: center;
                }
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
    .emergency-session-data-white-bg-sec {
        background-color: white;
        padding-left: 0px;
        padding-top: 25px;
        border-radius: 8px!important;
    }
    .closeEndSessionButton{
        cursor: pointer;
    }
</style>