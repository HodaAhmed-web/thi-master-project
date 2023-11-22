<template>
    <Layout>

        <b-modal id="exportingProgress" hide-footer hide-header size="lg" :scrollable="false">
            <ExportProgress />
        </b-modal>

        <!-- update user types  -->
        <b-modal id="updateUserTypes" hide-footer hide-header scrollable>
          <UpdateActionForm @updateUserTypeOrDeleted="refreshUserTypesGrid" />
        </b-modal>

        <!-- move user types  -->
        <b-modal id="moveUserTypes" hide-footer hide-header scrollable>
          <MoveActionForm @updateUserTypeOrDeleted="refreshUserTypesGrid" />
        </b-modal>

        <AlertFoundActiveSession/>
        <PageHeader className="d-flex align-items-center " :title="title">
            <router-link to="/add-user-type">
                <b-button pill class="d-flex align-items-center justify-content-center text-center addNewUserType-btn " 
                 variant="primary" size="sm"> Add </b-button>
            </router-link>
        </PageHeader>

        <section class="user-types-table user-types-white-bg-sec" style="background-color:white">            
            <DxTreeList id="userTypesListData" :ref="dataGridTreeRefName" :data-source="rowsData" :show-borders="false"
                :show-column-lines="true" :show-row-lines="true" :column-auto-width="true" :word-wrap-enabled="true"
                :allowColumnResizing="true" :row-alternation-enabled="false" :two-way-binding-enabled="true" :allow-column-reordering="true"
                :expanded-row-keys="expandedRowKeys" :selected-row-keys="selectedRowKeys" key-expr="id" parent-id-expr="parent_id"
                @content-ready="contentReady($event)" @editor-preparing="onEditorPreparing($event)">

                <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>

                <DxHeaderFilter :visible="true" />

                <!-- <DxSelection mode="multiple" /> -->
                <DxColumnChooser :enabled="true" mode="select" />
                <DxFilterRow :visible="true" />
                <DxLoadPanel :enabled="true"/>

                <!-- start::Toolbar -->
                <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate"/>
                    <DxItem location="before" template="exportButtonTemplate"/>
                    <DxItem location="before" template="clearAllTemplate"/>
                </DxToolbar>
                <!-- end::Toolbar -->

                <!-- start::scrolling -->
                <DxScrolling  mode="standard" :use-native="true"/>
                <!-- end::scrolling -->

                <DxColumn data-field="name" caption="Name" :allow-filtering="true" :allow-reordering="false"
                :allow-exporting="true" :allow-header-filtering="false" :filter-operations="allowedOperations"/>

                <DxColumn  data-field="registrationMethod" caption="Registration Method"
                :allow-filtering="false" :allow-header-filtering="true" :filter-operations="allowedOperations"/>

                <DxColumn data-field="gracePeriod" caption="Grace Period" :allow-filtering="true" 
                :allow-header-filtering="false" :filter-operations="allowedOperations"/>

                <DxColumn caption="Actions" :allow-filtering="false" :allow-editing="false" :allow-reordering="false"
                :visible="true" cell-template="action-cell" css-class="select-actions select-actionsDAsh"/>
                
                <template #action-cell="{ data }">
                    <ActionCell @updateUserTypeOrDeleted="refreshUserTypesGrid" :hasAtLeastOneParent="hasAtLeastOneParent" :parentIds="parentIds" :UserTypeData="data.data.data"/>
                </template>

                <template #exportButtonTemplate>
                    <DxDropDownButton :items="buttonData" text="Export" @item-click="serverSideExport"/>
                </template>

                <template #columnButtonTemplate>
                    <button class="custom-columns mx-1" @click="dataGridTree.showColumnChooser()">
                        <span class="custom-text">Columns </span>
                        <span class="custom-icon">
                        <b-icon icon="caret-down-fill"></b-icon>
                        </span>
                    </button>
                </template>

                <template #clearAllTemplate>
                    <div v-if="showClearAll" class="clear-cols">
                        <div class="custom-line"></div>
                        <Button text="Clear All" @click="clearFilter" styling-mode="outlined" type="danger" class="clear-CustomColums"/>
                    </div>
                </template>

            </DxTreeList>
        </section>
    </Layout>
  </template>
  
  <script>
    const dataGridTreeRefName = "dataGrid";
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main";
    import PageHeader from "@/components/page-header";
    import { userTypesColumns } from "@/utils/dataSource";
    import ActionCell from "@/components/userTypes/ActionCell";
    import UpdateActionForm from "@/components/userTypes/UpdateActionForm";
    import MoveActionForm from "@/components/userTypes/MoveActionForm";
    import { default as Button } from "devextreme-vue/button";
    import DxDropDownButton from "devextreme-vue/drop-down-button";
    import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
    import ExportProgress from "@/components/grid/ExportProgress";

    import {
        DxTreeList,
        DxColumn,
        DxColumnChooser,
        DxHeaderFilter,
        DxToolbar,
        DxItem,
        DxFilterRow,
        DxScrolling,
        DxLoadPanel,
        DxStateStoring,
    } from "devextreme-vue/tree-list";

    export default {
        title:"User Types",
        components: {
            Layout,
            DxTreeList,
            DxColumn,
            DxColumnChooser,
            DxHeaderFilter,
            DxToolbar,
            DxItem,
            Button,
            DxLoadPanel,
            DxFilterRow,
            DxScrolling,
            DxDropDownButton,
            DxStateStoring,
            PageHeader,
            ActionCell,
            UpdateActionForm,
            MoveActionForm,
            AlertFoundActiveSession,
            ExportProgress,
        },
        name: "UserType",
        data() {
            return {
                title: "User Types",
                dataGridTreeRefName,
                buttonData: ["Excel", "CSV", "PDF"],
                expandedRowKeys: [1, 2],
                selectedRowKeys: [1, 29, 42],
                allowedOperations: ["contains"],
                showClearAll : false,
                hasAtLeastOneParent : false,
                allUserTypes : [],
                parentIds : [],
            };
        },
        watch:{
            getExportProgessAppearance(value) {
                value && this.$bvModal.show("exportingProgress");
            },
        },
        computed: {
            ...mapGetters("userType", [ "getUserTypeList", "getAllUsersTypes" ]),
            ...mapGetters("grid", [
                "getTableHeaders",
                "getSelectedRows", 
                "getLoading",
                "getExportProgessAppearance",
            ]),
            ...mapGetters("authfack", [ 
                "userDetails",
                "currentEntity",  
            ]),
            rowsData() {
                return this.allUserTypes && this.allUserTypes.length > 0
                ? this.allUserTypes.map((type) => {
                    return {
                        id: type.id,
                        parent_id : type.parent_id,
                        name: type.name,
                        registrationMethod: type.pre_registration_method_view ? type.pre_registration_method_view : '-',
                        gracePeriod: type.visit_grace_period ? `${type.visit_grace_period} min` : '-',
                        data: type,
                    };
                }) : [];
            },
            userEmail() {
                return this.userDetails && this.userDetails.email;
            }, 
            dataGridTree() {
                return this.$refs[this.dataGridTreeRefName].instance;
            },
        },
        methods: {
            ...mapActions("userType", [ "fetchUserTypeList", "fetchAllUserType" ]),
            ...mapActions("grid", [
                "createTableHeaders", 
                "onTableHeader", 
                "updateTableHeaders",
                "exportJobBE",
            ]),
            onEditorPreparing(e) {
                if (e.parentType == "filterRow") {
                    e.editorOptions.placeholder = "Search";
                }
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
                let allColumns = Array.from(Array(this.dataGridTree.columnCount()).keys()).map(index => this.dataGridTree.columnOption(index));
                allColumns = allColumns.find(col => col.sortIndex != null);
                return allColumns;
            },
            setColumnChooserPosition() {
                var columnChooserView = this.dataGridTree.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                }
                columnChooserView._popupContainer.option("position", {
                    of: this.dataGridTree.element(),
                    my: "left top",
                    at: "left top",
                    offset: "0 50",
                });
            },
            clearFilter() {
                this.dataGridTree.clearFilter("row");
                this.dataGridTree.clearFilter("header");
                this.dataGridTree.clearSorting();
            },
            fetchTableHeaders(){
                this.onTableHeader({
                    url: "/new-user-types",
                    headers: userTypesColumns,
                });
            },
            async customLoad() {
                if (this.userEmail !== "lt_techteam@visipoint.com") {
                    await this.onTableHeader({
                        url: "/new-user-types",
                    });
                    let value = this.getTableHeaders;
                    console.log("customLoad");
                    return value;
                }
            },
            customSave(gridState) {
                if (this.userEmail !== "lt_techteam@visipoint.com") {
                    gridState.pageIndex = 0;
                    gridState.pageSize = 1000000;
                    let value = JSON.stringify(gridState);
                    value = value.replace(',"selectedRowKeys":[]', "");
                    if (!this.getTableHeaders) {
                        this.createTableHeaders({
                            url: "/new-user-types",
                            headers: value,
                            filters: "[]",
                        });
                    } else if (value != JSON.stringify(this.getTableHeaders)) {
                        this.updateTableHeaders({
                            url: "/new-user-types",
                            headers: value,
                            filters: "[]",
                        });
                    }
                    console.log("customSave values",value != JSON.stringify(this.getTableHeaders));
                }
            },
            serverSideExport(e) {
                const columnNames = this.dataGridTree.getVisibleColumns();
                const columns = [];
                for (let i = 0; i < columnNames.length; i++) {
                    if (columnNames[i].caption !== "Actions"){
                        columns.push(columnNames[i].caption);
                    }
                }
                this.exportJobBE({
                    type: e.itemData,
                    headers: columns.reduce((accumulator, value) => {
                    return { ...accumulator, [value]: value };
                    }, {}),
                    gridName: "userTypes",
                    entity_id: this.currentEntity.id,
                    filterBy: {},
                    orderBy: {
                        "sortField": null,
                        "sortOrder": null
                    },
                });
            },
            refreshUserTypesGrid() {
                this.dataGridTree.beginCustomLoading();
                this.getAllUserTypesData();
            },
            getAllUserTypesData(){
                // let onlyPermittedOneParentWithChidren = false;
                this.fetchAllUserType().then(async (data)=>{
                    // console.log('dataaaa', data);
                    await data.data.map((type) => {
                        if(!type.parentId ) this.parentIds.push(type.id);
                    });
                    console.log('parentIds', this.parentIds);
                    await data.data.map((type) => {
                        // this.parentIds.map((parentId)=>{
                        //     if(type.parentId && type.parentId != parentId ) this.hasAtLeastOneParent = true;
                        // });
                        if(!type.isChild) this.hasAtLeastOneParent = true;
                        if(!type.parentName) type.parent_id = null;
                    });
                    this.allUserTypes = data.data;
                    this.dataGridTree.endCustomLoading();
                    // console.log('this.allUserTypes', this.allUserTypes);
                    console.log('this.hasAtLeastOneParent', this.hasAtLeastOneParent);
                });
            },
        },
        created(){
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
                    if (!isColumnChooser) this.dataGridTree.hideColumnChooser();
                }
            });
        },
        beforeMount() {
            this.getAllUserTypesData();
        },
    };
