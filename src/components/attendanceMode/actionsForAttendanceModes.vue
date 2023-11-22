<template>
  <div>
    <!-- Delete Reason or Mode -->
    <b-modal
      :id="'delete_reason_mode_modal' + rowData.id"
      scrollable
      hide-header
      hide-footer
      size="lg"
      no-close-on-esc
      :ref="'delete_reason_mode_modal' + rowData.id"
    >
      <div class="modal-topheader">
        <div class="modal-toptitle">
          <p class="modal-title">
            Delete {{ row == "reason" ? "Reason" : "Attendance Mode" }}
          </p>
        </div>
      </div>

      <div class="mode-permission">
        <p class="normal-txt">
          Are you sure you want to
          <strong class="strong-txt">“Delete”</strong> this
          {{ row == "reason" ? "reason" : "attendance mode" }}?
        </p>
        <span class="normal-txt-two" v-if="row == 'mode'"
          >By deleting this mode, all the related reasons will be deleted.</span
        >
      </div>

      <div>
        <hr class="question-divider" style="margin: 29px auto 0px auto; width: 415px" />
      </div>

      <div class="mode-actions-btns">
        <b-button
          variant="primary"
          type="button"
          pill
          class="text-center"
          :disabled="isLoading"
          @click="hideModal('delete_reason_mode_modal' + rowData.id)"
        >
          <span>Cancel</span>
        </b-button>

        <b-button
          variant="outline-danger"
          type="button"
          pill
          class="text-center"
          :disabled="isLoading"
          @click="deleteReasonOrMode()"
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
      id="mode-select"
      class="selectActionsMode"
      itemTemplate="actionsTemp"
    >
      <template #actionsTemp="{ data }">
        <div
        :class="{ 'reason-actions-seperator' : data.type == 'reason' && data.text != items.filter((item) => item.visible)[items.filter((item) => item.visible).length - 1].text,
          'mode-actions-seperator' : data.type == 'mode' && data.text != items.filter((item) => item.visible)[items.filter((item) => item.visible).length - 1].text,}"
          class="dropdown-wrapper"
          title=""
          v-b-modal="data.modalId ? data.modalId : null"
          @click="!data.modalId ? redirectTo(data) : ''"
        >
          <div class="dropdown-items" :class="{ 'red-remove': data.id == 'deleteMode' || data.id == 'deleteReason' }" title="">
            {{ data.text }}
          </div>
        </div>
      </template>
    </DxDropDownButton>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import DxDropDownButton from "devextreme-vue/drop-down-button";

export default {
  components: {
    DxDropDownButton,
  },
  props: ["row", "rowData"],
  data() {
    return {
      items: [],
      isLoading: false,
    };
  },

  computed: {
    ...mapGetters("attendanceMode", ["getAttendanceModes"]),
  },

  beforeMount() {
    this.items =
      this.row == "mode"
        ? [ {
              text: "Edit Mode",
              id: "editMode",
              visible: true,
              type : 'reason'
            },
            {
              text: "Delete Mode",
              id: "deleteMode",
              modalId: "delete_reason_mode_modal" + this.rowData.id,
              visible: !this.rowData.has_flow,
              type : 'mode'
            },
            {
              text: "Add Reason",
              id: "addReason",
              visible: !this.rowData.are_attendance_codes_used,
              type : 'reason'
            },
          ]
        : [
            { text: "Edit Reason", id: "editReason", visible: true, type :'reason' },
            {
              text: "Delete Reason",
              id: "deleteReason",
              modalId: "delete_reason_mode_modal" + this.rowData.id,
              visible: true,
              type :'reason'
            },
          ];
  },

  watch: {},

  methods: {
    ...mapActions("attendanceMode", ["deleteModeOrReason"]),

    redirectTo(data) {
      if (data.id == "editReason") {
        this.$router.push({
          path: "/add-reason",
          query: {
            id: this.rowData.id,
            attendance_mode_id: this.rowData.mod_Parent_ID,
            reason_name: this.rowData.name,
            presented: this.rowData.presented,
            reason_type: this.rowData.type,
            duration: this.rowData.duration == "-" ? null : this.rowData.duration,
            from_time: this.rowData.from_time,
            to_time: this.rowData.to_time,
            attendance_codes: JSON.stringify(this.rowData.attendance_codes),
          },
        });
      }else if(data.id == "editMode"){
        this.$router.push({
          path: "/add-Attendance-Mode",
          query : {
            id: this.rowData.id,
            name: this.rowData.name,
            integration_name: this.rowData.integration_name,
            working_days: JSON.stringify(this.rowData.working_days),
            from_time: this.rowData.from_time,
            to_time: this.rowData.to_time,
            integration_id: this.rowData.integration_id,
            attendance_codes : JSON.stringify(this.rowData.attendance_codes),
            settings : JSON.stringify(this.rowData.settings),
            has_reasons : this.rowData.has_reasons,
          }
        });
      } else {
        this.$router.push({
          path: "/add-reason",
          query: {
            attendance_mode_id: this.rowData.id,
          }
        });
      }
    },

    getAttendanceModeId(reasonId) {
      // console.log("attt", this.getAttendanceModes);
      let modeIndex;
      this.getAttendanceModes.map((mode, i) => {
        const reason = mode.reasons.find((reason) => reason.id == reasonId);
        if (reason) modeIndex = i;
      });
      // console.log("modeIndex", modeIndex);
      if (modeIndex) return this.getAttendanceModes[modeIndex].id;
    },

    hideModal(id) {
      this.$bvModal.hide(id);
    },

    deleteReasonOrMode() {
      this.isLoading = true;
      console.log("delete", this.row, this.rowData.id);
      const row = this.row == "reason" ? "reason" : "attendance_mode";
      this.deleteModeOrReason({ row, id: this.rowData.id })
      .then( async () => {
        this.isLoading = false;
        await this.$emit('refreshAfterDelete', this.rowData.id);
        await this.$bvModal.hide("delete_reason_mode_modal" + this.rowData.id);
      })
      .catch(() => {
        this.isLoading = false;
      });
    },
  },
};
</script>

<style lang="scss">
.strong-txt {
  color: #939393;
}
.reason-actions-seperator {
  border-bottom: 1px solid #e0e0e0 !important;
}
.mode-actions-seperator {
  border-bottom: 5px solid #e0e0e0 !important;
}
.mode-permission {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 38px;
  text-align: center;
  width: 488px !important;
  color: #787878;
  margin: 0px auto 36px auto;
  p {
    margin: 0px !important;
    padding: 0px !important;
  }
}
.mode-actions-btns {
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
div[id*="delete_reason_mode_modal"] {
  div[id*="___BV_modal_content_"] {
    border-radius: 26px!important;
    width: 579px!important;
    margin-top: 70px;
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
        line-height: 29px;
        text-align: center;
        margin-bottom: 22px;
        color: #787878;
      }
      .normal-txt-two {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 24px;
        text-align: center;
        // margin-bottom: 36px;
        color: #787878;
      }
      .mode-actions-btns {
        margin-bottom: 21px !important;
      }
    }
  }
}
.selectActionsMode {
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
    margin: 6px auto !important;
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

.selectActionsMode.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
  color: #fff !important;
  background-color: #103f5e !important;
  border-color: #103f5e !important;
  width: 141.41px !important;
  height: 27px !important;
  border-radius: 4px;
}
</style>
