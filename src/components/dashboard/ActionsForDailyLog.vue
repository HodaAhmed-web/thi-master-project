<template>
  <div>
    <!-- Add Visit Notes -->
    <b-modal
      :id="'visitNotes' + dailyLogData.visit_id"
      class="popover-modal"
      hide-header
      hide-footer
      no-close-on-esc
      :ref="'visitNotes' + dailyLogData.visit_id"
    >
      <slot name="modal-header">
        <div
          class="modal-header flex-row"
          style="padding-left: 0; padding-top: 0"
        >
          <h4 class="modal-title">
            <slot name="modal-title"> Visit Notes </slot>
          </h4>
        </div>
      </slot>
      <div class="d-block text-center mb-4" style="padding-left: 0">
        <b-form-textarea
          id="myTextarea"
          :value="visitNotesCopy"
          @keyup="visitNotesChanged($event)"
          class="form-control visitNotesText"
          rows="5"
          placeholder="Notes"
          maxlength="255"
        ></b-form-textarea>
      </div>
      <!-- <hr class="mt-1" /> -->
      <div class="action-btns">
        <b-button
          variant="primary"
          type="button"
          pill
          :disabled="isDisabled"
          class="text-center mt-2 px-5 mr-2"
          @click="addVisitNotes"
        >
          <span>Save</span>
        </b-button>

        <b-button
          variant="outline-danger"
          type="button"
          pill
          class="text-center mt-2 px-5"
          @click="$bvModal.hide('visitNotes' + dailyLogData.visit_id)"
        >
          <span>Cancel</span>
        </b-button>
      </div>
    </b-modal>

    <!-- Fill in Compliance & Manage Visit -->
    <b-modal
      :id="'compFillIn_modal' + dailyLogData.visit_id"
      scrollable
      hide-header
      hide-footer
      no-close-on-esc
      @show="showCompModal"
      @hidden="hideCompModal"
      :ref="'compFillIn_modal' + dailyLogData.visit_id"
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
              @click="hideModal('compFillIn_modal' + dailyLogData.visit_id)"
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

    <!-- Edit Or Delete Visit -->
    <b-modal
      :id="'edit_delete_visit_modal' + dailyLogData.visit_id"
      scrollable
      hide-header
      hide-footer
      size="md"
      no-close-on-esc
      :ref="'edit_delete_visit_modal' + dailyLogData.visit_id"
    >
      <div class="modal-topheader">
        <div class="modal-toptitle">
          <p class="modal-title">
            {{ isEditVisit ? "Edit" : "Delete" }} Expected Visit
          </p>
        </div>
      </div>

      <div style="margin-bottom: 29px" v-if="isEditVisit">
        <div class="date-piker-wrapper">
          <div class="date-time-wrappers date-p">
            <date-picker
              id="visit_date"
              class="pre-reg-datepicker"
              :class="dateValidation ? 'is-invalid' : ''"
              :first-day-of-week="1"
              lang="en"
              v-model="dateValue"
              placeholder="Visit Date"
              value-type="date"
              format="DD/MM/YYYY"
              :disabledDate="disableDateBeforeCurrent"
              @change="handleTimeChange"
            >
              <i slot="icon-calendar" v-if="!dateValue">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                    fill="#787878"
                  />
                </svg>
              </i>
              <i slot="icon-calendar" v-if="dateValue">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.666626 14.8327C0.666626 16.2493 1.74996 17.3327 3.16663 17.3327H14.8333C16.25 17.3327 17.3333 16.2493 17.3333 14.8327V8.16602H0.666626V14.8327ZM14.8333 2.33268H13.1666V1.49935C13.1666 0.999349 12.8333 0.666016 12.3333 0.666016C11.8333 0.666016 11.5 0.999349 11.5 1.49935V2.33268H6.49996V1.49935C6.49996 0.999349 6.16663 0.666016 5.66663 0.666016C5.16663 0.666016 4.83329 0.999349 4.83329 1.49935V2.33268H3.16663C1.74996 2.33268 0.666626 3.41602 0.666626 4.83268V6.49935H17.3333V4.83268C17.3333 3.41602 16.25 2.33268 14.8333 2.33268Z"
                    fill="#103F5E"
                  />
                </svg>
              </i>
            </date-picker>
          </div>
          <div class="date-time-wrappers">
            <date-picker
              id="visit_time"
              class="pre-reg-datepicker"
              :class="timeValidation ? 'is-invalid' : ''"
              :use12h="true"
              :show-second="false"
              format="hh:mm A"
              lang="en"
              v-model="timeValue"
              value-type="date"
              type="time"
              :open.sync="open"
              placeholder="Visit Time"
              @change="handleTimeChange"
              :disabled="!dateValue && !timeValue"
              :disabledTime="disableTimeBeforeCurrent"
              :hour-options="availableHours"
              :minute-options="availableMinuts"
            >
              <i slot="icon-calendar" v-if="!timeValue">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 19 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.5 0.75C4.6875 0.75 0.75 4.6875 0.75 9.5C0.75 14.3125 4.6875 18.25 9.5 18.25C14.3125 18.25 18.25 14.3125 18.25 9.5C18.25 4.6875 14.3125 0.75 9.5 0.75ZM12.5625 11.25C12.3 11.6875 11.775 11.775 11.3375 11.6L9.0625 10.2875C8.8 10.1125 8.625 9.85 8.625 9.5V5.125C8.625 4.6 8.975 4.25 9.5 4.25C10.025 4.25 10.375 4.6 10.375 5.125V8.975L12.2125 10.025C12.65 10.2875 12.7375 10.8125 12.5625 11.25Z"
                    fill="#787878"
                  />
                </svg>
              </i>
              <i slot="icon-calendar" v-if="timeValue">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 19 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.5 0.75C4.6875 0.75 0.75 4.6875 0.75 9.5C0.75 14.3125 4.6875 18.25 9.5 18.25C14.3125 18.25 18.25 14.3125 18.25 9.5C18.25 4.6875 14.3125 0.75 9.5 0.75ZM12.5625 11.25C12.3 11.6875 11.775 11.775 11.3375 11.6L9.0625 10.2875C8.8 10.1125 8.625 9.85 8.625 9.5V5.125C8.625 4.6 8.975 4.25 9.5 4.25C10.025 4.25 10.375 4.6 10.375 5.125V8.975L12.2125 10.025C12.65 10.2875 12.7375 10.8125 12.5625 11.25Z"
                    fill="#103F5E"
                  />
                </svg>
              </i>
            </date-picker>
          </div>
        </div>
        <p class="timezone-msg">
          <span style="font-weight: 700">Note:</span> Selected visit time is set
          to ({{ preRegTimeZone }}) time zone.
        </p>
        <p v-if="timeValidation && dateValidation" class="time-error">
          Visit Date and time can’t be before now.
        </p>
        <p v-else-if="timeValidation" class="time-error">
          Visit time can’t be before now.
        </p>
        <p v-else-if="dateValidation" class="time-error">
          Visit date can’t be before today.
        </p>
      </div>

      <div class="visit-permission" v-else>
        <p class="normal-txt">
          Are you sure you want to
          <strong class="strong-txt">“Delete”</strong> the expected visit of
          {{ fullName }}?
        </p>
        <span class="normal-txt">If yes, please specify the reason.</span>
      </div>

      <div>
        <b-form-group>
          <b-form-textarea
            id="notes"
            class="form-control visitNotesText"
            @keyup="editVisitNotesChanged($event)"
            type="text"
            placeholder="Reason"
            rows="3"
            no-resize
            maxlength="255"
          ></b-form-textarea>
        </b-form-group>
        <hr
          class="question-divider"
          style="margin: 29px auto 0px auto; width: 415px"
        />
      </div>

      <div v-if="isEditVisit" class="actions-btns">
        <b-button
          @click="editVisit()"
          variant="primary"
          type="button"
          pill
          class="text-center"
          :disabled="!checkValidation || isLoading"
        >
          <i
            v-if="isLoading"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          <span>Save</span>
        </b-button>

        <b-button
          @click="hideModal('edit_delete_visit_modal' + dailyLogData.visit_id)"
          variant="outline-danger"
          type="button"
          pill
          class="text-center"
          :disabled="isLoading"
        >
          <i
            v-if="isLoading"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          <span>Cancel</span>
        </b-button>
      </div>

      <div v-else class="actions-btns">
        <b-button
          variant="primary"
          type="button"
          pill
          class="text-center"
          :disabled="isLoading"
          @click="hideModal('edit_delete_visit_modal' + dailyLogData.visit_id)"
        >
          <span>Cancel</span>
        </b-button>

        <b-button
          variant="outline-danger"
          type="button"
          pill
          class="text-center"
          :disabled="!changeVisitReason || isLoading"
          @click="editVisit()"
        >
          <i
            v-if="isLoading"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          <span>Delete</span>
        </b-button>
      </div>
    </b-modal>

    <DxDropDownButton
      :items="items"
      :drop-down-options="{ width: 141.41, maxHeight: 179 }"
      :scrollable="true"
      :text="'Select Actions'"
      id="daily-select"
      class="selectActionsDailyLog"
      itemTemplate="actionsTemp"
      :disabled="isSelectionModeEnabled"
    >
      <template #actionsTemp="{ data }">
        <div
          :class="{
            'dashboard-actions-seperator':
              data.text !=
              items.filter((item) => item.visible)[
                items.filter((item) => item.visible).length - 1
              ].text,
          }"
          class="dropdown-wrapper"
          title=""
          @click="
            data.id == 'addVisitNotes'
              ? openVisitNotes(
                  dailyLogData.visit_id,
                  dailyLogData.originalVisitNotes
                )
              : data.id == 'editVisit' || data.id == 'deleteVisit'
              ? editDeleteVisit(dailyLogData, data.id == 'editVisit' ? 1 : 0)
              : data.id == 'fillInComp'
              ? openCompModal(dailyLogData, false)
              : ''
          "
        >
          <div
            class="dropdown-items"
            :class="{ 'red-remove': data.id == 'deleteVisit' }"
            title=""
          >
            {{ data.text }}
          </div>
          <!-- <hr
            v-if="data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text"
            role="separator"
            aria-orientation="horizontal"
            class="dropdown-divider"
          /> -->
        </div>
      </template>
    </DxDropDownButton>
  </div>
