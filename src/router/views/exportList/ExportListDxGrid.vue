<template>
    <Layout>
        <AlertFoundActiveSession/>
          <PageHeader className="d-flex align-items-center" :title="title"/>  
          <!-- grid -->
          <section class="export-list-table export-list-white-bg-sec" style="background-color:white">
  
              <DxDataGrid id="gridExportList" :data-source="rowsData" :ref="dataGridRefName" :remote-operations="true"
              :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
              :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true" :repaint-changes-only="true"
              :two-way-binding-enabled="true" :no-data-text="'No records yet'" @editor-preparing="onEditorPreparing($event)"
              @content-ready="contentReady($event)"
              >
                  <DxScrolling  mode="standard" :use-native="true"/>
                  <DxPaging :page-size="5" />

                  <DxPager :visible=" rowsData.length  ? true : false" :allowed-page-sizes="[5, 10, 25, 50, 100]" :display-mode="'full'"
                  :show-page-size-selector="true" :show-info="true" :show-navigation-buttons="true"/>

                  <DxFilterRow :visible="true" />
                  <DxSorting mode="single"/>
                  <DxHeaderFilter :visible="true" />
                  <DxColumnChooser :enabled="true" mode="select" />

      
                  <DxToolbar>
                    <DxItem location="before" template="columnButtonTemplate" />
                    <DxItem location="before" template="clearAllTemplate"/>
                  </DxToolbar>
        
                  <DxColumn data-field="requested_by" caption="Requested By" :allow-header-filtering="false"
                  :filter-operations="allowedOperations" :visible="true"/>
  
                  <DxColumn data-field="generation_date" format="yyyy/MM/dd HH:mm:ss" caption="Generation Date" :allow-editing="false" :visible="true"
                  :allow-filtering="true" :filter-operations="allowedOperations" :allow-header-filtering="true"/>
  
                  <DxColumn data-field="expiry_date" caption="Expiry Date" format="yyyy/MM/dd HH:mm:ss" :allow-editing="false" :visible="true"
                  :allow-filtering="true" :filter-operations="allowedOperations" :allow-header-filtering="true" />

                  <DxColumn data-field="type" caption="Grid" :allow-header-filtering="true"
                  :visible="true"  :allow-filtering="false" :filter-operations="allowedOperations"/>

                  <DxColumn data-field="name" caption="Type" :allow-header-filtering="true"
                  :visible="true"  :allow-filtering="false" :filter-operations="allowedOperations"/>
  
                  <DxColumn data-field="actions" caption="Actions" :allow-filtering="false"
                  :allow-exporting="false" :allow-editing="false" :visible="true" :allow-sorting="false"
                  cell-template="action-cell"/>
  
                  <template #action-cell="{ data }">
                    <a class="download-export-btn" :href="`${base_URL}${data.data.url}`" target="_blank" download>Download</a>                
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
                          <Button text="Clear All" @click="reset()"
                          styling-mode="outlined" type="danger" class="clear-CustomColums"/>
                      </div>
                  </template>
  
              </DxDataGrid>
          </section>

      </Layout>
  </template>
  
  <script>
      const dataGridRefName = "dataGridEmergencySessions";
      import { mapActions, mapGetters } from "vuex";
      import Layout from "../../layouts/main.vue";
      import PageHeader from "../../../components/page-header.vue";
      import { default as Button } from "devextreme-vue/button";
      import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";

      import DxDataGrid , {
          DxColumn,
          DxFilterRow,
          DxHeaderFilter,
          DxToolbar,
          DxItem,
          DxPaging,
          DxPager,
          DxSorting,
          DxScrolling,
          DxColumnChooser
      } from "devextreme-vue/data-grid";
      export default {
        name: "ExportList",
        title:"Export List",
        components: {
            Layout,
            PageHeader,
            DxDataGrid,
            DxColumn,
            DxFilterRow,
            DxHeaderFilter,
            DxToolbar,
            DxItem,
            DxPaging,
            DxPager,
            DxSorting,
            Button,
            DxScrolling,
            AlertFoundActiveSession,
            DxColumnChooser
        },
        data() {
            return {
            title : "Export List",
            dataGridRefName,
            allowedOperations: ["contains"],
            base_URL: process.env.VUE_APP_BASE_URL,
            showClearAll : false,
            allExportList : [],
            }
        },
        methods: {
            ...mapActions("grid", [
            "onTableHeader",
            "resetTableHeaders",
            "resetFilterValues",
            ]),
            ...mapActions("exportConfig", ["fetchExportList"]),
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
        },
        computed: {
            ...mapGetters("grid", ["getLoading", "getTableHeaders"]),
            ...mapGetters("exportConfig", ["getExportList"]),
                rowsData() {
                return this.allExportList &&
                    this.allExportList.length > 0
                    ? this.allExportList.map((item) => {
                        let name = '-';
                        if(item.name){
                            name = item.name.split(".").pop();
                            name = name.charAt(0).toUpperCase() + name.slice(1);
                        }

                    return {
                        requested_by: `${item.first_name ? item.first_name : ""} ${item.last_name ? item.last_name : ""}`,
                        generation_date: item.generation_date ? item.generation_date: "-",
                        expiry_date: item.expiry_date ? item.expiry_date : "-",
                        type: item.type ? item.type : "-",
                        name: name,
                        // type: item.type ? `${item.type} - ${item.name.split(".").pop()}` : "-",
                        url: item.url,
                    };
                }): [];
            },
            dataGrid() {
                return this.$refs[this.dataGridRefName].instance;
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
                    if (!isColumnChooser) this.dataGrid.hideColumnChooser();
                }
            });
        },
        beforeMount() {
            this.fetchExportList().then((data)=>{
                // console.log('data', data);
                this.allExportList = data.data;
            });
        },      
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
  
  .export-list-table {
  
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

  
  
    div#gridExportList {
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
        .dx-datagrid-filter-row .dx-menu .dx-menu-horizontal .dx-menu-items-container{
            top:0px !important;
        }
        .dx-editor-cell .dx-texteditor .dx-texteditor-input{
            height:48px!important;
            line-height: 17px!important;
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
        .dx-datagrid-header-panel {
            padding-left: 0 !important;
            padding-right: 0 !important;
        }

        .custom-line {
            width: 1px;
            height: 27px;
            opacity: 0.08;
            background: #000000;
            opacity: 0.08;
            position: absolute;
            left: 53%;
        }

    }
  
    .export-list-white-bg-sec {
        background-color: white;
        padding-left: 0px;
        padding-top: 25px;
        border-radius: 8px!important;
    }
  </style>