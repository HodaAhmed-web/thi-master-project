<template>
  <!-- grid -->
  <section class="white-bg-sec dashboard-grid">
    <DxDataGrid
      id="gridContainer"
      :ref="dataGridRef"
      :data-source="dataStore"
      :remote-operations="false"
      :showBorders="false"
      :showColumnLines="true"
      :showRowLines="true"
      :columnAutoWidth="true"
      :allowColumnReordering="true"
      :allowColumnResizing="true"
      :rowAlternationEnabled="true"
      :repaint-changes-only="true"
      :two-way-binding-enabled="true"
      @editing-start="start($event)"
      @edit-canceling="isEdit = false"
      @edit-canceled="isEdit = false"
      @saved="isEdit = false"
      @row-updated="updateRow($event)"
      @content-ready="contentReady($event)"
      @editor-preparing="onEditorPreparing($event)"
      @row-prepared="onRowPrepared($event)"
    >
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

      <DxFilterRow :visible="true" />
      <!-- <DxFilterRow :visible="true" :apply-filter="currentFilter"/> -->

      <DxHeaderFilter :visible="true" />

      <!-- <DxSearchPanel :visible="true" placeholder="Search..."/> -->

      <DxColumnChooser :enabled="true" mode="select" />

      <!-- <DxGrouping :context-menu-enabled="true"/>
      <DxGroupPanel :visible="true"/> -->

      <DxExport :enabled="true" :allow-export-selected-data="false" />

      <DxToolbar>
        <!-- <DxItem name="groupPanel"/> -->
        <DxItem location="before" template="columnButtonTemplate" />
        <DxItem template="exportButtonTemplate" location="before" />
        <DxItem template="clearAllTemplate" location="before" />
        <!-- <DxItem template="tempUnitsTemplate" location="after" /> -->
      </DxToolbar>

      <!-- basic column -->
      <DxColumn data-field="" caption="" />

      <!-- available attributes column -->
      <DxColumn
        data-field=""
        caption=""
        :width="300"
        :visible="false"
        :allow-filtering="false"
        :allow-editing="false"
        :allow-exporting="false"
        :show-in-column-chooser="false"
        :allow-header-filtering="false"
        :filter-operations="['contains']"
        alignment="center"
        css-class="select-actions"
        cell-template="sample-cell"
      >
        <!-- if server side rendering or customized filters wanted -->
        <DxHeaderFilter :data-source="arrHeaderFilter" />
      </DxColumn>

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

      <template #exportButtonTemplate>
        <DxDropDownButton
          :items="buttonData"
          text="Export"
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
          <span class="custom-text">Columns </span>

          <span class="custom-icon">
            <b-icon icon="caret-down-fill"></b-icon>
          </span>
        </button>
      </template>

      <template #sample-cell="{ data }">
        <!-- ANY HTML INPUT -->
      </template>
    </DxDataGrid>
  </section>
</template>

<script>
export default {
  created() {
    // hide column chooser if clicked outside the panel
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
    onEditorPreparing(e) {
      // Add "Search" Placeholder
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
    },
http://localhost:8081/login?journey_flow_id=0c566ed1-48dd-47df-a848-03bd12df4fc7&redirect_url=http%3A%2F%2Flocalhost%3A8080%2Fpre-registration%2FohP-cHD-dQs&app_domain=http%3A%2F%2Flocalhost%3A8080&visit_date=&visit_time=&entity_id=631462fd-1ed7-4db9-acf1-ed43463e7587&user_type_id=3935709f-d370-4e37-9608-42ebc97dca69&area_id=9cd17ee5-a252-43d2-a91c-80586631fb6e&registration_method=REGISTRATION_ALLOWED&phone=201288715360
    contentReady() {
      this.setColumnChooserPosition();
    },

    setColumnChooserPosition() {
      // set column chooser position to LEFT
      this.pageInit = false;
      console.log("columnChooserView");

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

    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
    },
  },
};

// NOTES:
// :remote-operations="true" => server side rendering

// <!-- For Date Fields Columns -->
//  data-type="datetime"
// format="dd/MM/yyyy, hh:mm:ss a"
// selected-filter-operation="between"
// :filter-operations="['between']"
</script>

<style lang="scss">
.dashboard-grid {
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

// clear columns style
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
// column chooser style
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
</style>