</template>

<script>
import moment from "moment";
import { mapActions, mapGetters } from "vuex";

// import Layout from "@/router/layouts/main";
import DxDropDownButton from "devextreme-vue/drop-down-button";
import ComplianceFillIn from "@/components/dashboard/complianceFillIn";

export default {
  components: {
    // Layout,
    DxDropDownButton,
    ComplianceFillIn,
  },
  props: ["dailyLogData","isSelectionModeEnabled"],
  data() {
    return {
      modalLoading: null,
      items: [],
      open: false,
      changeVisitReason: "",
      isLoading: false,
      visitModalTitle: "",
      visitData: null,
      isEditVisit: null,
      manageVisit: null,
      fullName: "",
      dateValue: null,
      timeValue: null,
      offset: null,
      daysDiff: null,
      preRegTimeZone: null,
      dateValidation: false,
      timeValidation: false,
      checkValidation: false,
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
      visitNotesCopy: "",
      isDisabled: false,
    };
  },

  computed: {
    ...mapGetters("preRegistration", [
      "getVisitApproved",
      "getVisitRejected",
      "getApproveVisit",
      "getRejectVisit",
    ]),

    availableHours: function () {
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

    availableMinuts: function () {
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

  beforeMount() {
    this.items = [];
    // console.log("data", this.dailyLogData);

    this.items.push(
      { text: "Add Visit Notes", id: "addVisitNotes", visible: true },
      {
        text: "Fill in Compliance",
        id: "fillInComp",
        visible: this.dailyLogData.scan_data_type.id != 5 && this.showFillInComp(this.dailyLogData),
      },
      {
        text: "Edit Expected Visit",
        id: "editVisit",
        visible:
          this.dailyLogData.scan_data_type.id == 6 &&
          this.dailyLogData.scans.find((item) => item.scan_data_type.id == 6),
      },
      {
        text: "Delete Expected Visit",
        id: "deleteVisit",
        visible:
          this.dailyLogData.scan_data_type.id == 6 &&
          this.dailyLogData.scans.find((item) => item.scan_data_type.id == 6),
      }
    );
  },

  watch: {
    getRejectVisit(value) {
      if (value) {
        this.visitModalTitle = "Reject Visit Request";
      } else {
        this.visitModalTitle = this.manageVisit
          ? "Manage Visit"
          : "Fill in Compliance";
      }
    },
  },

  methods: {
    ...mapActions("preRegistration", [
      "setVisitApproved",
      "setVisitRejected",
      "setApproveVisit",
      "setRejectVisit",
      "editExpectedVisit",
      "deleteExpectedVisit",
    ]),
    ...mapActions("compliance", [
      "fetchUserCompliance",
      "selectComplianceCreated",
      "setModalClosed",
    ]),
    ...mapActions("sites", ["fetchAreaDocument"]),

    hideModal(id) {
      this.$bvModal.hide(id);
    },

    showCompModal() {
      this.setModalClosed(false);
    },

    hideCompModal() {
      this.setModalClosed(true);
    },

    showFillInComp(data) {
      const expectedVisit = data.scans.find(
        (item) => item.scan_data_type.id == 6
      );
      // data.scan_data_type.id == 6;
      // console.log("expectedVisit", expectedVisit, data);
      if (
        expectedVisit &&
        (data.user_type?.pre_registration_method == "REGISTRATION_ALLOWED" ||
          data.user_type?.pre_registration_method == "PRE_REGISTERED_ONLY")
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
      return false;
    },

    openCompModal(data, manageVisit) {
      this.modalLoading = true;
      this.$bvModal.show("compFillIn_modal" + data.visit_id);
      this.$emit("onSetVisitData", this.dailyLogData);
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
        data.user_type?.pre_registration_method ==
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
      this.$bvModal.show("visitNotes" + visit_id);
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

    addVisitNotes() {
      // console.log(this.visit_id, this.visitNotes, this.visitNotesCopy);
      if (!this.visitNotes) return;
      this.$store.dispatch("dailyLogbook/addVisitNotes", {
        visit_id: this.visit_id,
        notes: this.visitNotes,
      });
      this.$bvModal.hide("visitNotes" + this.visit_id);
    },

    editDeleteVisit(data, isEdit) {
      //   console.log("edit visit", data, isEdit);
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

      //   console.log("date0", this.dateValue, this.timeValue);

      setTimeout(() => {
        this.$bvModal.show("edit_delete_visit_modal" + data.visit_id);
      }, 500);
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
            this.$bvModal.hide(
              "edit_delete_visit_modal" + this.visitData.visit_id
            );
            this.isLoading = false;
            this.changeVisitReason = "";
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
            this.$bvModal.hide(
              "edit_delete_visit_modal" + this.visitData.visit_id
            );
            this.isLoading = false;
            this.changeVisitReason = "";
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
  },
};
</script>
<style lang="scss" scoped>
button.custom-signinout {
  margin-left: 10px !important;
}
</style>
<style lang="scss">
div[id*="compFillIn_modal"] {
  min-width: 491px !important;
  box-shadow: 0px 1px 40px 3px rgba(0, 0, 0, 0.05);
  border-radius: 26px;
  div[class*="modal-content"]{
    z-index:1001;
  }
}
.visitNotesText {
  left: 32.99%;
  right: 33.12%;
  top: 42.67%;
  bottom: 43.56%;
  background-color: #f2f2f2 !important;
  border-color: #f2f2f2 !important;
  border-radius: 4px !important;
}
h4 {
  left: 33.01% !important;
  right: 61.09% !important;
  top: 36.11% !important;
  bottom: 61.67% !important;
  font-family: "Lato" !important;
  font-style: normal !important;
  font-weight: 700 !important;
  font-size: 1rem !important;
  line-height: 20px !important;
  color: #495057 !important;
}
.timezone-msg {
  font-family: "Lato";
  font-style: normal;
  font-size: 12px;
  line-height: 17px;
  text-align: left;
  letter-spacing: 0.25px;
  color: #939393;
  opacity: 0.8;
  margin-top: 16px;
  margin-left: 40px;
  margin-bottom: 0px !important;
}
.is-invalid {
  border: 1.5px solid #f46a6a;
  border-radius: 4px;
}
.date-time-lable {
  font-weight: 700;
  font-size: 14px;
  line-height: 17px;
  letter-spacing: 0.25px;
  color: #787878;
  text-align: left;
  margin-bottom: 31px;
  padding-left: 53px;
}
.date-piker-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}
.time-error {
  font-size: 14px;
  font-weight: 500;
  line-height: 19px;
  letter-spacing: 0.25px;
  text-align: center;
  color: #f46a6a;
  margin-top: 20px;
}
.date-p {
  margin-right: 15px;
}
.date-time-wrappers {
  width: 200px !important;
  height: 55px !important;

  .selected-date-lable {
    margin-bottom: -3px;
    text-align: left;
    background-color: #f2f2f2;
    padding-top: 8px;
    padding-left: 12px;
    font-size: 10px;
    font-weight: 700;
    color: #103f5e;
  }
  .invaled-top-half {
    border: 1.5px solid #f46a6a;
    border-bottom: none;
    border-radius: 4px 4px 0 0;
  }
}
.strong-txt {
  color: #939393;
}
.dashboard-actions-seperator {
  border-bottom: 1px solid #e0e0e0 !important;
}
.visit-permission {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 38px;
  text-align: center;
  width: 380px !important;
  color: #787878;
  margin: 0px auto 36px auto;
  p {
    margin: 0px !important;
    padding: 0px !important;
  }
}
.actions-btns {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 33px;
  button.btn.text-center.btn-primary.rounded-pill {
    width: 112px;
    height: 33px;
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    span {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
      color: #ffffff;
    }
  }
  button.btn.text-center.btn-outline-danger.rounded-pill {
    width: 111px;
    height: 33px;
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 15px;
    span {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
      // color: #f46a6a;
      :hover {
        background: #f46a6a !important;
        color: #ffffff !important;
      }
    }
  }
  // button.btn.text-center.btn-outline-danger.rounded-pill:hover span {

  // }
}
div[id*="edit_delete_visit_modal"] {
  div[id*="___BV_modal_content_"] {
    div[id*="___BV_modal_body_"] {
      padding: 0px !important;
      p.modal-title {
        font-family: "Lato";
        font-style: normal;
        font-weight: 700;
        font-size: 17px;
        line-height: 20px;
        color: #000000;
        margin-left: 45px;
        text-align: left;
        margin-bottom: 44px;
        margin-top: 41px;
      }
      .normal-txt {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 20px;
        line-height: 38px;
        text-align: center;
        margin-bottom: 36px;
        color: #787878;
      }
      p.time-error {
        font-family: "Lato";
        font-style: normal;
        font-weight: 500;
        font-size: 14px;
        line-height: 19px;
        /* identical to box height, or 136% */

        text-align: center;
        letter-spacing: 0.25px;
        margin-top: 18px;
        margin-bottom: 18px;
        color: #f46a6a;
        // .pre-reg-datepicker .mx-input{
        //   border:solid red 1px!important;
        // }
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
      .actions-btns {
        margin-bottom: 21px !important;
      }
    }
  }
}
.selectActionsDailyLog {
  .dx-button-text {
    font-family: Lato;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    // color: #fff;
    margin-left: -13px;
  }
  .dx-overlay-content.dx-popup-normal.dx-resizable.dx-popup-flex-height {
    align-items: center !important;
    background: #ffffff !important;
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
    border-radius: 6px !important;
    text-align: center !important;
    min-width: 142px !important;
    max-height: 179px !important;
    margin-top: 6px !important;
    overflow-y: hidden !important;
  }
  .dx-button-mode-outlined.dx-state-disabled .dx-button-text {
    color:#ffffff;
  }
}

.dropdown-wrapper {
  padding: 0;

  .dropdown-items {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px !important;
    // line-height: 19px;
    text-align: center;
    line-height: 19px !important;
    color: #787878 !important;
    // padding-right: 24px !important;
    margin: 12px auto !important;
    max-width: 142px !important;
    white-space: normal !important;
    padding: 1px 5px 1px 5px !important;
    // white-space: break-spaces;
  }

  .red-remove {
    color: #f46a6a !important;
    // padding-bottom: 10px !important;
  }
}

.selectActionsDailyLog.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
  color: #fff !important;
  background-color: #103f5e !important;
  border-color: #103f5e !important;
  width: 141.41px !important;
  height: 27px !important;
  border-radius: 4px;
}
.dx-scrollable-scroll.dx-state-invisible,
.dx-scrollable-scroll-content {
  background: #666666 !important;
  border-radius: 8.5px !important;
  // height: 30%!important;
}
.dx-scrollable-scrollbar.dx-widget.dx-scrollbar-vertical.dx-scrollbar-hoverable {
  background: #ededed !important;
  // height: 100%!important;
  border-radius: 8.5px !important;
  box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3) !important;
}
// .dx-overlay-content.dx-popup-normal.dx-resizable.dx-popup-flex-height {
//   align-items: center !important;
//   background: #ffffff !important;
//   box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
//   border-radius: 6px !important;
//   text-align: center !important;
//   min-width: 142px !important;
//   max-height: 179px !important;
//   margin-top: 6px !important;
//   overflow-y: scroll;
// }
</style>