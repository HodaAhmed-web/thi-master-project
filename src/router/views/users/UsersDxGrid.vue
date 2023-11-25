<template>
    <Layout>
        <AlertFoundActiveSession />

        <PageHeader className="d-flex align-items-center" :title="title">
            <div class="page-title-right mb-2 d-flex"> 

                <b-button pill class="d-flex align-items-center  justify-content-center text-center top-users-btn" variant="primary" size="sm"
                    v-on:click="openAddUserModal" v-b-modal.add-edit-user>
                    <!-- <i class="bx bxs-user-plus font-size-18 mr-2"></i>  -->
                    Add       
                </b-button>

                <router-link to=/users/import>
                    <b-button pill class="d-flex align-items-center justify-content-center text-center top-users-btn" variant="primary" size="sm">
                        <!-- <i class="bx bx-import font-size-18 mr-2"></i>  -->
                        Import
                    </b-button>
                </router-link>
            </div>
        </PageHeader>


        <b-modal id="exportingProgress" hide-footer hide-header size="lg" :scrollable="false">
            <ExportProgress />
        </b-modal>

         <!-- add document  -->
        <b-modal id="addDocumentModal" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="addDocumentModal">
            <AddDocument @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>
        
        <!-- vaccine details  -->
        <b-modal id="vaccineDetailsModal" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="vaccineDetailsModal">
            <VaccineDetails @getActionStatusOrDeleted="getAction"/>
        </b-modal>


        <!--confirm vaccine details  -->
        <b-modal id="deleteActionModal" size="lg" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="deleteActionModal">
            <DeleteAction  @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>

        <!--RFID Enrollment  -->
        <b-modal id="rfidEnrollmentModal" size="lg" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="rfidEnrollmentModal">
            <RFIDEnrollmentModal  @changeUserPassportStatus="setUserStatus"/>
        </b-modal>

        <!-- :scrollable='getCompliances.length>0?true:false'  -->
        <!-- check in user  -->
        <b-modal id="dashboardActionOne" hide-footer hide-header size="md" :scrollable="true">
            <UserCheckinAction :parentGrid="'users'"/>
        </b-modal>
        <!-- change user type -->
        <b-modal id="changeUserType" hide-footer hide-header size="lg">
            <ChangeUserType @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>
        <!-- update user  -->
        <b-modal id="add-edit-user" size="lg" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="add-edit-user">
            <UserForm :data="$store.state.modal.data" :cropImageData="cropImageData" :allLabels="allLabels"  @changeUserStatusOrDeleted="refreshUsersGrid" @storeBackupUserData="fetchBackupData"/>
        </b-modal>

        <!-- invite or invoke uesr -->
        <b-modal id="passportAction" :scrollable="true" hide-footer hide-header size="lg">
            <PassportAction @changeUserStatusOrDeleted="refreshUsersGrid" @changeUsersPassportStatus="setUsersStatus"/>
        </b-modal>
        <!-- invite or invoke uesr -->

        <!-- add permissions user -->
        <b-modal id="addUserPermissionsModal" :scrollable="true" hide-footer hide-header size="lg">
            <addUserPermissionsModal @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>
        <!-- add permissions user -->

        <b-modal id="userStatusToggle" :scrollable="true" hide-footer hide-header size="lg">
            <UserStatusToggle @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>

        <b-modal id="revoke-from-dashboard" hide-footer hide-header size="lg">
            <RevokeFromDashboard />
        </b-modal>
        <b-modal id="revoke-confirm-modal" hide-footer hide-header no-close-on-esc no-close-on-backdrop>
            <RevokeFromDashboardConfirmation />
        </b-modal>

        <b-modal id="add-label" hide-footer hide-header size="lg" no-close-on-esc no-close-on-backdrop>
          <AddLabel :allLabels="allLabels" @changeUserStatusOrDeleted="resetGrid" />
        </b-modal>

        <b-modal id="permissions" hide-footer scrollable hide-header size="lg">
            <Permissions :selectedUsers="selectedUsers" @resourceUpdated="refreshUsersGrid"/>
        </b-modal>


        <!-- delete user action  -->
        <b-modal id="confirmVaccineModal" class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="confirmVaccineModal">
            <confirmVaccineAction :action="vaccineAction"  @changeUserStatusOrDeleted="refreshUsersGrid"/>
        </b-modal>

        <Modal :title="'View List Settings'" :modalID="Object.keys(this.$route.params).length > 0 ? this.$route.params.name : 'users'">
            <template>
                <ColumnsSwitcher 
                :vaccineColumn='getVaccinePCRColumnAppearance' 
                grid='users' 
                :hasDocuments="getDocuments" :tableHeaders="getTableHeaders" :url="getUsersURL"
                :modalID="Object.keys(this.$route.params).length > 0 ?this.$route.params.name : 'users'"
                :fetchTableHeaders="fetchTableHeaders" />
            </template>
        </Modal>

        <CropperImage :message="cropMessage" :errorMessage="cropErrorMessage" :area="cropArea" :type="cropType"
        :minHeigh="300" :minWidth="250" :ratio=1 :maxSize="3145728"
        @croppedImageEvent=showEditUserModal  @closeCroppedImageModal=showEditUserModal  />

        
        <!-- grid -->
        <section  class="users-white-bg-sec users-list-table " style="background-color:white">

            <div class="main-grid-buttons">
                <div class="grid-buttons">
                    <div class="grid-buttons-contanier">
                        <button @click="showCurrentTab('active')" class="active-users-view" :class="{ 'diabledBtnTab' : !activeUsersTab }">Active Users</button>
                        <button @click="showCurrentTab('archive')" class="archived-users-view" :class="{ 'diabledBtnTab' : !archivedUsersTab}">Archived Users</button>
                    </div>
                </div>
                <div class="seperator-main-grid-buttons">
                    <div class="seperator-line"></div>
                </div>
            </div>

            <DxDataGrid v-show="activeUsersTab" id="activeUsersListGridContainer" :data-source="dataStore" :ref="dataGridRefName" :remote-operations="true"
            :showBorders="false" :columnAutoWidth="true" :allowColumnReordering="true" :allowColumnResizing="true"
            :rowAlternationEnabled="false" :showColumnLines="true" :showRowLines="true"
            :no-data-text="'No records yet'" @content-ready="contentReady($event)"
            @selection-changed="onSelectionChanged"
            @select-all-value-changed="handleSelectAllValueChanged"
            @editor-preparing="onEditorPreparing($event)" :class="{ 'no-content': dataStore.length <= 0 } ">

            <DxStateStoring :enabled="true" type="custom"  :customSave="customSave" :customLoad="customLoad"/>
            <DxScrolling  mode="standard" :use-native="true"/>
            <DxPaging :page-size="5" />
            <DxPager :visible="true" :allowed-page-sizes="[ 5, 10, 25, 50, 100]" :display-mode="'full'"
            :show-page-size-selector="true" :show-info="true" :show-navigation-buttons="true"/>

            <DxFilterRow :visible="true" />

            <DxHeaderFilter :visible="true" />

            <DxColumnChooser :enabled="true" mode="select" />

            <DxExport :enabled="true" :allow-export-selected-data="false" />

            <DxSelection mode="multiple" :select-all-mode="'page'"/>

            <DxToolbar v-if="isFoundSelection" :key="isRevokeFromDashboard || rfidEnrollment || isInviteToDashboard || hasPermissionAction || isMassActionsAvailable">
                <DxItem v-if="isInviteToDashboard || isRevokeFromDashboard || rfidEnrollment" template="usersSelectionCounterTemplate" location="before" />
                <!-- <DxItem template="changeUserTypeTemplate" location="before" /> -->
                <!-- <DxItem template="changeUsersRoleTemplate" location="before" /> -->
                <DxItem v-if="rfidEnrollment" template="rfidEnrollment" location="before" />
                <DxItem v-if="isInviteToDashboard" template="inviteToDashboardTemplate" location="before" />
                <DxItem v-if="hasPermissionAction" template="permissionsTemplate" location="before" />
                <DxItem v-if="isRevokeFromDashboard" template="revokeFromDashboardTemplate" location="before" />
                <!-- <DxItem template="allowUsersTemplate" location="before" /> -->
                <!-- <DxItem template="denyUsersTemplate" location="before" /> -->
                <!-- <DxItem template="archiveUsersTemplate" location="before" /> -->
                <!-- <DxItem template="deleteUsersTemplate" location="before" /> -->
                <DxItem v-if="isAddLabel" template="addLabelTemplate" location="before" />
                <!-- <DxItem template="signInOutTemplate" location="before" /> -->
                <DxItem v-if="isMassActionsAvailable" template="massActionsNoteTemplate" location="before" />
            </DxToolbar>

            <DxToolbar v-else>
                <DxItem location="before" template="columnButtonTemplate" />
                <DxItem location="before" template="exportButtonTemplate" />
                <DxItem location="before" template="clearAllTemplate"/>
            </DxToolbar>



            <DxColumn data-field="Image" caption="Image" cell-template="image-cell" :min-width="89" :allow-filtering="false" :allow-editing="false"
            :show-in-column-chooser="true" alignment="center" css-class="image-index" :allow-exporting="true" 
            :visible="true"/>

            <DxColumn data-field="FirstName" caption="First Name" :allow-header-filtering="false" 
            :filter-operations="allowedOperations" :visible="true" :min-width="200"/>

            <DxColumn data-field="LastName" caption="Last Name" :allow-header-filtering="false" 
            :filter-operations="allowedOperations" :visible="true" :min-width="200"/>

            <DxColumn data-field="UserType" :allow-editing="false" :visible="true" 
            :allow-filtering="false" :allow-header-filtering="true" >
                <DxHeaderFilter :data-source="userTypeHeaderFilter" />
            </DxColumn>

            <DxColumn data-field="SystemUser" caption="Dashboard Access" :allow-filtering="false" :allow-header-filtering="true"
            :allow-sorting="false" :allow-editing="false" :visible="true" :calculate-cell-value="getAccess" :allowSearch="true">
                <DxHeaderFilter :data-source="this.systemUserHeaderFilter" />
            </DxColumn>

            <DxColumn data-field="CompanyName" caption="Company" :allow-header-filtering="false"
            :filter-operations="allowedOperations" :visible="true"/>

            <DxColumn data-field="Email" caption="Email Address" :allow-header-filtering="false" 
            :filter-operations="allowedOperations" :visible="true" :min-width="200"/>

            <DxColumn data-field="PhoneNumber" caption="Phone Number" :allow-header-filtering="false"
            :filter-operations="allowedOperations" :visible="true"/>

            <DxColumn data-field="VisiPointPassport" caption="VisiPoint Passport" :allow-header-filtering="true"
            :filter-operations="allowedOperations" :visible="true" :allow-filtering="false">
                <DxHeaderFilter :data-source="VisiPointPassportHeaderFilter" />
            </DxColumn>

            <DxColumn data-field="VehicleRegistration" :allow-header-filtering="false" 
            :filter-operations="allowedOperations" :visible="true"/>

            <DxColumn data-field="RFID" caption="RFID" :allow-header-filtering="false" :min-width="200"
            :filter-operations="allowedOperations" :allow-sorting = "false" :visible="true" cell-template="rfid-template"/>
            
            <template #rfid-template="{data}">
                <!-- {{ data.data.RFID }} -->
                {{ data.data.RFID ? rfidFormatter(data.data.RFID) : '-'}}
            </template>

            <DxColumn data-field="ID" caption="ID" :allow-header-filtering="false"
            :filter-operations="allowedOperations" :allow-editing="false" :min-width="200" :visible="false"/>

            <DxColumn data-field="VaccineDocument" caption="Document - Vaccine/PCR" :allow-filtering="false" :allow-header-filtering="true"
            :allow-sorting="false" :allow-editing="false" :visible="true" cell-template="vaccine-document-cell">
                <DxHeaderFilter :data-source="this.vaccine_documentHeaderFilter"/>
            </DxColumn>

            <DxColumn data-field="Status" caption="Status" :allow-editing="false" :visible="true" :allow-filtering="false"
            :allow-header-filtering="false" cell-template="status-cell">
                <!-- <DxHeaderFilter :data-source="this.statusHeaderFilter" /> -->
            </DxColumn>

            <DxColumn data-field="label" caption="Label" :allow-editing="false" :visible="true" :allow-filtering="true"
              :allow-header-filtering="false" :allow-sorting="false" :calculate-cell-value="getLabels">
            </DxColumn>

            <DxColumn caption="Actions" :min-width="350" :allow-filtering="false"
            :allow-exporting="false" :allow-editing="false" :visible="true" css-class="select-actions select-actionsDAsh" 
            cell-template="actions-cell"/>


            <template #image-cell="{ data }">
                <div v-viewer class="images dash-img clearfix">
                    <ImageCell v-if="!data.data.Image" :image="data.data.Image"
                        :name="data.data.FirstName ? data.data.FirstName.charAt(0) : '' "/>

                    <img class="img-fluid rounded-circle" v-if="data.data.Image"
                        style="cursor: pointer" :src="data.data.Image"/>
                </div>
            </template>

            <template #status-cell="{ data }">
                <div class="my-2 d-flex align-items-center p-1">
                    <StatusCell :status="data.data.Status" :data="data.data.Data" />
                </div>
            </template>

            <template #vaccine-document-cell="{ data }">
                <span class="text-capitalize" @click=" data.data.VaccineDocument != 'Unchecked' && setUserData(data.data)"
                v-b-modal="data.data.VaccineDocument != 'Unchecked' &&'vaccineDetailsModal'"
                >{{data.data.VaccineDocument}}</span>
            </template>
            
            <template #usersSelectionCounterTemplate>
                <p class="toolbar-users-counter">{{ usersSelectedCounter }} {{usersSelectedCounter == 1 ? 'User' : 'Users' }} selected</p>
            </template>

            <!-- <template #changeUserTypeTemplate>
                <button class="toolbar-action-buttons toolbar-main">
                    <span class="custom-text">Change user type</span>
                </button>
            </template> -->

            <!-- <template #changeUsersRoleTemplate>
                <div class="d-flex justify-content-between">
                    <button class="toolbar-action-buttons toolbar-main">
                        <span class="custom-text">Change role</span>
                    </button>
                    <div class="v-line"></div>
                </div>
            </template> -->
            
            <template #rfidEnrollment>
                <div class="d-flex justify-content-between">
                    <button @click="massAction('rfid-enrollment')" class="toolbar-action-buttons toolbar-main">
                        <span class="custom-text">RFID enrollment</span>
                    </button>
                    <div v-if="isInviteToDashboard || isRevokeFromDashboard" class="v-line"></div>
                </div>
            </template>

            <template #inviteToDashboardTemplate>
                <button @click="massAction('invite-to-dashboard')" class="toolbar-action-buttons toolbar-main">
                    <span class="custom-text">Invite to dashboard</span>
                </button>
            </template>

            <template #revokeFromDashboardTemplate>
                <div class="d-flex justify-content-between">
                    <button @click="massAction('revoke-from-dashboard')" class="toolbar-action-buttons toolbar-alert">
                        <span class="custom-text">Revoke from dashboard</span>
                    </button>
                    <!-- <div class="v-line"></div> -->
                </div>
            </template>

            <template #permissionsTemplate>
              <div class="d-flex justify-content-between">
                <button @click="massAction('permissions')" class="toolbar-action-buttons toolbar-main">
                  <span class="custom-text">Permissions</span>
                </button>
                <!-- <div class="v-line"></div> -->
              </div>
            </template>

            <!-- <template #allowUsersTemplate>
                <button class="toolbar-action-buttons toolbar-main">
                    <span class="custom-text">Allow</span>
                </button>
            </template> -->

            <!-- <template #denyUsersTemplate>
                <div class="d-flex justify-content-between">
                    <button class="toolbar-action-buttons toolbar-alert">
                        <span class="custom-text">Deny</span>
                    </button>
                    <div class="v-line"></div>
                </div>
            </template> -->

            <!-- <template #archiveUsersTemplate>
                <button class="toolbar-action-buttons toolbar-main">
                    <span class="custom-text">Archive</span>
                </button>
            </template> -->

            <!-- <template #deleteUsersTemplate>
                <div class="d-flex justify-content-between">
                    <button class="toolbar-action-buttons toolbar-alert">
                        <span class="custom-text">Delete</span>
                    </button>
                    <div class="v-line"></div>
                </div>
            </template> -->

            <template #addLabelTemplate>
              <div class="d-flex justify-content-between">
                <div class="v-line"></div>
                <button class="toolbar-action-buttons toolbar-main" @click="massAction('add-label')">
                  <span class="custom-text">Add label</span>
                </button>
              </div>                
            </template>

            <!-- <template #signInOutTemplate>
                <div class="d-flex justify-content-between">
                    <button class="toolbar-action-buttons toolbar-primary">
                        <span class="custom-text">Sign in/out</span>
                    </button>
                    <div class="v-line"></div>
                </div>
            </template> -->

            <template #massActionsNoteTemplate>
                <p class="toolbar-mass-actions-note">No mass actions are available for the selected users.</p>
            </template>

            <template #exportButtonTemplate>
                <DxDropDownButton :items="buttonData" text="Export" @item-click="serverSideExport"/>
            </template>

            <template #columnButtonTemplate>
                <button class="custom-columns mx-1" @click="showColumnChooserPopup()">
                    <span class="custom-text">Columns </span>
                    <span class="custom-icon">
                        <b-icon icon="caret-down-fill"></b-icon>
                    </span>
                </button>
            </template>

            <template #clearAllTemplate>
                <div v-if="showClearAll" class="clear-cols">
                    <div class="custom-line"></div>
                    <Button text="Clear All" @click="reset()" styling-mode="outlined" type="danger" class="clear-CustomColums"/>
                </div>
            </template>

            <template #actions-cell="{ data }">
                <ActionCell :isSelected="isFoundSelection" :status="data.data.Status" :userData="data.data.Data" @changeUserStatusOrDeleted="refreshUsersGrid"/>                
            </template>

            </DxDataGrid>

            <ArchivedUsersGrid ref="archivedGridRef" v-if="!activeUsersTab" :allLabels="allLabels" @onUpdate=refreshUsersGrid />

        </section>     
        <vp-page-loader v-if="rfidEnrollmentLoader" loaderTitle="Checking your data"/>
        <!-- Modal -->
        <!-- <button @click="$bvModal.show('confirm-modal')">Show modal</button> -->
        <b-modal id="rfid-enrollment-confirmation-modal" scrollable size="lg" hide-footer hide-header >
            <confirmation-modal/>
        </b-modal> 
        </Layout>
  </template>
  
  <script>