</script>

<style lang="scss">

    div#userTypesListData {
        .dx-treelist-headers .dx-treelist-table .dx-row > td {
            font-family: 'Lato';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 17px;
            color: #939393;
        }

        .dx-treelist-rowsview.dx-treelist-nowrap.dx-empty.dx-scrollable.dx-visibility-change-handler.dx-scrollable-both.dx-scrollable-simulated {
            height: 200px;
            .dx-treelist-nodata {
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

        // .dx-treelist-container {
        //     padding-bottom: 55px!important;
        // }

        .dx-treelist-header-panel {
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
        tr.dx-row.dx-column-lines.dx-treelist-filter-row {
            background: white !important;
        }

        .dx-treelist-headers .dx-treelist-content {
            margin-bottom: -3px !important;
        }

        .dx-item-content.dx-list-item-content {
            white-space: normal;
        }
    }

</style>
<style lang="scss" scoped>

    button.btn.d-flex.align-items-center.justify-content-center.text-center.addNewUserType-btn.btn-primary.btn-sm.rounded-pill {
        margin-left:45px;
        height:27px;
        width: 127px;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 19px;
        text-align: center;
        color: #FFFFFF;
    }

    .user-types-table {
        tbody {
            color: #495057;
        }
        .dx-treelist .dx-row > td {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px !important;
            line-height: 19px !important;
        }
    }

    .custom-line {
        width: 1px;
        height: 27px;
        opacity: 0.08;
        // margin-left:15px;
        background: #000000;
        opacity: 0.08;
        position: absolute;
        right: 33%;
    }
    .user-types-white-bg-sec {
        background-color: white;
        padding-left: 0px;
        padding-top: 25px;
        border-radius: 8px!important;
    }
</style>
    
  
  