const dataGridRefName = "dataGridActiveUsersList";
import { default as Button } from "devextreme-vue/button";
import { mapActions, mapGetters } from "vuex";
import Layout from "../../layouts/main.vue";
import PageHeader from "../../../components/page-header.vue";
import { exportDataGrid } from "devextreme/excel_exporter";
import { Workbook } from "exceljs";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import saveAs from "file-saver";
import { jsPDF } from "jspdf";
import { usersColumns } from "@/utils/dataSource";
import ImageCell from "@/components/sharedCells/ImageCell";
import "jspdf-autotable";
import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
import Modal from "@/components/modal/Modal";
import ColumnsSwitcher from "@/components/sharedCells/ColumnsSwitcher";
import UserForm from "@/components/users/user-form";
import StatusCell from "@/components/sharedCells/StatusCell";
import ActionCell from "@/components/users/ActionCell";
import UserCheckinAction from "@/components/sharedCells/userAction/UserCheckinAction";
import ChangeUserType from "@/components/users/ChangeUserType";
import AddDocument from "@/components/users/AddDocument";
import VaccineDetails from "@/components/users/VaccineDetails";
import confirmVaccineAction from "@/components/users/confirmVaccineAction";
import PassportAction from "@/components/users/PassportAction";
import DeleteAction from "@/components/users/DeleteAction";
import RFIDEnrollmentModal from "@/components/users/RFIDEnrollmentModal";
import UserStatusToggle from "@/components/users/UserStatusToggle";
import CustomStore from "devextreme/data/custom_store";
import store from "@/state/store";
import Api from "../../../services/Api";
import usersService from "@/services/users.js";
import ExportProgress from "@/components/grid/ExportProgress";
// import cropImageCell from "@/components/sharedCells/CropImageCell";
import CropperImage from "@/components/sharedCells/CropperImage";
import RevokeFromDashboard from "./RevokeFromDashboard.vue";
import AddLabel from "./AddLabel.vue";
import RevokeFromDashboardConfirmation from "./RevokeFromDashboardConfirmation.vue";
import Permissions from "./permissionsModal.vue";
import { rfidFormatterMixin } from "@/utils/mixins/rfidFormatterMixin";
import ConfirmationModal from "./rfidEnrollmentMassAction/ConfirmationModal.vue";
import ArchivedUsersGrid from "./ArchivedUsersGrid.vue";
import addUserPermissionsModal from "@/components/users/addUserPermissionsModal";
import DxDataGrid, {
  DxColumn,
  DxFilterRow,
  DxHeaderFilter,
  DxColumnChooser,
  DxExport,
  DxToolbar,
  DxItem,
  DxStateStoring,
  DxPager,
  DxPaging,
  DxScrolling,
  DxSelection,
} from "devextreme-vue/data-grid";

function isNotEmpty(value) {
  return value !== undefined && value !== null && value !== "";
}

export default {
  name: "users",
  title: "Users",
  mixins: [rfidFormatterMixin],
  components: {
    Layout,
    Button,
    PageHeader,
    DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxHeaderFilter,
    DxColumnChooser,
    DxExport,
    DxToolbar,
    DxItem,
    DxDropDownButton,
    ImageCell,
    DxStateStoring,
    AlertFoundActiveSession,
    DxPager,
    DxPaging,
    DxSelection,
    Modal,
    ColumnsSwitcher,
    UserForm,
    StatusCell,
    ActionCell,
    UserCheckinAction,
    ChangeUserType,
    AddDocument,
    VaccineDetails,
    PassportAction,
    UserStatusToggle,
    ExportProgress,
    DxScrolling,
    confirmVaccineAction,
    // cropImageCell,
    RevokeFromDashboard,
    AddLabel,
    RevokeFromDashboardConfirmation,
    Permissions,
    CropperImage,
    ArchivedUsersGrid,
    DeleteAction,
    ConfirmationModal,
    RFIDEnrollmentModal,
    addUserPermissionsModal,
  },
  data() {
    return {
      title: this.$t("Users"),
      selectedUsersIds: [],
      selectedIds: [],
      allLabels: [],
      dataGridRefName,
      isAddModal: false,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      allowedOperations: ["contains"],
      selectedOperation: "contains", // default icon
      isServerSideExport: false,
      buttonData: ["Excel", "CSV", "PDF"],
      multipleFilters: [],
      usersColumns: usersColumns,
      userTypeHeaderFilter: [],
      isEdit: false,
      defaultStatus: ["Active"],
      filterExportObject: {},
      cropMessage:
        "Uploaded image should be .png or .jpg and with max size 3MB.",
      cropErrorMessage:
        "Uploaded image should be .png or .jpg and with max size 3MB.",
      cropType: "Image",
      cropArea: "circle",
      sortExportObject: {
        sortField: null,
        sortOrder: null,
      },
      statusFilterValue: ["Status", "contains", ["Active"]],
      statusHeaderFilter: [
        {
          text: "Active",
          value: ["Status", "contains", ["Active"]],
        },
        {
          text: "Denied",
          value: ["Status", "contains", ["Denied"]],
        },
      ],
      systemUserHeaderFilter: [
        // {
        //     text: "Yes",
        //     value: ["SystemUser", "contains", ["Yes"]],
        // },
        {
          text: "No",
          value: ["SystemUser", "contains", ["no"]],
        },
        {
          text: "Pending",
          value: ["SystemUser", "contains", ["pending"]],
        },
      ],
      VisiPointPassportHeaderFilter: [
        {
          text: "Yes",
          value: ["VisiPointPassport", "contains", ["Yes"]],
        },
        {
          text: "Deactivated",
          value: ["VisiPointPassport", "contains", ["Deactivated"]],
        },
        {
          text: "No",
          value: ["VisiPointPassport", "contains", ["No"]],
        },
      ],
      vaccine_documentHeaderFilter: [
        {
          text: "Vaccinated",
          value: ["vaccine_document", "contains", ["Vaccinated"]],
        },
        {
          text: "Unchecked",
          value: ["vaccine_document", "contains", ["Unchecked"]],
        },
        {
          text: "Negative PCR",
          value: ["vaccine_document", "contains", ["Negative PCR"]],
        },
        {
          text: "Positive PCR",
          value: ["vaccine_document", "contains", ["Positive PCR"]],
        },
        {
          text: "Expired",
          value: ["vaccine_document", "contains", ["Expired"]],
        },
        {
          text: "Disabled",
          value: ["vaccine_document", "contains", ["Disabled"]],
        },
      ],
      vaccineDocument: false,
      vaccineAction: null,
      userParams: {
        firstName: null,
        lastName: null,
        id: null,
        email: null,
        userId: null,
        rfid: null,
        UserType: null,
      },
      sortObject: {},
      totalCount: "",
      showClearAll: false,
      isFoundSelection: false,
      usersSelectedCounter: null,
      isMassActionsAvailable: false,
      isInviteToDashboard: false,
      isRevokeFromDashboard: false,
      rfidEnrollment: false,
      rfidEnrollmentLoader: false,
      hasPermissionAction: false,
      isAddLabel: false,
      selectedUsers: [],
      addUserBackupDataModal: {},
      activeUsersTab: true,
      archivedUsersTab: false,
      cropImageData: null,
      dataStore: new CustomStore({
        key: "UniqueId",
        load: (loadOptions) => {
          console.log("load fn from custom store fired");
          let params = "?";
          let filterQuery = "";
          console.log("filterQuery", filterQuery);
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
            console.log("forEach", i, loadOptions[i]);
            console.log("isnotempty", isNotEmpty(loadOptions[i]));
            if (i in loadOptions && isNotEmpty(loadOptions[i])) {
              params += `${i}=${JSON.stringify(loadOptions[i])}&`;
              if (i == "filter") {
                console.log("loadOptions[i]", loadOptions[i]);
                filterQuery += `${JSON.stringify(loadOptions[i])}`;
              }
              if (i == "sort") {
                sortObject.sortField = loadOptions[i][0].selector;
                sortObject.sortOrder = loadOptions[i][0].desc ? "desc" : "asc";
              }
            }
          });
          // this.resetUsersData();
          console.log("1 params", params);
          params = params.slice(0, -1);
          console.log("2 params", params);
          let filters;
          let finalFilterObject = {};
          this.multipleFilters = [];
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
                console.log(columnHeaderFilter); // name of column filter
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
                // if (this.multipleFilters.length > 0) {
                this.multipleFilters.push(finalFilterObject);
                // }
              }
            } else {
              finalFilterObject[filters[0]] =
                filters[1] === "contains" || filters[1] === "="
                  ? filters[2]
                  : filters[2];
            }

            // if (this.multipleFilters.length > 0) {
            this.multipleFilters.push(finalFilterObject);
            // }
          } else {
            // const isOr = filters[1] === 'or';
            // const isAnd = filters[1] === 'and';
            if (filters)
              for (const filter of filters) {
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
                    console.log(columnHeaderFilter); // name of column filter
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
                    console.log("finalFilterObject", finalFilterObject);
                    this.multipleFilters.push(finalFilterObject);
                  }
                }
                let orExist;
                let andExist;
                if (typeof filter === "object") {
                  console.log("obj", filter);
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
                    }
                  }
                }
              }
          }

          finalFilterObject =
            this.multipleFilters && this.multipleFilters.length > 0
              ? Object.assign({}, ...this.multipleFilters)
              : finalFilterObject;

          this.filterExportObject = finalFilterObject;
          this.sortExportObject = sortObject;

          console.log(
            "fffff",
            finalFilterObject,
            JSON.stringify(finalFilterObject)
          );

          let queryParams = {
            filterBy: finalFilterObject,
            orderBy: sortObject ? sortObject : { sortField: null },
          };

          if (this.isExport) {
            queryParams.isExporting = true;
          }

          Object.assign(queryParams.filterBy, { Status: ["Active"] });
          return Api()
            .get(
              `/users/${store.getters["authfack/currentEntity"].id}${params}`,
              {
                params: queryParams,
              }
            )
            .then((data) => {
              const dataArr = [];
              data.data.data.map((user) => {
                let passportStatus = "-";
                let entity = this.currentEntity;
                let imageProfile = user.current_entity.image;
                if (imageProfile !== null) {
                  imageProfile = imageProfile.replace("entity_id", entity.id);
                }

                if (user.user_passport && user.user_passport.is_active == 0) {
                  passportStatus = "Deactivated";
                } else if (user.user_passport == null) {
                  passportStatus = "No";
                } else if (
                  user.user_passport &&
                  user.user_passport.is_active == 1
                ) {
                  passportStatus = "Yes";
                }

                dataArr.push({
                  Image: imageProfile,
                  FirstName:
                    user.first_name && user.first_name.length
                      ? user.first_name
                      : "-",
                  LastName:
                    user.last_name && user.last_name.length
                      ? user.last_name
                      : "-",
                  UserType:
                    user.current_entity && user.current_entity.user_type
                      ? user.current_entity.user_type.name
                      : "-",
                  ID: user.user_id && user.user_id.length ? user.user_id : "-",
                  Email: user.email && user.email.length ? user.email : "-",
                  SystemUser: user.system_user == 0 ? "No" : "Yes",
                  Status: user.is_active == 1 ? "Active" : "Deactivated",
                  VaccineDocument:
                    user.id == entity.id
                      ? ""
                      : user.last_document_vaccine || user.last_document_pcr
                      ? this.vaccineDocumentText(
                          user.last_document_vaccine,
                          user.last_document_pcr
                        )
                      : "Unchecked",
                  RFID: user.rf_ids?.length ? user.rf_ids : null,
                  PhoneNumber: user.phone ? user.phone : "-",
                  VisiPointPassport: passportStatus,
                  Data: user,
                  UniqueId: user.id,
                  FullName:
                    user.fullName && user.fullName.length ? user.fullName : "-",
                  LastVaccine: user.last_document_vaccine
                    ? user.last_document_vaccine
                    : user.last_document_pcr,
                  is_default_user: !!user.is_default_user,
                  VehicleRegistration: user.vehicle_registration
                    ? user.vehicle_registration
                    : "-",
                  CompanyName: user.company_name ? user.company_name : "-",
                  current_entity: user.current_entity,
                  labels: user.labels,
                });
              });

              // this.isServerSideExport = data.data.totalCount >= process.env.VUE_APP_EXPORT_LIST_COUNT;
              this.finalFilterObject = finalFilterObject;
              this.sortObject = sortObject ? sortObject : { sortField: null };
              this.totalCount = data.data.totalCount;
              return {
                data: dataArr,
                totalCount: data.data.totalCount,
                summary: data.data.summary,
                groupCount: data.data.length,
              };
            })
            .catch((err) => {
              throw new Error(err);
            });
        },
        // eslint-disable-next-line no-unused-vars
      }),
    };
  },

  methods: {
    // ...mapActions("authfack", [ "updateUserRoleAfterChange" ]),
    ...mapActions("users", [
      "getAll",
      "resetUsersData",
      "fetchDocuments",
      "resetLoading",
      "fetchUserRoles",
      "inviteMultipleUsers",
      "setRfidMassActionUsersData",
      "fetchLabels"
    ]),
    ...mapActions("modal", ["onResetModal", "setData"]),
    ...mapActions("dailyLogbook", ["fetchUserTypes"]),
    // ...mapActions("userType", ["fetchAllUserType"]),
    ...mapActions("sites", ["fetchSites"]),
    // ...mapActions("entity", ["fetchCropImageData"]),
    ...mapActions("grid", [
      "onTableHeader",
      "createTableHeaders",
      "updateTableHeaders",
      "resetTableHeaders",
      "resetFilterValues",
      "onSetFilterValue",
      "checkVaccinePCRColumnAppearance",
      "exportJobBE",
    ]),
    async massAction(action) {
      switch (action) {
        case "invite-to-dashboard":
          await this.inviteMultipleUsers(this.selectedUsersIds);
          break;
        case "revoke-from-dashboard":
          this.setData(this.selectedUsersIds);
          this.$bvModal.show("revoke-from-dashboard");
          break;
        case "rfid-enrollment": {
          this.rfidEnrollmentLoader = true;
          const { data } = await usersService.massactionRfidEnrollment({
            entityId: this.currentEntity.id,
            usersIds: this.selectedUsersIds,
          });

          //Checks if no available kiosk for all users
          let kiosksNotAvailable = data?.every(
            (user) => user.kiosk?.length == 0
          );
          let modalData = {};

          if (kiosksNotAvailable) {
            const usersNoEmailAndPhone = data.every(
              (user) => !user.email && !user.phone
            );
            const usersHaveEmailOrPhone = data.every(
              (user) => user.email || user.phone
            );
            //Case 1 : If all selected users have no email AND no phone
            if (usersNoEmailAndPhone) {
              modalData = {
                mainContent:
                  "All selected users don’t have an email address or phone number and there are no kiosks available to print badges showing their Local QuickPass.",
                buttons: { continue: false, cancel: false, okay: true },
              };
            }
            //Case 2: If all selected users have email OR phone
            else if (usersHaveEmailOrPhone) {
              modalData = {
                mainContent:
                  "You will not be able to print badges for the selected users because there are no kiosks available for printing but sending the RFID enrollment instructions is still available.",
                buttons: { continue: true, cancel: true, okay: false },
              };
            }
            //Case 3:If some of selectes users have email/phone and some don't
            else {
              //Filter users with no email and phone
              const usersWithoutEmailAndPhone = data.filter(
                (user) => !user.phone && !user.email
              );
              const formatterListOfUsersWithoutEmailAndPhone =
                usersWithoutEmailAndPhone
                  ?.map((user) => {
                    return `(${user.userName} - ${user.user_type_name})`;
                  })
                  ?.join(", ");

              modalData = {
                mainContent:
                  "The following users don’t have an email address or phone number and you will not be able to print badges for them because there are no kiosks available for printing: ",
                userListWithoutEmailAndPhone:
                  formatterListOfUsersWithoutEmailAndPhone,
                extraContent:
                  "Sending the RFID enrollment instructions is still available for other users.",
                buttons: { continue: true, cancel: true, okay: false },
              };
            }
            this.setData(Object.assign(modalData, { users: data }));
            this.rfidEnrollmentLoader = false;
            this.$bvModal.show("rfid-enrollment-confirmation-modal");
          } else {
            this.setRfidMassActionUsersData({
              users: data,
              kiosksNotAvailable: false,
            });
            this.$router.push({
              params: { rfidMassAction: true },
              name: "rfidEnrollmentMassAction",
            });
          }
          break;
        }
        case "permissions": {
          this.$bvModal.show("permissions");
          break;
        }
        case "add-label":
          this.setData(this.selectedUsersIds);
          this.$bvModal.show("add-label");
          break;
      }
    },
    getAccess(rowData) {
      if (
        +rowData.current_entity.is_revoked == 1 ||
        +rowData.current_entity.is_revoked == 2
      )
        return "No";
      if (+rowData.current_entity.is_revoked == 3) return "Pending";
      if (
        +rowData.current_entity.is_revoked == 0 &&
        rowData.current_entity.role_id
      )
        return rowData.current_entity.role.name;
      return "No";
    },

    getLabels(rowData) {
      const labelArr = [];
      rowData.labels.map(item => {
          const labelExist = this.allLabels.find(label => label.id == item.mapping_value);
          if (labelExist) labelArr.push(labelExist.name);
        });
        return labelArr.length ? labelArr.join(" - ") : "-"
    },
    getAction(action) {
      this.vaccineAction = action;
    },
    async exportPDF() {
      await this.getAll({
        sortObject: this.sortObject,
        finalFilterObject: this.finalFilterObject,
        limit: this.totalCount,
        isExporting: true,
      });
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting) columns.push(columnNames[i].caption);
      }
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
            headers.includes("Image")
          ) {
            data.cell.styles.minCellHeight = 10;
            data.cell.styles.minCellWidth = 10;
            data.cell.text = "";
          }
        },
        didDrawCell: (data) => {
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
      doc.save("Users.pdf");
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
            if (gridCell.column.dataField === "image" && gridCell.value) {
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
            "Users.xlsx"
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
            "Users.csv"
          );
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
    serverSideExport(e) {
      // console.log(e);
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting) {
          columns.push(columnNames[i].dataField);
        }
      }
      this.exportJobBE({
        type: e.itemData,
        headers: columns.reduce((accumulator, value) => {
          return { ...accumulator, [value]: value };
        }, {}),
        gridName: "users",
        entity_id: this.currentEntity.id,
        filterBy: this.filterExportObject,
        orderBy: this.sortExportObject,
      });
      this.dataGrid.endUpdate();
    },
    fetchTableHeaders() {
      this.onTableHeader({
        url: "/users-dxgrid-list",
        headers: usersColumns,
      });
    },
    onToggleVisible() {
      this.$bvModal.show("usersColumns");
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
      let allColumns = Array.from(
        Array(this.dataGrid.columnCount()).keys()
      ).map((index) => this.dataGrid.columnOption(index));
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
    async customLoad() {
      if (this.userEmail != "lt_techteam@visipoint.com") {
        await this.onTableHeader({
          url: "/users-dxgrid-list",
          headers: value,
          filters: "[]",
        });
        let value = JSON.parse(JSON.stringify(this.getTableHeaders));
        if (value) {
          value.pageIndex = 0;
          value.pageSize = 5;
          // value.columns.map((column)=>{
          //     if(column.name == "Status"){
          //         // console.log('column', column);
          //         if (!column.filterValues) {
          //             column.filterValues = [["Status", "contains", ['Active']]];
          //             column.filterType = "include";
          //         }
          //     }
          // });
          // const actionCol = value.columns.find(
          //   (column) => column.name == "Actions"
          // )
          // console.log('actionCol', value.columns, actionCol)
          if (value && value.columns) {
            for (let i = 0; i < value.columns.length; i++) {
              if (
                value.columns[i].dataField == "label"
              ) {
                value.columns[i].visibleIndex = 14;
              }
            }
          }
        }
        console.log("customLoad");
        return value;
      }
    },
    customSave(gridState) {
      if (this.userEmail != "lt_techteam@visipoint.com") {
        gridState.selectedRowKeys = [];
        let value = JSON.stringify(gridState);
        console.log(this.getTableHeaders);
        if (!this.getTableHeaders) {
          this.createTableHeaders({
            url: "/users-dxgrid-list",
            headers: value,
            filters: "[]",
          });
        } else if (value != JSON.stringify(this.getTableHeaders)) {
          console.log("else");
          this.updateTableHeaders({
            url: "/users-dxgrid-list",
            headers: value,
            filters: "[]",
          });
        }
        // console.log("customSave values",value != JSON.stringify(this.getTableHeaders), value, JSON.stringify(this.getTableHeaders));
      }
    },
    extractedData(type) {
      const { rowsData } = this;
      const columnNames = this.dataGrid.getVisibleColumns();
      const columns = [];
      for (let i = 0; i < columnNames.length; i++) {
        if (columnNames[i].allowExporting)
          columns.push(columnNames[i].dataField);
      }
      const columnsObject = columns.reduce((a, v) => ({ ...a, [v]: v }), {});
      console.log("columnsObject", columnsObject);
      const data = rowsData;
      console.log("extracteddata", rowsData);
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
    onEditorPreparing(e) {
      if (e.parentType == "filterRow") {
        e.editorOptions.placeholder = "Search";
      }
    },
    setUserData(data) {
      this.setData({
        type: "user_document",
        data,
      });
    },
    vaccineDocumentText(docmentVaccine, docmentPcr) {
      let docment = null;
      if (docmentVaccine) {
        docment = docmentVaccine;
      } else {
        docment = docmentPcr;
      }
      let vaccine = null;
      if (docment.status == "enabled") {
        if (docment.type == "covid_pcr") {
          vaccine =
            docment.metadata.certificateModel.tests &&
            docment.metadata.certificateModel.tests[0].testResult == "Detected"
              ? "Positive PCR"
              : "Negative PCR";
        }
        if (
          docment.type == "covid_vaccine" ||
          docment.type == "covid_recovery"
        ) {
          if (docment.is_expiry == 1) {
            vaccine = "Expired";
          } else {
            vaccine = "Vaccinated";
          }
        }
      } else {
        if (docment.status == "deleted") {
          vaccine = "Unchecked";
        } else {
          vaccine = docment.status;
        }
      }
      return vaccine;
    },
    // renderVaccineDocumentColor(type) {
    //     switch (type) {
    //     case 'Vaccinated':
    //         return 'text-primary font-weight-bold'
    //     case 'Unchecked':
    //         return 'text-secondary'
    //     case 'Expired':
    //         return 'text-warning font-weight-bold'
    //     case 'Negative PCR':
    //         return 'text-success font-weight-bold'
    //     default:
    //         return 'text-danger font-weight-bold';
    //     }
    // },

    hideModalTrigger() {
      this.setData(null);
      this.isAddModal = false;
    },
    openAddUserModal() {
      this.setData({});
      this.isAddModal = true;
    },
    importUserRedirect() {
      this.$router.push({ path: "/user/import" });
    },
    filterOnUsersTypes() {
      return Object.keys(this.$route.params).length > 0
        ? this.onSetFilterValue({ UserType: this.$route.params.id })
        : this.onSetFilterValue({});
    },
    onRowClicked() {
      return "";
    },
    filterByUserParams() {
      const {
        $route: { query },
      } = this;
      if (Object.keys(query).length > 0) {
        this.userParams.id = query.id;
        this.getUsers.map((user) => {
          if (user.id == this.userParams.id) {
            this.userParams.firstName = user.first_name;
            this.userParams.lastName = user.last_name;
            this.userParams.email = user.email;
            this.userParams.userId = user.rfid_number;
            this.userParams.rfid = user.user_id;
            this.userParams.UserType = user.user_type;
          }
        });
      }
    },
    reset() {
      this.dataGrid.clearFilter("row");
      this.dataGrid.clearFilter("header");
      this.dataGrid.clearSorting();
    },
    showColumnChooserPopup() {
      console.log("showColumnChooserPopup");
      this.dataGrid.showColumnChooser();
    },
    refreshUsersGrid(data) {
      this.fetchLabels(this.currentEntity.id).then(data => {
        this.allLabels = data.data;
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      });

      // if (data && data.role_id) {
      //   console.log(data);
      //   this.$socket.emit("pingUpdateUserRole", {
      //     entity: this.currentEntity.id,
      //     user_id: data.id,
      //     role_id: data.role_id.id,
      //   });
      // }  
      
      if (data && data == "resourceUpdated") {
        this.$bvModal.hide("permissions");
        this.dataGrid.deselectAll();
      }
      // this.$refs.archivedGridRef.refreshGrid()
    },
    resetGrid() {
      this.fetchLabels(this.currentEntity.id).then(data => {
        this.allLabels = data.data;
        this.dataGrid.refresh().then(() => {
          console.log("refreshed");
        });
      });
      this.dataGrid.deselectAll();
    },
    setUserStatus(userId) {
      if (userId) {
        this.dataGrid
          .getDataSource()
          .store()
          .push([
            {
              type: "update",
              key: userId,
              data: {
                VisiPointPassport: "Yes",
                Data: { current_entity: { passport_status: 2 } },
              },
            },
          ]);
      }
    },
    setUsersStatus(userIds) {
      userIds.map(userId => {
        this.dataGrid
          .getDataSource()
          .store()
          .push([
            {
              type: "update",
              key: userId,
              data: {
                VisiPointPassport: "Yes",
                Data: { current_entity: { passport_status: 2 } },
              },
            },
          ]);
   
      });
   },
    async showEditUserModal(data) {
      await this.setData(this.addUserBackupDataModal);
      // if(this.addUserBackupDataModal.current_entity){
      //     this.isAddModal = false;
      // }
      await this.$bvModal.show("add-edit-user");
      if (data) {
        this.cropImageData = null;
        setTimeout(() => {
          // console.log('dataaaaaaa2', data);
          this.cropImageData = data;
          // this.fetchCropImageData(data);
        }, 50);
      }
    },
    fetchBackupData(data) {
      this.addUserBackupDataModal = data;
    },
    onSelectionChanged(e) {
      this.selectedIds = e.selectedRowsData.map(row => row.id);
      this.isFoundSelection = false;
      this.selectedUsersIds = [];
      //#old-code 1
      // let massActionsAvailable = true;
      // let inviteToDashboard = false;
      // let revokeFromDashboard = false;
      // let rfidEnrollment = true;
      // this.isInviteToDashboard = false;
      // this.isRevokeFromDashboard = false;
      // this.isMassActionsAvailable = false;

      //#Refactor 1
      let inviteToDashboard = true;
      let revokeFromDashboard = true;
      let rfidEnrollment = true;
      let isNormalUser = true;
      let isOwnerUser = false;
      let isloginUser = false;
      this.hasPermissionAction = true;
      this.isAddLabel = true;
      
      if (e.selectedRowKeys && e.selectedRowKeys.length) {
        this.selectedUsers = e.selectedRowsData;
        //#old-code 2
        // this.isFoundSelection = true;
        // this.usersSelectedCounter = e.selectedRowKeys.length;
        // this.selectedUsersIds = e.selectedRowsData.map((row)=>{
        //     console.log(row)
        //     if(row.Data && row.Data.current_entity){
        //         if(row.Data.current_entity.system_user == 1){
        //             revokeFromDashboard = true;
        //         }
        //         if(row.Data.current_entity.system_user == 0 && !row.Data.current_entity.is_default_user){
        //             inviteToDashboard = true;
        //         }
        //         if(row.Data.current_entity.is_default_user && row.Data.current_entity.system_user == 0){
        //             massActionsAvailable = true;
        //         }
        //         if(row.Data.current_entity.is_default_user || row.has_rfid == "false"){
        //             rfidEnrollment = false;
        //         }
        //     }
        //     return row?.Data?.id
        // });

        // this.rfidEnrollment = rfidEnrollment;
        // if(revokeFromDashboard && !inviteToDashboard && !massActionsAvailable){
        //     this.isInviteToDashboard = false;
        //     this.isRevokeFromDashboard = true;
        //     this.isMassActionsAvailable = false;
        // }else if(!revokeFromDashboard && inviteToDashboard && !massActionsAvailable){
        //     this.isInviteToDashboard = true;
        //     this.isRevokeFromDashboard = false;
        //     this.isMassActionsAvailable = false;
        // }
        // else if(revokeFromDashboard && inviteToDashboard && !rfidEnrollment || massActionsAvailable) {
        //     this.isInviteToDashboard = false;
        //     this.isRevokeFromDashboard = false;
        //     this.isMassActionsAvailable = true;
        // }

        //#Refactor 2
        this.isFoundSelection = true;
        this.usersSelectedCounter = e.selectedRowKeys.length;
        this.selectedUsersIds = e.selectedRowsData.map((row) => {
          if (row.Data.isEntityOwner == 'true' ) isOwnerUser = true;
          if (row.Data && row.Data.current_entity) {
            if (row.Data.current_entity.is_default_user) isNormalUser = false;
            if (row.Data.current_entity.user_id == this.userDetails.user_id) isloginUser = true;
            if (
              row.Data.current_entity.is_default_user ||
              row.Data.has_rfid == "false"
            )
              rfidEnrollment = false;

            if (row.Data.current_entity.system_user == 0)
              revokeFromDashboard = false;
            else inviteToDashboard = false;

            if (!isNormalUser || isOwnerUser || isloginUser || +row.Data.current_entity.is_revoked == 1 ||
                +row.Data.current_entity.is_revoked == 2 || (+row.Data.current_entity.is_revoked == 0 &&
                !row.Data.current_entity.role_id)) this.hasPermissionAction = false;
          }
          return row?.Data?.id;
        });

        if (
          !isNormalUser || isOwnerUser || isloginUser ||
          (!rfidEnrollment && !inviteToDashboard && !revokeFromDashboard)
        ) {
          console.log('ifff');

          if((isOwnerUser || isloginUser) && rfidEnrollment){
            this.isMassActionsAvailable = false;
            this.rfidEnrollment = true;
          }else{
            this.isMassActionsAvailable = true;
            this.rfidEnrollment = false;
          }
          this.isInviteToDashboard = false;
          this.isRevokeFromDashboard = false;
          
        } else {
          console.log('elsee');
          this.isMassActionsAvailable = false;
          this.rfidEnrollment = rfidEnrollment;
          this.isInviteToDashboard = inviteToDashboard;
          this.isRevokeFromDashboard = revokeFromDashboard;
        }

console.log('isRevokeFromDashboard', this.isRevokeFromDashboard);
if (!isNormalUser) this.isAddLabel = false;
        // if(!isNormalUser || (!rfidEnrollment && !inviteToDashboard && !revokeFromDashboard))
        //     this.isMassActionsAvailable = true
        // else
        //     this.isMassActionsAvailable = false

        // this.rfidEnrollment = rfidEnrollment;
        // this.isInviteToDashboard = inviteToDashboard;
        // this.isRevokeFromDashboard = revokeFromDashboard;
      }
    },
    handleSelectAllValueChanged(e) {
      console.log("ehandleSelectAllValueChanged");
      if (!e.value) {
        // Deselect filtered-out records

        const visibleRows = this.dataGrid.getVisibleRows();
        const visibleIds = visibleRows.map(row => row.data.id);

        const deselectedIds = this.selectedIds.filter(id => !visibleIds.includes(id));
        
        deselectedIds.forEach(id => {
          this.dataGrid.deselectRows([id]);
        });

        this.selectedIds = visibleIds;
      }
    },
    showCurrentTab(value) {
      this.activeUsersTab = false;
      this.archivedUsersTab = false;
      if (value == "active") {
        this.activeUsersTab = true;
      } else if (value == "archive") {
        this.archivedUsersTab = true;
      }
    },
  },
  watch: {
    getTableHeaders(value) {
      console.log("watch", value);
    },
    getExportProgessAppearance(value) {
      value && this.$bvModal.show("exportingProgress");
    },
    getInvitationChanged(value) {
      return value && this.refreshUsersGrid();
    },
  },
  computed: {
    ...mapGetters("dailyLogbook", ["getUserTypes"]),
    ...mapGetters("users", [
      "getUsers",
      "getDocuments",
      "getDocumentSelected",
      "getInvitationChanged",
      "getUserResourceUpdated",
    ]),
    ...mapGetters("grid", [
      "getTableHeaders",
      "getTableFilters",
      "getVaccinePCRColumnAppearance",
      "getExportProgessAppearance",
    ]),
    ...mapGetters("authfack", ["currentEntity", "userDetails"]),
    // rowsData() {
    //     let entity = this.currentEntity;
    //     return this.getUsers && this.getUsers.length > 0
    //     ? this.getUsers.map((user) => {
    //         let imageProfile = user.image;
    //         if (imageProfile !== null) {
    //             imageProfile = imageProfile.replace("entity_id", entity.id);
    //         }
    //         return {
    //             Image: imageProfile,
    //             FirstName: (user.first_name && user.first_name.length) ? user.first_name : '-',
    //             LastName: (user.last_name && user.last_name.length) ? user.last_name : '-',
    //             UserType: user.current_entity && user.current_entity.user_type ? user.current_entity.user_type.name : '-',
    //             ID: user.user_id && user.user_id.length ? user.user_id : '-',
    //             Email: (user.email && user.email.length) ? user.email : '-',
    //             SystemUser: user.system_user == 0 ? "No" : "Yes",
    //             Status: user.is_active == 1 ? "Active" : "Deactivated",
    //             VaccineDocument: (user.id == entity.id) ? "" : (user.last_document_vaccine ||user.last_document_pcr) ? this.vaccineDocumentText(user.last_document_vaccine,user.last_document_pcr) : 'Unchecked',
    //             RFID: user.rfid_number ? user.rfid_number : '-',
    //             PhoneNumber: user.phone ? user.phone :'-',
    //             Data: user,
    //             UniqueId: user.id,
    //             FullName: user.fullName && user.fullName.length ? user.fullName : '-',
    //             LastVaccine: user.last_document_vaccine ? user.last_document_vaccine : user.last_document_pcr,
    //             is_default_user: !!user.is_default_user,
    //             VehicleRegistration : user.vehicle_registration ? user.vehicle_registration : '-',
    //             CompanyName : user.company_name ? user.company_name : '-',
    //         };
    //     }) : [];
    // },
    dataGrid() {
      return this.$refs[this.dataGridRefName].instance;
    },
    userEmail() {
      return this.userDetails && this.userDetails.email;
    },
    getUsersURL() {
      return Object.keys(this.$route.params).length > 0
        ? this.$route.fullPath
        : "/users";
    },
  },
  mounted() {
    window.addEventListener("unload", this.resetFilterValues());
    this.fetchTableHeaders();
    this.filterOnUsersTypes();
    this.userParams.id && this.onSetFilterValue({ id: this.userParams.id });
    // setTimeout(() => {
    //     // call users after 0.5 sec to clear filter values on refresh
    //     this.getAll()
    // }, 400);
  },
  async beforeMount() {
    // this.filterByUserParams();
    await this.fetchDocuments();
    await this.checkVaccinePCRColumnAppearance();
    await this.resetLoading();
    this.userTypeHeaderFilter = [];
      this.fetchUserTypes().then((data) => {
        data.data.map((userType) => {
          this.userTypeHeaderFilter.push({
            text: userType.name,
            value: ["UserType", "contains", [userType.id]],
          });
        });
      });
    // this.fetchSites();
    await this.fetchUserRoles().then((data) => {
      for (let i = 0; i < data.data.length; i++) {
        this.systemUserHeaderFilter.push({
          text: data.data[i].name,
          value: ["SystemUser", "contains", [data.data[i].id]],
        });
      }
    });
    await this.fetchLabels(this.currentEntity.id).then(data => {
      console.log('fetchlabels', data);
      this.allLabels = data.data;
    });
  },
  destroyed() {
    this.resetTableHeaders();
    this.resetFilterValues();
    this.onResetModal();
    this.resetUsersData();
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

    // this.getUserTypes.map((userType) => {
    //   this.userTypeHeaderFilter.push({
    //     text: userType.name,
    //     value: ["UserType", "contains", [userType.id]],
    //   });
    // });

    // console.log("socket connected: ", this.$socket.connected);
    // this.$socket.emit("message", "Socket Works From usersGrid!!!");
    // this.$socket.emit("join", { entity : this.currentEntity.id });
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
  //     },
  //     welcome(data) {
  //         console.log("welcome", data);
  //     },
  //     pongUpdateUserRole(data) {
  //         console.log("pongUpdateUserRoleeeeee", data);
  //         if(data.data && data.data.user_id == this.userDetails.user_id && data.data.role_id != this.userDetails.role_id ){
  //             this.updateUserRoleAfterChange({
  //                 params : {
  //                     entity_id : data.data.entity,
  //                     user_id : data.data.user_id,
  //                 }
  //             }).then((data)=>{
  //                 console.log('ressss',data);
  //                 this.dataGrid.refresh().then(function () {
  //                     console.log("refreshed");
  //                 });
  //                 this.$bvModal.show("changeRoleByDiffAdminModal");
  //             })

  //         }
  //     },
  // },
};
</script>

<style lang="scss" scoped>
button.btn.d-flex.align-items-center.justify-content-center.text-center.session-btn.btn-primary.btn-sm.rounded-pill {
  margin-left: 45px;
  height: 27px;
  width: 127px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 19px;
  text-align: center;
  color: #ffffff;
}

p {
  font-size: 12px;
  color: #b9b7b7;
}

img {
  height: 41px;
  width: 41px;
}

.users-list-table {
  tbody {
    color: #495057;
  }
}

.white-bg-secc {
  background-color: white;
  padding-left: 0px;
  padding-top: 35px;
  border-radius: 8px !important;
}

.in-color {
  color: #34c38f;
}
.out-color {
  color: #f46a6a;
}

.main-grid-buttons {
  // padding-top: 38px;
  .grid-buttons {
    width: auto;
    height: 76px;
    background: #ffffff;
    padding-bottom: 15px;
    border-radius: 8px 8px 0px 0px;
    display: flex;
    align-items: end;
    .grid-buttons-contanier {
      padding-left: 38px;
      button.active-users-view,
      button.archived-users-view {
        width: 125px;
        height: 27px;
        background: #103f5e;
        border-radius: 13.5px;
        border: none;
        font-family: "Lato";
        font-style: normal;
        font-weight: 500;
        font-size: 16px;
        line-height: 19px;
        text-align: center;
        color: #ffffff;
      }
      button.active-users-view {
        margin-right: 27px;
      }
      // button.archived-users-view{
      //     &:disabled{
      //         background: #C7C7C7;
      //     }
      // }
    }
  }

  .seperator-main-grid-buttons {
    height: 23px;
    background: #ffffff;
    display: flex;
    align-items: end;
    justify-content: center;
    margin-bottom: 24px;

    .seperator-line {
      width: 92%;
      height: 1px;
      background: #000000;
      opacity: 0.08;
    }
  }
}
</style>
    
<style lang="scss">
div#revoke-from-dashboard___BV_modal_content_ {
  background: #ffffff;
  border-radius: 26px;
  width: 579px;
  margin-top: 150px;
  div#revoke-from-dashboard___BV_modal_body_ {
    .massaction-confirm-modal .confirm-modal-body {
      width: 469px !important;
      line-height: 188% !important;
    }
  }
}
div#activeUsersListGridContainer {
  min-height: 500px !important;
  ul.dropdown-menu.show {
    align-items: center !important;
    background: #ffffff !important;
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
    border-radius: 6px !important;
    text-align: center !important;
    max-width: 195px !important;
    max-height: 179px !important;
    margin-top: 6px !important;
    overflow-y: scroll;
  }
  button.dropdown-item {
    margin: auto !important;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 19px !important;
    text-align: center !important;
    color: #787878 !important;
    padding-right: 22px !important;
  }
  .dropdown-menu.show::-webkit-scrollbar {
    width: 9px;
  }
  .dropdown-menu.show::-webkit-scrollbar-track {
    background: #ededed;
    height: 129px;
    border-radius: 8.5px;
    -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
  }
  .dropdown-menu.show::-webkit-scrollbar-thumb {
    background: #666666;
    border-radius: 8.5px;
    height: 82px;
  }
  .dx-editor-cell .dx-texteditor .dx-texteditor-input {
    height: 48px !important;
    line-height: 17px !important;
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
  }
  .dx-datagrid {
    padding-bottom: 55px !important;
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
  .custom-line {
    width: 1px;
    height: 27px;
    opacity: 0.08;
    //   margin-left:34px;
    background: #000000;
    opacity: 0.08;
    position: absolute;
    // left: 69%;
    // top: 10px;
  }
  .clear-CustomColums {
    height: 27px;
    margin-left: 26px !important;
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
  .dx-dropdownbutton {
    margin-right: 20px;
  }
  .dx-datagrid .dx-row > td {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px !important;
    line-height: 19px !important;
  }
  .dx-datagrid-rowsview .dx-row {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;

    color: #495057;
  }
  .dx-datagrid-headers {
    border-bottom: 0px solid #e0e0e0;
  }
  .dx-datagrid-headers .dx-datagrid-table .dx-row > td {
    font-family: "Lato" !important;
    font-style: normal;
    font-weight: 400 !important;
    font-size: 14px !important;
    line-height: 17px !important;
    color: #939393 !important;
  }
  .dx-toolbar .dx-toolbar-items-container {
    height: 56px;
    overflow: visible;
    margin-bottom: 10px;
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
    margin: 0 7px;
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
    height: 27px;
    max-height: 27px;
  }
  .v-line {
    width: 1px;
    height: 30px;
    margin: 0 16px;
    opacity: 0.08;
    background-color: #000000;
  }
  .toolbar-users-counter {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 17px;
    letter-spacing: 0em;
    color: #939393de;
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
}

h5.modal-title {
  width: 100%;
  text-align: center;
  font-size: 19px;
  font-weight: 700;
}

.add-user-icon {
  font-size: 1.5rem;
  color: #103f5e;
  transition: 0.3s;
  cursor: pointer;
  &:hover {
    color: #34c38f;
  }
}
//     .seprator-line{
//         height:5px;
//         width:100px;
// background: red;
//     }
.users-white-bg-sec {
  background-color: white;
  padding-left: 0px;
  // padding-top: 38px;
  border-radius: 8px !important;
}

.toolbar-mass-actions-note {
  margin-left: 28px;
  font-family: "Lato" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 14px !important;
  line-height: 17px !important;
  color: rgba(147, 147, 147, 0.87);
}

button.btn.d-flex.align-items-center.justify-content-center.text-center.top-users-btn.btn-primary.btn-sm.rounded-pill {
  margin-left: 48px;
  height: 27px;
  width: 127px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  color: #ffffff;
}

[aria-label="Column RFID"] {
  .dx-sort.dx-sort-up,
  .dx-sort.dx-sort-down {
    display: none !important;
  }
}
.diabledBtnTab {
  background: #c7c7c7 !important;
}

[aria-label="Column Document - Vaccine/PCR"],
[aria-label="Column Dashboard Access"] {
  .dx-sort.dx-sort-up,
  .dx-sort.dx-sort-down {
    display: none !important;
  }
}
</style>