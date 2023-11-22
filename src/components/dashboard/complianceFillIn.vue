<template>
<div>
    <b-spinner
      v-if="modalLoading"
      variant="secondary"
      role="status"
      size="sm"
      class="wizard-spinner"
      style="top: 36%"
    />
  <Form-wizard
    ref="comp_form"
    class="pre-register-form"
    v-else-if="!onlineCompliance || siteName"
  >
    <tab-content>
      <div
        class="compliance-firstscreen"
        :class="{ 'online-comp-width': onlineCompliance }"
      >
        <section
          v-if="onlineCompliance"
          :class="
            onlineCompliance ? 'no-usr-pre-reg-head-tab1' : 'pre-reg-head-tab1'
          "
        >
          <div class="visit-register-header">
            <div class="logo">
              <img src="@/assets/images/logo-lg.svg" alt="-visipoint-logo" />
            </div>
          </div>
          <h3 class="welcome-msg">Compliance</h3>
          <div class="online-compliance-user-details">
            {{
              (registrationMethod ==
                "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
                allCompleted() &&
                this.journeyStage != "ready_to_sign_in") ||
              (registrationMethod !=
                "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
                allPassed())
                ? "Thanks for completing your compliance. "
                : ""
            }}
            {{ mainMsg }}
          </div>
        </section>

        <template @click="nextTab" v-if="compExists">
          <p v-if="visitRejected || visitApproved" class="firsttxt-card">
            {{ visitRejected ? "Rejected " : "Approved " }} by Admin ({{
              action_by
            }}) at
            {{ getDate(scan_time) }}
            <span
              v-if="visitRejected"
              :class="{ 'break-word': rejectionReason.length > 37 }"
              >for the following reason: {{ rejectionReason }}</span
            >
            <span>.</span>
          </p>
          <!-- @click="!data.isDue ? nextTab(data) : null" -->
          <!-- :style="!data.isDue ? 'cursor:pointer' : 'cursor:not-allowed'" -->
          <div v-for="(data, index) of allUserCompliance" :key="'all' + index">
            <div class="compliance-allCardCon">
              <div
                class="allcard-container cursor-pointer d-flex"
                @click="nextTab(data)"
              >
                <div class="card-left">
                  <svg
                    v-if="getUserStatus(data).id == 0"
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      opacity="0.94"
                      cx="8.5"
                      cy="8.5"
                      r="8.5"
                      fill="#C7C7C7"
                    />
                    <path
                      d="M12.9765 5.64373C12.877 5.56709 12.763 5.51027 12.6411 5.47652C12.5192 5.44277 12.3917 5.43275 12.266 5.44704C12.1403 5.46132 12.0188 5.49962 11.9084 5.55976C11.798 5.6199 11.701 5.70069 11.6228 5.79752L7.67196 10.6819L5.36373 8.94537C5.17861 8.80591 4.94452 8.74369 4.71296 8.77238C4.48139 8.80108 4.27132 8.91834 4.12895 9.09837C3.98659 9.27841 3.92359 9.50647 3.95382 9.73238C3.98405 9.95829 4.10504 10.1635 4.29015 10.303L7.38422 12.6306C7.47952 12.7022 7.58888 12.7539 7.70548 12.7826C7.82207 12.8112 7.94337 12.816 8.06181 12.7969C8.18777 12.7828 8.30956 12.7446 8.4202 12.6845C8.53084 12.6244 8.62814 12.5436 8.70654 12.4466L13.1391 6.96511C13.2971 6.76936 13.3687 6.52018 13.3382 6.27232C13.3077 6.02447 13.1776 5.79822 12.9764 5.64329"
                      fill="white"
                    />
                  </svg>

                  <svg
                    v-else-if="getUserStatus(data).id == 1"
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      opacity="0.94"
                      cx="8.5"
                      cy="8.5"
                      r="8.5"
                      fill="#34C38F"
                    />
                    <path
                      d="M12.9765 5.64373C12.877 5.56709 12.763 5.51027 12.6411 5.47652C12.5192 5.44277 12.3917 5.43275 12.266 5.44704C12.1403 5.46132 12.0188 5.49962 11.9084 5.55976C11.798 5.6199 11.701 5.70069 11.6228 5.79752L7.67196 10.6819L5.36373 8.94537C5.17861 8.80591 4.94452 8.74369 4.71296 8.77238C4.48139 8.80108 4.27132 8.91834 4.12895 9.09837C3.98659 9.27841 3.92359 9.50647 3.95382 9.73238C3.98405 9.95829 4.10504 10.1635 4.29015 10.303L7.38422 12.6306C7.47952 12.7022 7.58888 12.7539 7.70548 12.7826C7.82207 12.8112 7.94337 12.816 8.06181 12.7969C8.18777 12.7828 8.30956 12.7446 8.4202 12.6845C8.53084 12.6244 8.62814 12.5436 8.70654 12.4466L13.1391 6.96511C13.2971 6.76936 13.3687 6.52018 13.3382 6.27232C13.3077 6.02447 13.1776 5.79822 12.9764 5.64329"
                      fill="white"
                    />
                  </svg>

                  <svg
                    v-else-if="getUserStatus(data).id == 2"
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.5 0C3.79667 0 0 3.79667 0 8.5C0 13.2033 3.79667 17 8.5 17C13.2033 17 17 13.2033 17 8.5C17 3.79667 13.2033 0 8.5 0ZM12.8256 11.3711C13.2222 11.7678 13.2222 12.41 12.8256 12.8067C12.6178 13.0144 12.3722 13.1089 12.1078 13.1089C11.8433 13.1089 11.5789 13.0144 11.39 12.8067L8.55667 9.97333L5.70444 12.8067C5.49667 13.0144 5.25111 13.1089 4.98667 13.1089C4.72222 13.1089 4.45778 13.0144 4.26889 12.8067C3.87222 12.41 3.87222 11.7678 4.26889 11.3711L7.12111 8.51889L4.26889 5.68556C3.87222 5.28889 3.87222 4.64667 4.26889 4.25C4.66556 3.85333 5.30778 3.85333 5.70444 4.25L8.55667 7.10222L11.4089 4.25C11.8056 3.85333 12.4478 3.85333 12.8444 4.25C13.2411 4.64667 13.2411 5.28889 12.8444 5.68556L9.99222 8.53778L12.8256 11.3711Z"
                      fill="#F46A6A"
                    />
                  </svg>
                </div>
                <div
                  class="card-centercontent cursor-pointer"
                >
                  <div class="card-data">
                    <span class="name"
                      >{{ data.name }}
                      {{ getIsOptional(data) ? "(Optional)" : "" }}</span
                    >
                  </div>
                  <div class="card-status">
                    <span
                      :class="{
                        status: getStatus(data).id == 0,
                        'second-status': getStatus(data).id !== 0 || data.isDue,
                      }"
                      >{{ getUserStatus(data).text }}</span
                    >
                  </div>
                </div>
                <div class="card-right">
                  <svg
                    :class="data.isDue ? 'disabledWithOpacity' : ''"
                    width="8"
                    height="13"
                    viewBox="0 0 8 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.05746 0.393285L6.87122 5.58648C7.1094 5.84411 7.22222 6.16953 7.22222 6.50851C7.22222 6.84749 7.1094 7.17291 6.87122 7.43054L2.05746 12.6237C1.59363 13.1254 0.828947 13.1254 0.352586 12.6237C-0.123776 12.122 -0.11124 11.2949 0.352586 10.7797L4.31391 6.50851L0.352586 2.22378C-0.11124 1.72209 -0.11124 0.894978 0.352586 0.379726C0.816412 -0.135526 1.5811 -0.121966 2.05746 0.393285Z"
                      fill="#495057"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="aprove-reject">
            <div v-if="visitRejected || visitApproved">
              {{ visitRejected ? "Rejected " : "Approved " }} by Admin ({{
                action_by
              }}) at
              {{ getDate(scan_time) }}
              <span
                v-if="visitRejected"
                :class="{ 'break-word': rejectionReason.length > 37 }"
                >for the following reason: {{ rejectionReason }}</span
              >
              <span>.</span>
            </div>

            <div v-else>
              Do you want to
              <strong class="strong-txt"
                >“Approve” or<strong class="strong-txt"></strong>
                “Reject”</strong
              >
              the visit request of {{ firstName + " " + lastName }}?
            </div>
          </div>
        </template>

        <div class="actions-btns" v-if="manageVisit">
          <b-button
            v-if="!visitApproved"
            @click="selectAction('approve')"
            variant="primary"
            type="button"
            pill
            class="text-center"
            :disabled="!checkPassed"
          >
            <span>Approve</span>
          </b-button>

          <b-button
            v-if="!visitRejected"
            @click="selectAction('reject')"
            variant="outline-danger"
            type="button"
            pill
            class="text-center"
            :disabled="isLoading"
          >
            <i
              v-if="isLoading"
              class="
                bx bx-loader bx-spin
                font-size-16
                align-middle
                mr-2
                rounded
              "
            ></i>
            <span>Reject</span>
          </b-button>
        </div>
      </div>
    </tab-content>

    <tab-content v-if="data && compExists && !approveClicked && !rejectClicked">
      <div
        class="compliance-secondScreen"
        :class="{ 'online-comp-width': onlineCompliance }"
      >
        <div v-if="onlineCompliance" class="text-center">
          <img
            src="@/assets/images/logo-lg.svg"
            class="unselectable text-center"
            alt
            width="86px"
            height="16px"
          />
          <p class="modal-header-title">Hello {{ firstName }},</p>
        </div>
        <template>
          <p class="visitcard-status">
            {{
              getUserStatus(data).id == 0
                ? `Please ${
                    data.type == "vaccine_document" ? "fill in " : "answer "
                  } the following compliance${data.type == "vaccine_document" ? "" : " questions"}.`
                : getUserStatus(data).id == 1
                ? onlineCompliance
                  ? this.getIsOptional(data)
                    ? "You completed your compliance."
                    : "You completed your compliance successfully."
                  : "Compliance completed successfully."
                : onlineCompliance
                ? "Your compliance responses did not pass this site's policy. "
                : "Compliance responses did not pass this site's policy. "
            }}
          </p>

          <div class="user-infocontainer">
            <p class="user-info" v-if="data.pivot && data.pivot.updated_at">
              {{ getDate(data.pivot.updated_at) }}<b> . </b> By
              <template
                v-if="
                  !onlineCompliance ||
                  (data.pivot.metadata[0] &&
                    data.pivot.metadata[0].actionBy == 'Admin') ||
                  data.pivot.metadata.actionBy == 'Admin'
                "
              >
                {{
                  data.pivot.metadata || data.pivot.metadata[0]
                    ? data.pivot.metadata[0]
                      ? data.pivot.metadata[0].actionBy
                      : data.pivot.metadata.actionBy
                    : data.pivot.notes
                    ? JSON.parse(data.pivot.notes).actionBy
                    : !onlineCompliance
                    ? "User"
                    : null
                }}
              </template>
              <strong v-else class="strong-txt">you</strong>
              <strong
                class="strong-txt"
                v-if="
                  !onlineCompliance ||
                  (data.pivot.metadata[0] &&
                    data.pivot.metadata[0].actionBy == 'Admin') ||
                  data.pivot.metadata.actionBy == 'Admin'
                "
              >
                ({{
                  data.pivot.full_name_action_by
                    ? data.pivot.full_name_action_by
                    : data.pivot.notes
                    ? JSON.parse(data.pivot.notes).fullName
                    : "-"
                }})</strong
              >
            </p>
            <p class="user-info" v-else-if="data.isDue"><b>Note</b>: This compliance is due at {{ data.due }}</p>
          </div>
          <!-- Vaccine Document -->
          <div v-if="data.type == 'vaccine_document'" class="vaccine-template">
            <p class="agreement-container vaccine-title">
              {{ data.name }} {{ getIsOptional(data) ? "(Optional)" : "" }}
            </p>
            <div
              class="documents"
              v-if="
                !onlineCompliance &&
                vaccine.documentOptions &&
                vaccine.documentOptions.length > 0
              "
            >
              <b-form-group class="text-muted" label-for="type">
                <multiselect
                v-if="!form.document" 
                id="vacc-pcr-doc"
                  v-model="form.document"
                  :options="vaccine.documentOptions"
                  placeholder="Select a document"
                  :show-labels="false"
                  label="value"
                  :allowEmpty="true"
                  :taggable="true"
                  deselectLabel
                  @select="updateDocumentDetails"
                />
                <div class="alloverlay-layers" v-if="form.document">
                  <div class="closing-overlay" v-if="form.document">
                    <h4 class="overlay-con">{{ form.document.value }}</h4>
                    <span class="overlay-closing"
                    @click="clearDocument"
                      >
                      Remove

                    </span>
                  </div>
                  <ShowDocumentDetails 
                    :document_file_src="documentFile.img"
                    :documentDetails="documentDetails"
                  />
                  <div class="note-sep-line"></div>
                </div>
              </b-form-group>
            </div>

            <template v-if="!form.document">
              <p
                class="document-details"
                v-if="
                  !onlineCompliance &&
                  vaccine.documentOptions &&
                  vaccine.documentOptions.length > 0
                "
              >
                Or add document details manually
              </p>

              <template
                v-if="
                  !onlineCompliance ||
                  (data.originalPivot && data.originalPivot.length == 0)
                "
              >
                <div>
                  <!-- vaccine-pcr toggle -->
                  <b-form-group v-if="isPcrEnabled" class="checkbox-wrapper">
                    <div
                      class="
                        d-flex
                        align-items-center align-content-center
                        vaccine-pcrradio
                      "
                    >
                      <b-form-radio v-model="form.vaccine_pcr" value="vaccine"
                        >Vaccine</b-form-radio
                      >
                      <b-form-radio
                        class="pcr-radio"
                        v-model="form.vaccine_pcr"
                        value="pcr"
                        >PCR</b-form-radio
                      >
                    </div>
                  </b-form-group>
                  <!-- vaccine data  -->
                  <div
                    v-if="form.vaccine_pcr == 'vaccine'"
                    class="vaccine-inputs-wrapper"
                  >
                    <!-- <div v-if="!vaccineQrScan" > 
                #Vaccine QR SCAN INPUT 
                  <div style="position:relative" class='text-center'>
                  <div> <i class="mdi mdi-qrcode-scan mdi-24px scan-icon"></i></div>
                  <button class="scan-btn" @click="$bvModal.show('scanQrModal')">Scan Vaccine QR Code</button>
                  <p class="modal-optional-text">Or add vaccine details manually</p>
                </div> -->
                    <div v-if="!vaccineQrScan">
                      <!-- Protocol -->
                      <!-- v-model="vaccine.protocols" -->
                      <multiselect
                        id="protocols"
                        class="protocols-multiselect"
                        v-model="vaccine.vaccine_protocol"
                        :options="protocolsOptions"
                        placeholder="Vaccine Protocol"
                        :show-labels="false"
                        @input="updateVaccineProtocol"
                      />
                      <!-- name   -->
                      <b-form-group>
                        <div class="form-group m-d-gruop vaccine-name">
                          <b-form-input
                            id="name"
                            v-model="vaccine.vaccine_name"
                            type="text"
                            required
                            :class="{
                              'cursor-stop': vaccine.vaccine_name && vaccine.vaccine_name.length >=30 ,
                              'is-invalid':
                                submitted &&
                                $v.vaccine.vaccine_name.$error &&
                                form.vaccine_pcr == 'vaccine',
                            }"
                            maxlength="30"
                          ></b-form-input>
                          <label for="name">Vaccine Name</label>
                        </div>
                        <div
                          v-if="
                            submitted &&
                            !$v.vaccine.vaccine_name.required &&
                            form.vaccine_pcr == 'vaccine'
                          "
                          class="invalid-feedback"
                        >
                          Vaccine name is required.
                        </div>
                      </b-form-group>
                      <!-- number   -->
                      <b-form-group>
                        <div class="form-group m-d-gruop batch-num">
                          <b-form-input
                            id="numberr"
                            v-model="vaccine.vaccine_number"
                            type="text"
                            required
                          ></b-form-input>
                          <label for="number">Batch Number (Optional)</label>
                        </div>
                      </b-form-group>
                      <div class="dates-con d-flex">
                        <!-- given date  -->
                        <b-form-group>
                          <date-picker
                            id="date-vaccine"
                            :class="{
                              'is-invalid invalid-date-input':
                                submitted &&
                                $v.vaccine.vaccine_expire_date.$error &&
                                form.vaccine_pcr == 'vaccine',
                            }"
                            v-model="vaccine.vaccine_given_date"
                            :first-day-of-week="1"
                            lang="en"
                            placeholder="Date Taken"
                            value-type="format"
                            format="DD/MM/YYYY"
                            :disabledDate="disableDateAfterCurrent"
                          >
                            <i
                              slot="icon-calendar"
                              v-if="!vaccine.vaccine_given_date"
                            >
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
                            <i
                              slot="icon-calendar"
                              v-if="vaccine.vaccine_given_date"
                            >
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
                          <div
                            v-if="
                              submitted &&
                              !$v.vaccine.vaccine_given_date.required &&
                              form.vaccine_pcr == 'vaccine'
                            "
                            class="invalid-feedback"
                          >
                            Vaccine given date is required.
                          </div>
                        </b-form-group>
                        <!-- expire date  -->
                        <!--  type="datetime" -->
                        <b-form-group>
                          <date-picker
                            id="expire_date"
                            :class="{
                              'is-invalid invalid-date-input':
                                submitted &&
                                $v.vaccine.vaccine_expire_date.$error &&
                                form.vaccine_pcr == 'vaccine',
                            }"
                            v-model="vaccine.vaccine_expire_date"
                            :first-day-of-week="1"
                            lang="en"
                            placeholder="Expiry Date"
                            value-type="format"
                            format="DD/MM/YYYY"
                            :disabled="!vaccine.vaccine_given_date"
                            :disabledDate="disabledExpiredDate"
                            @change="checkExpired()"
                          >
                            <i
                              slot="icon-calendar"
                              v-if="!vaccine.vaccine_expire_date"
                            >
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
                            <i
                              slot="icon-calendar"
                              v-if="vaccine.vaccine_expire_date"
                            >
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
                          <div
                            v-if="
                              submitted &&
                              !$v.vaccine.vaccine_expire_date.required &&
                              form.vaccine_pcr == 'vaccine'
                            "
                            class="invalid-feedback"
                          >
                            Vaccine expire date is required.
                          </div>
                        </b-form-group>
                      </div>
                      <!-- Vaccine File (upload) -->
                      <div class="mb-3">
                        <div>
                          <button
                            type="button"
                            @click="pickImage"
                            class="upload-btn"
                            :class="{
                              'file-validation':
                                documentFileErr && !documentFile.img,
                            }"
                          >
                            <b-form-file
                              accept="image/*"
                              id="imagePicker"
                              @change="onFileChange"
                              class="d-none upload-btn"
                              v-model="vaccine.vaccine_document"
                            ></b-form-file>
                            <div class="d-flex justify-content-between w-25">
                              <p
                                class="mt-3 file-label"
                                :class="{
                                  'file-label-img-selected': documentFile.img,
                                }"
                              >
                                Vaccine File
                              </p>
                              <span
                                class="mt-2 paperclip-icon"
                                v-if="!documentFile.img"
                                ><i class="mdi mdi-paperclip mdi-24px"></i
                              ></span>
                            </div>
                          </button>
                          <div
                            v-if="documentFile.img"
                            style="position: relative"
                          >
                            <img
                              :class="{
                                'img-bg':
                                  onlineCompliance &&
                                  data.originalPivot.length != 0,
                                'img-file':
                                  !onlineCompliance ||
                                  data.originalPivot.length == 0,
                              }"
                              :src="documentFile.img"
                            />
                            <i
                              @click="removeImage()"
                              class="mdi-24px remove-file-icon"
                                style="display:flex;align-items: center;justify-content: center;"
                              >
                              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3636 2.34047C13.715 2.34047 14 2.64876 14 3.02888C14 3.40919 13.715 3.71728 13.3636 3.71728H13.3548C13.2844 3.71728 13.2253 3.7776 13.2227 3.85558L12.7646 17.2377C12.731 18.2146 11.9762 19 11.0728 19H2.92723C2.02345 19 1.26904 18.2133 1.23544 17.2377L0.777349 3.85558C0.774686 3.77932 0.717158 3.71728 0.645248 3.71728H0.63637C0.28498 3.71728 0 3.40919 0 3.02888C0 2.64876 0.28498 2.34047 0.63637 2.34047H3.73886C3.80881 2.34047 3.88143 2.28035 3.90026 2.20909L4.10764 1.42347C4.32054 0.617499 5.07747 0 5.85253 0H8.14764C8.92269 0 9.67943 0.617352 9.89252 1.42347L10.0999 2.20909C10.1191 2.2817 10.1906 2.34047 10.2613 2.34047H13.3636ZM6.49084 6.19564V15.558C6.49084 15.8622 6.71864 16.1086 6.99989 16.1086C7.28113 16.1086 7.50894 15.8622 7.50894 15.558V6.19564C7.50894 5.89139 7.28113 5.64497 6.99989 5.64497C6.71864 5.64497 6.49084 5.8914 6.49084 6.19564ZM3.6909 6.21178L3.94552 15.5741C3.95387 15.8781 4.18824 16.1175 4.4693 16.1084C4.75037 16.0996 4.97162 15.8459 4.96326 15.5418L4.70864 6.17952C4.70047 5.87546 4.46592 5.63612 4.18486 5.64517C3.90378 5.654 3.68272 5.90774 3.6909 6.21178ZM9.29096 6.17951L9.03633 15.5418C9.02799 15.8459 9.24923 16.0996 9.53029 16.1084C9.81137 16.1174 10.0458 15.8781 10.0541 15.5741L10.3087 6.21176C10.3169 5.9077 10.0958 5.65396 9.81473 5.64516C9.53366 5.63613 9.29909 5.87546 9.29096 6.17951ZM5.31773 2.34047H8.68177C8.75385 2.34047 8.79523 2.28208 8.77623 2.21005L8.66845 1.80169C8.61163 1.58676 8.35417 1.37682 8.14731 1.37682H5.85219C5.64534 1.37682 5.38787 1.58695 5.33105 1.80169L5.22328 2.21005C5.2041 2.28285 5.24653 2.34047 5.31773 2.34047Z" fill="white"/>
</svg>
                            </i>
                          </div>

                          <div
                            class="file-note-text mt-1"
                            v-if="!documentFileErr && !documentFile.img"
                          >
                            <b>Note: </b>Uploaded image should be .png or .jpg
                            and with max size 3MB
                          </div>
                          <p class="file-err-text mt-1" v-if="documentFileErr">
                            <b>Note: </b>Uploaded image should be .png or .jpg and with max
                            size 3MB
                          </p>
                        </div>
                      </div>
                    </div>
                    <div v-else>
                      <p @click="onQrCodeRemove()" class="text-center"></p>
                    </div>
                  </div>
                </div>
                <!-- pcr data  -->
                <div
                  v-if="form.vaccine_pcr == 'pcr'"
                  class="pcr-inputs-wrapperr"
                >
                  <div v-if="!pcrQrScan">
                    <div class="vaccine-type">
                      <div class="vaccine-typecon"></div>
                      <div class="vaccine-closing"></div>
                    </div>
                    <div style="position: relative" class="text-center">
                      <!-- #PCR QR SCAN INPUT -->
                      <!-- <div> <i class="mdi mdi-qrcode-scan mdi-24px scan-icon"></i></div>
                  <button class="scan-btn" @click="$bvModal.show('scanQrModal')">Scan PCR QR Code</button>
                  <p class="modal-optional-text">Or add PCR details manually</p>
                </div> -->

                      <!-- result  -->
                      <b-form-group>
                        <multiselect
                          id="result"
                          :class="{
                            'is-invalid invalid-select-input':
                              submitted &&
                              $v.pcr.pcr_result.$error &&
                              form.vaccine_pcr == 'pcr',
                          }"
                          v-model="pcr.pcr_result"
                          :options="pcrResultOptions"
                          placeholder="Select PCR Result"
                          :show-labels="false"
                          label="name"
                          :allowEmpty="true"
                          @input="checkExpired()"
                        />
                        <!-- <div
                    v-if="
                      submitted &&
                      !$v.pcr.pcr_result.required &&
                      form.vaccine_pcr == 'pcr'
                    "
                    class="invalid-feedback"
                  >
                    PCR result is required.
                  </div> -->
                      </b-form-group>
                      <!-- pcr date  -->

                      <div class="d-flex justify-content-between">
                        <b-form-group>
                          <date-picker
                            id="pcr_date"
                            v-model="pcr.pcr_date"
                            class="pcr-datepicker"
                            :class="{
                              'is-invalid invalid-date-input':
                                submitted &&
                                $v.pcr.pcr_date.$error &&
                                form.vaccine_pcr == 'pcr',
                            }"
                            :first-day-of-week="1"
                            lang="en"
                            placeholder="Date Taken"
                            value-type="format"
                            format="DD/MM/YYYY"
                            :disabledDate="disableDateAfterCurrent"
                          >
                            <i slot="icon-calendar" v-if="!pcr.pcr_date">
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
                            <i slot="icon-calendar" v-if="pcr.pcr_date">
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
                              </svg> </i
                          ></date-picker>
                          <!-- <div
                      v-if="
                        submitted &&
                        !$v.pcr.pcr_date.required &&
                        form.vaccine_pcr == 'pcr'
                      "
                      class="invalid-feedback"
                    >
                      PCR date is required.
                    </div> -->
                        </b-form-group>

                        <!-- PCR File (upload) -->
                        <div class="mb-3">
                          <div>
                            <button
                              type="button"
                              @click="pickImage"
                              class="upload-btn"
                              :class="{
                                'file-validation': pcrFileErr && !pcrFile.img,
                              }"
                            >
                              <b-form-file
                                accept="image/*"
                                id="imagePicker"
                                @change="onFileChange"
                                v-model="pcr.pcr_document"
                                class="d-none upload-btn"
                              ></b-form-file>
                              <div class="d-flex justify-content-between w-25">
                                <p
                                  class="mt-3 file-label"
                                  :class="{
                                    'file-label-img-selected': pcrFile.img,
                                  }"
                                >
                                  PCR File
                                </p>
                                <span
                                  class="mt-2 paperclip-icon"
                                  v-if="!pcrFile.img"
                                  ><i class="mdi mdi-paperclip mdi-24px"></i
                                ></span>
                              </div>
                            </button>
                            <div v-if="pcrFile.img" style="position: relative">
                              <img
                                :class="{
                                  'img-bg':
                                    onlineCompliance &&
                                    data.originalPivot.length != 0,
                                  'img-file':
                                    !onlineCompliance ||
                                    data.originalPivot.length == 0,
                                }"
                                :src="pcrFile.img"
                              />
                              <i
                                @click="removePcrImage()"
                                class="mdi-24px remove-file-icon"
                                style="display:flex;align-items: center;justify-content: center;"
                              >
                              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3636 2.34047C13.715 2.34047 14 2.64876 14 3.02888C14 3.40919 13.715 3.71728 13.3636 3.71728H13.3548C13.2844 3.71728 13.2253 3.7776 13.2227 3.85558L12.7646 17.2377C12.731 18.2146 11.9762 19 11.0728 19H2.92723C2.02345 19 1.26904 18.2133 1.23544 17.2377L0.777349 3.85558C0.774686 3.77932 0.717158 3.71728 0.645248 3.71728H0.63637C0.28498 3.71728 0 3.40919 0 3.02888C0 2.64876 0.28498 2.34047 0.63637 2.34047H3.73886C3.80881 2.34047 3.88143 2.28035 3.90026 2.20909L4.10764 1.42347C4.32054 0.617499 5.07747 0 5.85253 0H8.14764C8.92269 0 9.67943 0.617352 9.89252 1.42347L10.0999 2.20909C10.1191 2.2817 10.1906 2.34047 10.2613 2.34047H13.3636ZM6.49084 6.19564V15.558C6.49084 15.8622 6.71864 16.1086 6.99989 16.1086C7.28113 16.1086 7.50894 15.8622 7.50894 15.558V6.19564C7.50894 5.89139 7.28113 5.64497 6.99989 5.64497C6.71864 5.64497 6.49084 5.8914 6.49084 6.19564ZM3.6909 6.21178L3.94552 15.5741C3.95387 15.8781 4.18824 16.1175 4.4693 16.1084C4.75037 16.0996 4.97162 15.8459 4.96326 15.5418L4.70864 6.17952C4.70047 5.87546 4.46592 5.63612 4.18486 5.64517C3.90378 5.654 3.68272 5.90774 3.6909 6.21178ZM9.29096 6.17951L9.03633 15.5418C9.02799 15.8459 9.24923 16.0996 9.53029 16.1084C9.81137 16.1174 10.0458 15.8781 10.0541 15.5741L10.3087 6.21176C10.3169 5.9077 10.0958 5.65396 9.81473 5.64516C9.53366 5.63613 9.29909 5.87546 9.29096 6.17951ZM5.31773 2.34047H8.68177C8.75385 2.34047 8.79523 2.28208 8.77623 2.21005L8.66845 1.80169C8.61163 1.58676 8.35417 1.37682 8.14731 1.37682H5.85219C5.64534 1.37682 5.38787 1.58695 5.33105 1.80169L5.22328 2.21005C5.2041 2.28285 5.24653 2.34047 5.31773 2.34047Z" fill="white"/>
</svg>
                              </i>
            
                            </div>

                            <div
                              class="file-note-text mt-1"
                              v-if="!pcrFileErr && !pcrFile.img"
                            >
                              <b>Note: </b>Uploaded image should be .png or .jpg
                              and with max size 3MB
                            </div>
                            <p class="file-err-text mt-1" v-if="pcrFileErr">
                              <b>Note: </b> Uploaded image should be .png or .jpg and with max
                              size 3MB
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-else>
                    <p @click="onQrCodeRemove"></p>
                  </div>
                </div>
              </template>
               <!-- document notes  -->
               <div>
                    <b-form-group>
                      <b-form-textarea
                        id="notes"
                        class="form-control visitNotesText"
                        v-model="form.notes"
                        type="text"
                        placeholder="Document Notes (Optional)"
                        rows="3"
                        no-resize
                        maxlength="255"
                      ></b-form-textarea>
                    </b-form-group>
                    <hr
                      class="question-divider"
                      style="margin: 30px auto 19px auto; width: 415px"
                    />
                  </div>
            </template>

            <template v-if="onlineCompliance && data.originalPivot.length != 0">
              <div class="vaccine-answers-cont">
                <p class="questions">
                  {{
                    form.vaccine_pcr == "vaccine"
                      ? "Vaccine Protocol"
                      : "PCR Result"
                  }}
                </p>
                <p class="answers">
                  {{
                    form.vaccine_pcr == "vaccine"
                      ? vaccine.vaccine_protocol
                      : pcr.pcr_result.name
                  }}
                </p>
                <div class="sep-between-quessions"></div>
                <p class="questions" v-if="form.vaccine_pcr == 'vaccine'">
                  {{ "Vaccine Name" }}
                </p>
                <p class="answers" v-if="form.vaccine_pcr == 'vaccine'">
                  {{ vaccine.vaccine_name }}
                </p>
                <div
                  class="sep-between-quessions"
                  v-if="form.vaccine_pcr == 'vaccine' && vaccine.vaccine_number"
                ></div>
                <p
                  class="questions"
                  v-if="form.vaccine_pcr == 'vaccine' && vaccine.vaccine_number"
                >
                  {{ "Batch Number" }}
                </p>
                <p
                  class="answers"
                  v-if="form.vaccine_pcr == 'vaccine' && vaccine.vaccine_number"
                >
                  {{ vaccine.vaccine_number }}
                </p>
                <div class="sep-between-quessions"></div>
                <p class="questions">{{ "Date Taken" }}</p>
                <p class="answers">
                  {{
                    form.vaccine_pcr == "vaccine"
                      ? vaccine.vaccine_given_date
                      : getDay(pcr.pcr_date)
                  }}
                </p>
                <div class="sep-between-quessions"></div>
                <p
                  class="questions"
                  v-if="
                    form.vaccine_pcr == 'vaccine' && vaccine.vaccine_expire_date
                  "
                >
                  {{ "Expiry Date" }}
                </p>
                <p
                  class="answers"
                  v-if="
                    form.vaccine_pcr == 'vaccine' && vaccine.vaccine_expire_date
                  "
                >
                  {{ vaccine.vaccine_expire_date }}
                </p>
                <div
                  v-if="
                    (documentFile && documentFile.img) ||
                    (pcrFile && pcrFile.img)
                  "
                  class="sep-between-quessions"
                ></div>
                <p
                  class="questions"
                  v-if="
                    (documentFile && documentFile.img) ||
                    (pcrFile && pcrFile.img)
                  "
                >
                  {{
                    form.vaccine_pcr == "vaccine" ? "Vaccine File" : "PCR File"
                  }}
                </p>
                <div
                  v-viewer
                  class="images dash-img clearfix"
                  v-if="
                    (documentFile && documentFile.img) ||
                    (pcrFile && pcrFile.img)
                  "
                >
                  <img
                    style="cursor: pointer"
                    class="img-bg"
                    :src="
                      form.vaccine_pcr == 'vaccine'
                        ? documentFile.img
                        : pcrFile.img
                    "
                  />
                </div>
              </div>
            </template>
          </div>

          <!-- Agreement || Questionnaire -->
          <template v-else>
            <div class="agreement-quest-template">
              <div class="agreement-container">
                <p class="static-agreement">
                  {{ data.name }} {{ getIsOptional(data) ? "(Optional)" : "" }}
                </p>
              </div>
            </div>
            <div
              class="facemask-questioncon"
              v-for="(question, i) in data.form_metadata.questions"
              :key="'question' + i"
            >
              <p class="facemask">
                {{ question.type == "questionnaire" ? i + 1 + "-" : "" }}
                {{ question.body }}
              </p>
              <b-form-radio-group
                :class="
                  data.pivot && data.pivot.action_by && onlineCompliance
                    ? 'disabledWithOpacity'
                    : ''
                "
                :disabled="
                  data.pivot && data.pivot.action_by && onlineCompliance
                    ? true
                    : false
                "
                v-model="question.pivot.answer.yesAnswer"
                stacked
              >
                <b-form-radio
                  v-for="(answer, index2) in question.answers"
                  :key="'answer' + index2"
                  :value="answer.yesAnswer"
                  @change="cc(question, answer.desired, answer.text)"
                  class="first-radiocheck"
                  style="margin-bottom: 31px"
                  >{{ answer.text }}</b-form-radio
                >
                <hr
                  v-if="i != data.form_metadata.questions.length "
                  class="question-divider"
                />
              </b-form-radio-group>
            </div>
          </template>

          <div
            v-if="!onlineCompliance"
            class="notes-form text-center"
            style="padding-left: 0"
          >
            <div class="card-notecontainer">
              <div class="card-note">
                <strong class="strong-dot"> Note: </strong>Adding notes is
                mandatory in case of any of the compliance responses doesn’t
                pass the site’s policy (at least 20 characters).
              </div>
            </div>
            <b-form-textarea
              id="notesTextarea"
              v-model="data.notes"
              class="form-control visitNotesText"
              rows="5"
              placeholder="Compliance Notes"
              maxlength="255"
              @keyup="cc()"
            ></b-form-textarea>
          </div>
          <div
            v-if="data.pivot && data.pivot.action_by && onlineCompliance"
            class="diffrentactions-btns"
          >
            <b-button
              variant="primary"
              type="button"
              pill
              class="text-center custom-backBtn"
              @click="navigateToTab"
            >
              <span
                ><svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M23.4614 12.4355H9.73118L16.0378 6.12886L14.4358 4.53809L5.41016 13.5637L14.4358 22.5894L16.0266 20.9986L9.73118 14.6919H23.4614V12.4355Z"
                    fill="white"
                  />
                </svg>
              </span>
              <span style="margin-left: 13px">BACK</span>
            </b-button>
          </div>
          <div v-else class="diffrentactions-btns">
            <b-button
              @click="navigateToTab"
              variant="primary"
              type="button"
              pill
              class="text-center custom-back"
            >
              <span
                ><svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M23.4614 12.4355H9.73118L16.0378 6.12886L14.4358 4.53809L5.41016 13.5637L14.4358 22.5894L16.0266 20.9986L9.73118 14.6919H23.4614V12.4355Z"
                    fill="white"
                  />
                </svg>
              </span>
            </b-button>

            <b-button
              variant="primary"
              type="button"
              pill
              class="text-center custom-sumbmitbtn"
              @click="submitForm()"
              :disabled="
                checkValidation
                  ? true
                  : false ||
                  ($v.data.notes.$invalid)||  //checks if compliance is 'isDue'
                    (data.type == 'vaccine_document' &&
                      !form.document &&
                      ($v.$invalid ||
                        (is_expired && data.notes && data.notes.length < 20 && !onlineCompliance))) ||
                    (form.document &&
                      form.document.is_expired &&
                      data.notes &&
                      data.notes.length < 20 &&
                      !onlineCompliance) ||
                    isLoading
              "
            >
              <i
                v-if="isLoading"
                class="
                  bx bx-loader bx-spin
                  font-size-16
                  align-middle
                  mr-2
                  rounded
                "
              ></i>
              <span>SUBMIT</span>
            </b-button>
          </div>
        </template>
      </div>
    </tab-content>

    <tab-content v-if="rejectClicked || approveClicked">
      <div class="visit-permission">
        <p>
          Are you sure you want to<strong class="strong-txt">
            “{{ rejectClicked ? "Reject" : "Approve" }}”</strong
          >
          the visit request of {{ firstName + " " + lastName }}?
        </p>
        <template v-if="rejectClicked">
          <p class="reason-txt">If yes, please specify the reason.</p>
          <b-form-textarea
            id="rejectTextarea"
            class="form-control visitNotesText"
            rows="5"
            placeholder="Reason"
            maxlength="255"
            v-model="reason"
          ></b-form-textarea>
        </template>
      </div>
      <div class="actions-btns">
        <b-button
          @click="
            approveClicked = false;
            rejectClicked = false;
            setApproveVisit(false);
            setRejectVisit(false);
          "
          variant="primary"
          type="button"
          pill
          class="text-center"
        >
          <span>Back</span>
        </b-button>

        <b-button
          v-if="rejectClicked"
          variant="outline-danger"
          type="button"
          pill
          class="text-center"
          @click="approveOrRejectVisit(0)"
          :disabled="!reason || isLoading"
        >
          <i
            v-if="isLoading"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          <span>Reject</span>
        </b-button>

        <b-button
          v-if="approveClicked"
          variant="outline-primary"
          type="button"
          pill
          class="text-center"
          @click="approveOrRejectVisit(1)"
          :disabled="isLoading"
        >
          <i
            v-if="isLoading"
            class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
          ></i>
          <span>Approve</span>
        </b-button>
      </div>
    </tab-content>

    <span slot="back"></span>
    <span slot="next"></span>
    <span slot="finish"></span>
  </Form-wizard>
  </div>
</template>

<script>
// import Qrscan from './Qrscan.vue'
import moment from "moment";
import { layoutComputed } from "@/state/helpers";
import { mapActions, mapGetters } from "vuex";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { requiredIf } from "vuelidate/lib/validators";
import Multiselect from "vue-multiselect";
import DatePicker from "vue2-datepicker";
import ShowDocumentDetails from "../reports/showDocumentDetails/showDocumentDetails.vue";

//Validation to check if compliance is due && check notes length (>=20)
const customIfRequiredMinimumLength = (notes,data) => {
  if(data?.isDue && notes?.length < 20) return false
  return true
}


export default {
  page: {
    title: "Pre-Registration form",
  },
  name: "PreRegistrationForm",
  components: {
    FormWizard,
    TabContent,
    Multiselect,
    DatePicker,
    ShowDocumentDetails
},
  props: [
    "modalLoading",
    "visitId",
    "firstName",
    "lastName",
    "id",
    "manageVisit",
    "visitRejected",
    "visitApproved",
    "action_by",
    "scan_time",
    "rejectionReason",
    "userTypeId",
    "areaId",
    "onlineCompliance",
    "siteName",
    "areaName",
    "userTypeForUser",
    "visitDate",
    "visitTime",
    "registrationMethod",
    "journeyStage",
  ],
  data() {
    return {
      documentDetails: {},
      vaccineUploadedImg: "",
      pcrUploadedImg: "",
      vaccineQrScan: false,
      pcrQrScan: false,
      isPcrEnabled: null,
      allUserCompliance: [],
      data: null,
      compExists: null,
      approveClicked: false,
      rejectClicked: false,
      reason: "",
      isLoading: false,
      is_expired: false,
      vaccinePcrOptions: [
        { text: "Vaccine", value: "vaccine_document" },
        { text: "Pcr", value: "pcr" },
      ],
      protocolsOptions: [
        "EU Digital COVID Certificate",
        "NHS (Domestic/International)",
        "Smart Health Card (SHC)",
        "NYS Excelsior Pass & NYS Excelsior Pass Plus",
      ],
      pcrFileErr: false,
      documentFileErr: false,
      isDocumentFileRemoved: false,
      documentFile: {
        img: "",
      },
      pcrFile: {
        img: "",
      },
      pcrFileImageChanged: null,
      pcrFileImage: null,
      isPcrFileRemoved: false,
      form: {
        document: null,
        vaccine_pcr: "vaccine",
        notes: "",
      },
      vaccine: {
        vaccine_name: null,
        vaccine_number: null,
        vaccine_given_date: null,
        vaccine_expire_date: null,
        flow_has_vaccien: null,
        documentOptions: [],
        vaccine_protocol:null,
        vaccine_document:null
      },
      pcr: {
        pcr_result: null,
        pcr_date: null,
        pcr_document:null
      },
      pcrResultOptions: [
        {
          id: "positive",
          name: "Positive PCR",
        },
        {
          id: "negative",
          name: "Negative PCR",
        },
      ],
      submitted: false,
    };
  },
  validations: {
    data:{
      notes:{
        customIfRequiredMinimumLength
      }
    },
    vaccine: {
      vaccine_name: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "vaccine" && !this.form.document ;
        }),
      },
      vaccine_given_date: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "vaccine" && !this.form.document ;
        }),
      },
      vaccine_expire_date: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "vaccine" && !this.form.document ;
        }),
      },
      vaccine_protocol: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "vaccine" && !this.form.document ;
        }),
      },
      vaccine_document: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "vaccine" && !this.form.document ;
        }),
      },
    },
    pcr: {
      pcr_result: {
        mustBeNegative: function (pcrResult) {
          if (
            this.form.vaccine_pcr  === "pcr" && !this.onlineCompliance
          ) {
            return (pcrResult?.id =='positive' && this.data?.notes?.length  >= 20) || pcrResult?.id === 'negative';
          }
          return true;
        },
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "pcr";
        }),
      },
      pcr_date: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "pcr";
        }),
      },
      pcr_document: {
        required: requiredIf(function () {
          return this.form.vaccine_pcr === "pcr";
        }),
      },
    },
  },
  watch: {
    "form.document":function (document){
      if(document && Object.keys(document)?.length){
        this.updateDocumentDetails(document)
      }
    },
    getAreaDocuments(documents) {
      let documentOptions = []
      // console.log("watch getAreaDocuments", documents);
      const { flow_has_vaccien, user_documents ,complianceDocument } = documents;
      this.vaccine.flow_has_vaccien = flow_has_vaccien;
      

      this.isPcrEnabled = complianceDocument[0]?.form_metadata?.data[0]?.pcr ? true: false;

      //Filter document if pcr is disabled
      if(user_documents?.length && !this.isPcrEnabled){
        console.log("vaccine only")
        documentOptions = user_documents.filter(item=> item.type == "covid_vaccine")
      }else{
        console.log("All docs")
        documentOptions = user_documents
      }

      this.vaccine.documentOptions = documentOptions.map((item) => {
        // console.log('item', item);
        const metadata =
          typeof item.metadata == "object"
            ? item.metadata
            : JSON.parse(item.metadata);

        if (item.type == "covid_pcr") {
          // const {
          //   metadata: {
          //     certificateModel: { tests },
          //   },
          // } = item;
          return {
            id: item.id,
            name:
              metadata.tests && metadata.tests[0].testResult == "Not detected"
                ? "Negative PCR"
                : "Positive PCR",
            date: metadata.tests && metadata.tests[0].dateTimeOfTestResult,
            value: `${
              metadata.tests && metadata.tests[0].testResult == "Not detected"
                ? "Negative PCR"
                : "Positive PCR"
            }  (${moment(
              metadata.tests && metadata.tests[0].dateTimeOfTestResult
            ).format("DD/MM/YYYY")})`,
            is_expired:
              metadata.tests && metadata.tests[0].testResult == "Not detected"
                ? true
                : false,
                ...item
          };
        } else if (item.type == "covid_vaccine") {
          // const {
          //   metadata: {
          //     certificateModel: { vaccinations },
          //     greenCertificatData: { expirationTime },
          //   },
          // } = item;

          return {
            id: item.id,
            name:
              metadata.vaccinations &&
              metadata.vaccinations[0].vaccine &&
              metadata.vaccinations[0].vaccine.length
                ? metadata.vaccinations[0].vaccine
                : "Vaccine",
            date: metadata.expirationTime,
            value: `${
              metadata.vaccinations &&
              metadata.vaccinations[0].vaccine &&
              metadata.vaccinations[0].vaccine.length
                ? metadata.vaccinations[0].vaccine
                : "Vaccine"
            }  (${moment(metadata.expirationTime).format("DD/MM/YYYY")})`,
            is_expired: item.is_expiry,
            ...item
          };
        }
      });
      // console.log("this.vaccine.documentOptions", this.vaccine.documentOptions);
    },

    getUserCompliance(userCompliance) {
      console.log("watch usercomp", userCompliance);
      this.compExists = userCompliance && userCompliance.length > 0;
      // this.allUserCompliance = JSON.parse(JSON.stringify(userCompliance));

      // this.allUserCompliance.map((item) => {
      //   item.notes =
      //     item.pivot && item.pivot.metadata ? item.pivot.metadata[0].notes : "";
      //   if (this.getStatus(item).id != 1) this.allAnswered = false;
      //   if (item.form_metadata.questions)
      //     item.form_metadata.questions.map((question) => {
      //       if (item.pivot && item.pivot.metadata) {
      //         // move user answer to the question
      //         const userAnswer = item.pivot.metadata.find(
      //           (metadata) => metadata.body == question.body
      //         );
      //         if (userAnswer) {
      //           question.pivot = userAnswer;
      //         } else {
      //           question.pivot = {
      //             answer: {
      //               yesAnswer: null,
      //               desired: null,
      //             },
      //           };
      //         }
      //       } else {
      //         question.pivot = {
      //           answer: {
      //             yesAnswer: null,
      //             desired: null,
      //           },
      //         };
      //       }
      //     });
      // });
      this.allUserComplianceFn();
      console.log("watch after", this.allUserCompliance);

      this.navigateToTab();
    },
  },
  beforeMount() {},
  mounted() {
    this.compExists =
      this.getUserCompliance && this.getUserCompliance.length > 0;
    this.allUserComplianceFn();
  },
  computed: {
    ...mapGetters("compliance", ["getUserCompliance", "getComplianceCreated"]),
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("sites", ["getAreaDocuments"]),
    ...layoutComputed,
    mainMsg() {
      console.log("registrationMethod", this.registrationMethod);
      let msg = "";
      if (this.allOptional()) {
        msg += `You are ready to visit "${this.siteName} - ${this.areaName}" as a "${this.userTypeForUser}" on ${this.visitDate} at ${this.visitTime}. Please fill the compliance if you would like to.`;
      } else {
        if (
          this.registrationMethod ==
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
          this.journeyStage == "ready_to_sign_in"
        )
          msg += `Your visit has been approved. `;
        if (
          (this.registrationMethod !=
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
            this.allPassed()) ||
          (this.registrationMethod ==
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
            this.journeyStage == "ready_to_sign_in")
        )
          msg += "You are ready ";
        else if (
          this.registrationMethod !=
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
          this.allNotPassed()
        )
          msg +=
            "Your compliance answers did not pass the site's requirements and you will not be able ";
        else if (
          this.registrationMethod ==
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
          this.allCompleted() &&
          this.journeyStage != "ready_to_sign_in"
        )
          msg += "You’ll be ready ";
        else msg += "You are expected ";
        msg += `to visit "${this.siteName} - ${this.areaName}" as a "${this.userTypeForUser}" on ${this.visitDate} at ${this.visitTime}`;
        if (
          this.registrationMethod ==
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
          this.allCompleted() &&
          this.journeyStage != "ready_to_sign_in"
        )
          msg += " once the admin approves your visit request.";
        else msg += ".";
        if (
          this.allNotFilled() &&
          this.registrationMethod !=
            "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED" &&
          !this.allNotPassed()
        )
          msg += " Please make sure to fill the compliance before arrival.";
        else if (
          this.allNotFilled() &&
          this.registrationMethod == "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED"
        )
          msg += " Please make sure to fill the compliance before arrival.";
      }
      return msg;
    },
    checkPassed() {
      let passed = true;
      // console.log("vvv", this.allUserCompliance);
      if (this.allUserCompliance)
        this.allUserCompliance.map((item) => {
          if (!this.getIsOptional(item) && this.getStatus(item).id != 1) {
            passed = false;
          }
        });
      return passed;
    },
    checkValidation() {
      console.log("checkValidation", this.data);
      if (this.data.type == "vaccine_document") return false;
      const data =
        this.data.type == "vaccine_document" && data.form_metadata.data
          ? this.data.form_metadata.data
          : this.data.form_metadata.questions;
      const questionNotAnswered = data.find(
        (item) =>
          !item.pivot ||
          item.pivot.length == 0 ||
          item.pivot.answer.yesAnswer == null
      );
      const answerNotPassed = data.find(
        (item) =>
          !item.pivot ||
          item.pivot.length == 0 ||
          !JSON.parse(item.pivot.answer.desired)
      );
      if (
        questionNotAnswered ||
        (answerNotPassed && (!this.data.notes || this.data.notes.length < 20) && !this.onlineCompliance)
      ) {
        console.log("disabled");
        return true;
      }
      console.log("enabled");
      return false;
    },
  },
  methods: {
    ...mapActions("preRegistration", [
      "approveVisit",
      "rejectVisit",
      "approveRejectedVisit",
      "rejectApprovedVisit",
      "setApproveVisit",
      "setRejectVisit",
    ]),
    ...mapActions("compliance", [
      "createUserCompliance",
      "createUserOnlineCompliance",
      "checkIfStandalone",
    ]),
    // onQrcodeScan(result){
    //   if(result){
    //     if(this.form.vaccine_pcr == "vaccine"){
    //       this.vaccineQrScan = true;
    //     }else{
    //       this.pcrQrScan = true;
    //     }
    //   }
    // },
    // onQrCodeRemove(){
    //   if(this.form.vaccine_pcr == "vaccine"){
    //     this.vaccineQrScan = false;
    //   }else{
    //     this.pcrQrScan = false;
    //   }
    // },
    updateVaccineProtocol(){
      this.$forceUpdate()
    },
    updateDocumentDetails(document) {
      console.log(document);

      const certificateModel = document?.metadata?.certificateModel;
      if (document.type == "covid_vaccine") {
        this.documentDetails = {
          "Vaccine Protocol":
            document?.metadata?.protocol != "manual"
              ? document?.metadata?.protocol
              : null,
          "Vaccine Name": certificateModel?.vaccinations[0]?.vaccine,
          "Batch Number": certificateModel?.vaccinations[0]?.batchNumber,
          "Date Taken": certificateModel?.vaccinations[0]?.dateOfVaccination
            ? moment(
                certificateModel.vaccinations[0].dateOfVaccination,
                "YYYY-MM-DD"
              ).format("DD/MM/YYYY")
            : null,
          "Expiry Date": moment(
            document.expiry_date,
            "YYYY-MM-DD hh:mm:ss"
          ).format("DD/MM/YYYY"),
          "Vaccine File": document.metadata.fileAttach,
        };
      } else if (document.type == "covid_pcr") {
        console.log(document);
        this.documentDetails = {
          "PCR Result":document.name,
          "Date Taken": certificateModel.tests[0]?.dateTimeOfTestResult
            ? moment(
                certificateModel.tests[0].dateTimeOfTestResult,
                "YYYY-MM-DD hh:mm:ss"
              ).format("DD/MM/YYYY")
            : null,
          "Vaccine File": document.metadata.fileAttach,
        };
      }
    },
    clearDocument() {
      this.form.document = null;
      this.vaccine.vaccine_name = null
      this.vaccine.vaccine_protocol = null
      this.vaccine.vaccine_document= null
      this.vaccine.vaccine_expire_date= null 
      this.vaccine.vaccine_given_date= null 
      this.vaccine.vaccine_number= null
      this.pcr.pcr_document = null 
      this.pcr.pcr_date = null 
      this.pcr.pcr_result = null
      this.removePcrImage()
      this.removeImage()
    },
    pickImage() {
      document.getElementById("imagePicker").click();
    },
    onFileChange(e) {
      //Vaccine file
      if (this.form.vaccine_pcr == "vaccine") {
        this.documentFileErr = false;

        let file = e.target.files[0];
        if (!file || file.type.indexOf("image/") !== 0) return;

        const extensionType = file.type.split("/")[1];
        if (extensionType != "png" && extensionType != "jpeg") {
          return (this.documentFileErr = true);
        }

        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (evt) => {
          let newImg = new Image();
          newImg.onload = () => {
            if (file.size > 3097152) {
              return (this.documentFileErr = true);
            }
            this.documentFile.img = URL.createObjectURL(file);
            this.isDocumentFileRemoved = false;
          };
          newImg.src = evt.target.result;
          this.vaccineUploadedImg = file;
          this.vaccine.vaccine_document = file;
        };
        reader.onerror = (evt) => {
          console.error(evt);
        };
      } else {
        //PCR File
        this.pcrFileErr = false;

        let file = e.target.files[0];
        if (!file || file.type.indexOf("image/") !== 0) return;

        const extensionType = file.type.split("/")[1];
        if (extensionType != "png" && extensionType != "jpeg") {
          return (this.pcrFileErr = true);
        }

        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (evt) => {
          let newImg = new Image();
          newImg.onload = () => {
            if (file.size > 3097152) {
              return (this.pcrFileErr = true);
            }
            this.pcrFile.img = URL.createObjectURL(file);
            this.isPcrFileRemoved = false;
          };
          newImg.src = evt.target.result;
          this.pcrUploadedImg = file;
          this.pcr.pcr_document = file;
        };
        reader.onerror = (evt) => {
          console.error(evt);
        };
      }
    },
    removeImage() {
      this.documentFile.img = "";
      this.isDocumentFileRemoved = true;
      this.vaccine.vaccine_document = null;
    },
    removePcrImage() {
      this.pcrFile.img = "";
      this.isPcrFileRemoved = true;
      this.pcr.pcr_document = null;
    },
    allUserComplianceFn() {
      let allUserCompliance;
      if (this.getUserCompliance)
        allUserCompliance = JSON.parse(JSON.stringify(this.getUserCompliance));

      // console.log('methoddddd', allUserCompliance);

      if (allUserCompliance)
        allUserCompliance.map((item) => {
          item.originalPivot = JSON.parse(JSON.stringify(item.pivot));
          item.notes = item.originalNotes =
            item.pivot && item.pivot.metadata
              ? item.pivot.metadata[0]
                ? item.pivot.metadata[0].notes
                : item.pivot.notes
                ? JSON.parse(item.pivot.notes).notes
                : ""
              : "";
          if (item.form_metadata.questions)
            item.form_metadata.questions.map((question) => {
              if (item.pivot && item.pivot.metadata && item.pivot.metadata[0]) {
                // move user answer to the question
                const userAnswer = item.pivot.metadata.find(
                  (metadata) => metadata.body == question.body
                );
                if (userAnswer) {
                  question.pivot = userAnswer;
                } else {
                  question.pivot = {
                    answer: {
                      yesAnswer: null,
                      desired: null,
                    },
                  };
                }
              } else {
                question.pivot = {
                  answer: {
                    yesAnswer: null,
                    desired: null,
                  },
                };
              }
            });
        });
      this.allUserCompliance = allUserCompliance;
    },
    allAnswered(compId) {
      let answered = true;
      this.allUserCompliance.map((item) => {
        if (
          item.id != compId &&
          !this.getIsOptional(item) &&
          this.getStatus(item).id == 0
        )
          answered = false;
      });
      return answered;
    },
    allCompleted() {
      // all answered including wrong answers
      let completed = true;
      this.allUserCompliance.map((item) => {
        if (!this.getIsOptional(item) && this.getStatus(item).id == 0)
          completed = false;
      });
      return completed;
    },
    allPassed() {
      // all answered && answered correctly
      let passed = true;
      this.allUserCompliance.map((item) => {
        if (
          !this.getIsOptional(item) &&
          (this.getStatus(item).id == 0 || this.getStatus(item).id == 2)
        )
          passed = false;
      });
      return passed;
    },
    allNotPassed() {
      // at least 1 not answered correctly
      let val = false;
      this.allUserCompliance.map((item) => {
        if (!this.getIsOptional(item) && this.getStatus(item).id == 2)
          val = true;
      });
      return val;
    },
    allNotFilled() {
      // at least 1 not filled
      let val = false;
      this.allUserCompliance.map((item) => {
        if (!this.getIsOptional(item) && this.getStatus(item).id == 0)
          val = true;
      });
      return val;
    },
    allOptional() {
      let val = true;
      this.allUserCompliance.map((item) => {
        if (!this.getIsOptional(item)) val = false;
      });
      return val;
    },
    handleCovidType() {
      switch (this.form.vaccine_pcr) {
        case "vaccine":
          return "covid_vaccine";
        case "pcr":
          return "covid_pcr";
        default:
          break;
      }
    },
    selectAction(action) {
      this.approveClicked = action == "approve";
      this.rejectClicked = action == "reject";
      console.log("this.approveClicked", this.approveClicked);
      this.setApproveVisit(this.approveClicked);
      this.setRejectVisit(this.rejectClicked);
      // setTimeout(() => {
      this.nextTab(null);
      // }, 200);
    },
    cc(data, desired, text) {
      if (!data) {
        console.log("cc", data, desired, this.checkValidation);
        return;
      }
      data.pivot.answer.desired = desired;
      data.pivot.answer.text = text;
      console.log("cc", data, desired, this.checkValidation);
    },
    checkExpired() {
      if (
        (this.form.vaccine_pcr == "pcr" &&
          this.pcr.pcr_result?.id == "positive") ||
        (this.form.vaccine_pcr == "vaccine" &&
          this.vaccine.vaccine_expire_date <
            moment.utc(new Date()).tz(moment.tz.guess()).format("YYYY-MM-DD"))
      )
        this.is_expired = true;
      else this.is_expired = false;
    },
    nextTab(data) {
      console.log("next tabe", data);
      this.data = data;

      if (this.data) {
        // this.is_expired = false;
        this.checkIfStandalone({
          id: this.$router.currentRoute.params.id,
          onlineCompliance: this.onlineCompliance,
        }).then((res) => {
          console.log("chekstabdlone", res);
          if (
            this.data.form_metadata &&
            this.data.form_metadata.data &&
            this.data.form_metadata.data[0]
          ) {
            this.isPcrEnabled = this.data.form_metadata.data[0].pcr;
          }
          this.data.notes =
            this.data.pivot && this.data.pivot.metadata
              ? this.data.pivot.metadata[0]
                ? this.data.pivot.metadata[0].notes
                : this.data.pivot.metadata.notes
              : "";
          if (
            this.data.type == "vaccine_document" &&
            this.data.pivot &&
            this.data.pivot.user_documents_metadata
          ) {
            const documentSelected = this.vaccine.documentOptions.find(
              (item) => item.id == this.data.pivot.user_document_id
            );
            if (documentSelected) this.form.document = documentSelected;
            else this.form.document = null;

            this.form.vaccine_pcr =
              this.data.pivot.user_documents_type == "covid_vaccine"
                ? "vaccine"
                : "pcr";
            console.log("this.form.vaccine_pcr", this.form.vaccine_pcr);
            if (this.form.vaccine_pcr == "pcr")
              this.pcrFile = {
                img:
                  this.data.pivot.metadata &&
                  this.data.pivot.metadata.fileAttach
                    ? this.data.pivot.metadata.fileAttach
                    : "",
              };
            else if (this.form.vaccine_pcr == "vaccine")
              this.documentFile = {
                img:
                  this.data.pivot.metadata &&
                  this.data.pivot.metadata.fileAttach
                    ? this.data.pivot.metadata.fileAttach
                    : "",
              };
            this.form.notes = JSON.parse(
              this.data.pivot.user_documents_metadata
            ).notes;
            if (this.form.vaccine_pcr == "vaccine") {
              this.vaccine.vaccine_name = JSON.parse(
                this.data.pivot.user_documents_metadata
              ).certificateModel.vaccinations[0].vaccine;
              this.vaccine.vaccine_number = JSON.parse(
                this.data.pivot.user_documents_metadata
              ).certificateModel.vaccinations[0].batchNumber;
              this.vaccine.vaccine_given_date = JSON.parse(
                this.data.pivot.user_documents_metadata
              ).certificateModel.vaccinations[0].dateOfVaccination;
              this.vaccine.vaccine_expire_date = moment(
                JSON.parse(this.data.pivot.user_documents_metadata)
                  .greenCertificatData.expirationTime
              ).format("DD/MM/YYYY");
              this.vaccine.vaccine_protocol = JSON.parse(
                this.data.pivot.user_documents_metadata
              ).protocol;
              this.is_expired = this.data.pivot.is_expiry;
            } else {
              console.log("pcr");
              this.pcr.pcr_result =
                JSON.parse(this.data.pivot.user_documents_metadata)
                  .certificateModel.tests[0].testResult == "Detected"
                  ? {
                      id: "positive",
                      name: "Positive PCR",
                    }
                  : {
                      id: "negative",
                      name: "Negative PCR",
                    };
              this.pcr.pcr_date = JSON.parse(
                this.data.pivot.user_documents_metadata
              ).certificateModel.tests[0].dateTimeOfTestResult;
              this.is_expired =
                this.pcr.pcr_result.id == "positive" ? true : false;
            }
          } else if (
            this.data.type == "vaccine_document" &&
            this.data.pivot &&
            this.data.pivot.length == 0
          ) {
            this.form.vaccine_pcr = "vaccine";
            this.form.notes = "";
            this.vaccine.vaccine_name = "";
            this.vaccine.vaccine_number = "";
            this.vaccine.vaccine_given_date = "";
            this.vaccine.vaccine_expire_date = "";
            this.pcr.pcr_result = null;
            this.pcr.pcr_date = "";
          }
        });
      }
      setTimeout(() => {
        this.$refs.comp_form.nextTab();
      }, 200);
    },
    navigateToTab() {
      // this.allUserCompliance.map(item => {
      //   console.log('item.originalPivot', item.originalPivot);
      //   item.pivot = item.originalPivot;
      //   item.notes = item.originalNotes;
      // });
      this.checkIfStandalone({
        id: this.$router.currentRoute.params.id,
        onlineCompliance: this.onlineCompliance,
      }).then(() => {
        console.log(this.allUserComplianceFn());
        if (this.$refs.comp_form) this.$refs.comp_form.changeTab(2, 0);
      });
    },

    getStatus(data) {
      let text;
      let id;
      // id = 0 => ready to fill
      // id = 1 => compliance passed, compliance completed
      // id = 2 => compliance didn't pass the policy
      const questions = data.form_metadata.questions
        ? data.form_metadata.questions
        : data.form_metadata.data;
      if (
        data.pivot &&
        data.pivot.metadata &&
        data.pivot.metadata[0] &&
        data.pivot.metadata.length == questions.length
      ) {
        // All Filled
        text = "Compliance passed";
        id = 1;
        if (this.getIsOptional(data)) {
          text = "Compliance completed";
        } else if (data.type == "vaccine_document") {
          data.originalPivot.metadata.map((item) => {
            if (
              data.originalPivot.metadata[0].Document_status != "valid" &&
              !item.notes
            ) {
              text = "Compliance didn't pass our policy";
              id = 2;
            }
          });
        } else {
          data.pivot.metadata.map((item) => {
            if (!JSON.parse(item.answer.desired) && !item.notes) {
              text = "Compliance didn't pass our policy";
              id = 2;
            }
          });
        }
        return { id, text };
      } else if (data.pivot && data.pivot.metadata) {
        // vaccine doc
        // All Filled
        text = "Compliance passed";
        id = 1;
        if (data.pivot.metadata.isWrong && !data.pivot.metadata.notes) {
          text = "Compliance didn't pass our policy";
          id = 2;
        }
        if (this.getIsOptional(data)) {
          text = "Compliance completed";
        }
        return { id, text };
      } else if (data.isDue && data.due) {
        // vaccine doc
        // All Filled
        text = `Due at ${data.due}`;
        id = 0;
        // if (this.getIsOptional(data)) {
        //   text = "Compliance completed";
        // }
        return { id, text };
      } else return { id: 0, text: "Available to fill" }; // Not Filled or Partly Filled
    },

    getUserStatus(data) {
      let text;
      let id;
      // id = 0 => ready to fill
      // id = 1 => compliance passed, compliance completed
      // id = 2 => compliance didn't pass the policy
      const questions = data.form_metadata.questions
        ? data.form_metadata.questions
        : data.form_metadata.data;
      if (
        data.originalPivot &&
        data.originalPivot.metadata &&
        data.originalPivot.metadata[0] &&
        data.originalPivot.metadata.length == questions.length
      ) {
        // All Filled
        text = "Compliance passed";
        id = 1;
        if (this.getIsOptional(data)) {
          text = "Compliance completed";
        } else if (data.type == "vaccine_document") {
          data.originalPivot.metadata.map((item) => {
            if (
              data.originalPivot.metadata[0].Document_status != "valid" &&
              !item.notes
            ) {
              text = "Compliance didn't pass our policy";
              id = 2;
            }
          });
        } else {
          data.originalPivot.metadata.map((item) => {
            if (!JSON.parse(item.answer.desired) && !item.notes) {
              text = "Compliance didn't pass our policy";
              id = 2;
            }
          });
        }
        return { id, text };
      } else if (data.originalPivot && data.originalPivot.metadata) {
        // vaccine doc
        // All Filled
        text = "Compliance passed";
        id = 1;
        if (data.originalPivot.metadata.isWrong && !data.originalPivot.metadata.notes) {
          text = "Compliance didn't pass our policy";
          id = 2;
        }
        if (this.getIsOptional(data)) {
          id = 1
          text = "Compliance completed";
        }
        return { id, text };
      } else if (data.isDue && data.due) {
        // vaccine doc
        // All Filled
        text = `Due at ${data.due}`;
        id = 0;
        // if (this.getIsOptional(data)) {
        //   text = "Compliance completed";
        // }
        return { id, text };
      } else return { id: 0, text: "Available to fill" }; // Not Filled or Partly Filled
    },

    getIsOptional(data) {
      if (data.type == "vaccine_document") {
        let optional = true;
        const questions =
          data.type == "vaccine_document" && data.form_metadata.data
            ? data.form_metadata.data
            : data.form_metadata.questions;
        questions.map((question) => {
          const notOptional = question.answers.find(
            (answer) => !answer.desired
          );
          if (notOptional) optional = false;
        });
        return optional;
      }
      return false;
    },

    getDate(date) {
      return moment
        .utc(date)
        .tz(moment.tz.guess())
        .format("DD/MM/YYYY - h:mm A");
    },
    getDay(date) {
      return moment(date).format("DD/MM/YYYY");
    },
    disabledExpiredDate(date) {
      const [givenDateDay, givenDateMonth, givenDateYear] =
        this.vaccine.vaccine_given_date.toString().split("/");
      const newGivenDate = new Date(
        `${givenDateYear}-${givenDateMonth}-${givenDateDay}`
      );
      return date < newGivenDate;
    },

    disableDateAfterCurrent(date) {
      return date > new Date();
    },

    submitForm() {
      this.isLoading = true;
      console.log("submitForm", this.data, this.form, this.vaccine, this.pcr);
      this.checkIfStandalone({
        id: this.$router.currentRoute.params.id,
        onlineCompliance: this.onlineCompliance,
      }).then(() => {
        const complinaces = [];
        if (this.data.type !== "vaccine_document") {
          // this.isLoading = true;
          const data = this.data.form_metadata.questions;
          for (let i = 0; i < data.length; i++) {
            complinaces.push({
              complianceId: this.data.id,
              body: this.data.form_metadata.questions[i].body,
              type: this.data.form_metadata.questions[i].type,
              notes: this.data.notes,
              actionBy: this.onlineCompliance ? "User" : "Admin",
              answer: {
                answerImage: "answerImg",
                desired:
                  this.data.form_metadata.questions[
                    i
                  ].pivot.answer.desired.toString(),
                text: this.data.form_metadata.questions[i].pivot.answer.text,
                yesAnswer:
                  this.data.form_metadata.questions[
                    i
                  ].pivot.answer.yesAnswer.toString(),
              },
            });
          }
          complinaces.map(item => {
            item['isWrong'] =
             !!complinaces.find(
              (comp) => !JSON.parse(comp.answer.desired)
            );
          });

          console.log("complinaces", complinaces);
          const bodyRequest = {
            answer: complinaces,
            name: this.data.name,
            isCompleted:
              this.allAnswered(this.data.id) &&
              !this.visitRejected &&
              !this.visitApproved
                ? 1
                : 0,
            isWrong: !!complinaces.find(
              (comp) => !JSON.parse(comp.answer.desired)
            ),
          };
          if (this.onlineCompliance) {
            console.log("this.bodyRequest", bodyRequest);
            this.createUserOnlineCompliance(bodyRequest)
              .then(() => {
                this.isLoading = false;
              })
              .catch(() => {
                this.isLoading = false;
              });
          } else {
            this.createUserCompliance(bodyRequest)
              .then(() => {
                this.isLoading = false;
              })
              .catch(() => {
                this.isLoading = false;
              });
          }
        } else {
          const {
            form,
            vaccine,
            pcr,
            currentEntity,
            handleCovidType,
            // createDocument,
          } = this;
          const { document, notes, vaccine_pcr } = form;
          const {
            vaccine_name,
            vaccine_number,
            vaccine_given_date,
            vaccine_expire_date,
          } = vaccine;
          const { pcr_result, pcr_date } = pcr;
          const { firstName, lastName, id } = this;
          //   validation
          this.submitted = true;
          this.$v.$touch();
          if (this.$v.$invalid && !document) {
            console.log("invalid");
            this.isLoading = false;
            return;
          }

          // this.isLoading = true;
          const vaccineData = {
            protocol: this.vaccine.vaccine_protocol,
            certificateModel: {
              extraData: {},
              dateOfBirth: "",
              kid: "",
              person: {
                familyName: lastName,
                givenName: firstName,
                standardisedFamilyName: lastName,
                standardisedGivenName: firstName,
              },
              signature: "",
              vaccinations: [
                {
                  certificateIdentifier: "",
                  certificateIssuer: "",
                  countryOfVaccination: "",
                  dateOfVaccination: vaccine_given_date,
                  disease: "COVID-19",
                  doseNumber: "",
                  manufacturer: "",
                  medicinalProduct: "",
                  totalSeriesOfDoses: "",
                  batchNumber: vaccine_number,
                  vaccine: vaccine_name,
                },
              ],
            },
            generalVerificationResult: "",
            greenCertificatData: {
              expirationTime: moment(vaccine_expire_date, "DD/MM/YYYY").format(
                "YYYY-MM-DD HH:mm:ss"
              ),
              issuedAt: "",
              issuingCountry: "",
            },
            type: "",
            notes,
          };
          const pcrData = {
            certificateModel: {
              dateOfBirth: "",
              kid: "",
              person: {
                familyName: lastName,
                givenName: firstName,
                standardisedFamilyName: lastName,
                standardisedGivenName: firstName,
              },
              signature: "",
              tests: [
                {
                  disease: "",
                  typeOfTest: "",
                  testName: "",
                  testNameAndManufacturer: null,
                  dateTimeOfCollection: "",
                  // dateTimeOfTestResult: pcr_date,
                  dateTimeOfTestResult: pcr_date
                      ? moment(pcr_date, "DD/MM/YYYY").format(
                          "YYYY-MM-DD HH:mm:ss"
                        )
                      : "",
                  testResult:
                    pcr_result && pcr_result.id == "positive"
                      ? "Detected"
                      : "Not detected",
                  testResultCode:
                    pcr_result && pcr_result.id == "positive"
                      ? "260373001"
                      : "260415000",
                  testingCentre: "",
                  countryOfVaccination: "",
                  certificateIssuer: "",
                  certificateIdentifier: "",
                  countryCode: "",
                },
              ],
            },
            generalVerificationResult: "",
            greenCertificatData: {
              expirationTime: "",
              issuedAt: "",
              issuingCountry: "",
            },
            type: "INTERNATIONAL",
            notes,
          };
          const data = {
            entity_id: currentEntity.id,
            user_id: id,
            document: document && document.id,
            expiry_date: moment(vaccine_expire_date, "DD/MM/YYYY").format(
              "YYYY-MM-DD HH:mm:ss"
            ),
            start_date: vaccine_pcr == "vaccine" ? null : pcr_date,
            type: handleCovidType(),
            notes,
            metadata: vaccine_pcr == "vaccine" ? vaccineData : pcrData,
          };
          console.log("create doc", data);
          const uploadedFile =
            vaccine_pcr == "vaccine"
              ? this.vaccineUploadedImg
              : this.pcrUploadedImg;

          // for (let pair of formData.entries()) {
          //   console.table(pair[0]+ ', ' + pair[1]);
          // }
          // this.createUserCompliance(formData);

          const bodyRequest = {
            data,
            isCompleted:
              this.allAnswered(this.data.id) &&
              !this.visitRejected &&
              !this.visitApproved
                ? 1
                : 0,
            uploadedFile,
            //isWrong: false,
            document_id: document && document.id,
            notes: this.data.notes,
            vaccine: true,
            complianceId: this.data.id,
          };

          if (this.onlineCompliance) {
            this.createUserOnlineCompliance(bodyRequest).then(() => {
              this.isLoading = false;
              this.documentFile.img = this.pcrFile.img = null;
            });
          } else {
            this.createUserCompliance(bodyRequest).then(() => {
              this.isLoading = false;
              this.documentFile.img = this.pcrFile.img = null;
            });
          }
        }
      });
    },

    approveOrRejectVisit(approve) {
      this.isLoading = true;
      if (this.visitApproved) {
        this.rejectApprovedVisit({
          visit_id: this.visitId,
          entity_id: this.currentEntity.id,
          notes: this.reason,
        }).then(() => {
          this.isLoading = false;
        });
      } else if (this.visitRejected) {
        this.approveRejectedVisit({
          visit_id: this.visitId,
          entity_id: this.currentEntity.id,
        }).then(() => {
          this.isLoading = false;
        });
      } else if (approve)
        this.approveVisit({
          visit_id: this.visitId,
          entity_id: this.currentEntity.id,
        }).then(() => {
          this.isLoading = false;
        });
      else
        this.rejectVisit({
          visit_id: this.visitId,
          entity_id: this.currentEntity.id,
          notes: this.reason,
        }).then(() => {
          this.isLoading = false;
        });
    },
  },
};
</script>

<style lang="scss">
//  .mx-calendar.mx-calendar-panel-date {
//     width: 415px!important;
//     background: red;
// }
.pre-register-form{
  // z-index:10;
}
.online-comp-width {
  width: 491px;
}

.compliance-secondScreen {
  background: #ffffff !important;
  border-radius: 26px;
  padding-bottom: 38px;
  margin: 69px auto 10px auto;
  .vaccine-answers-cont {
    background: #f2f2f2;
    border-radius: 4px;
    width: 415px;
    margin: 13px auto 40px auto;
    padding-top: 8px;
    padding-left: 20px;
    padding-bottom: 8px;
    .sep-between-quessions {
      height: 1px;
      width: 409px;
      margin-left: -14px;
      background: #000000;
      opacity: 0.08;
    }
    p.questions {
      font-family: "Lato";
      font-style: normal;
      font-weight: 500;
      font-size: 16px;
      line-height: 19px;
      margin-top: 16px;
      margin-bottom: 5px;
      color: #939393;
    }
    p.answers {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      margin-bottom: 16px;
      color: #495057;
    }
    .img-bg {
      // position: absolute;
      z-index: 4;
      width: 50.5px;
      height: 38.4px;
      border-radius: 5px !important;
      bottom: 7px;
      // left: 143px;
      border: 0px;
    }
    img.img-file {
      position: absolute;
      z-index: 4;
      width: 50.5px;
      height: 38.4px;
      border-radius: 5px !important;
      bottom: 7px;
      left: 140px;
      border: 0px;
    }
  }
  .diffrentactions-btns {
    margin-bottom: 0px !important;

    .custom-backBtn {
      width: 415px;
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 17px;
      /* identical to box height, or 106% */
      margin-top: 0px !important;
      text-align: center;
      letter-spacing: 0.25px;
      margin: auto !important;
      color: #ffffff;
    }
  }
  img.unselectable.text-center {
    margin-top: 46px;
    margin-bottom: 29px;
  }
  .modal-header-title {
    font-family: "lato";
    font-style: normal;
    font-weight: 800;
    font-size: 25px;
    line-height: 20px;
    /* identical to box height, or 80% */
    margin-bottom: 20px;
    text-align: center;
    letter-spacing: 0.25px;
    margin-bottom: 20px;
    color: #000000;
  }
  p.visitcard-status {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 20px;
    text-align: center;
    letter-spacing: 0.25px;
    color: #666666;
    width: 367px;
    margin: 0px auto 36px auto;
    padding: 0px !important;
  }

  .online-compliance-user-details {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    width: 394px;
    letter-spacing: 0.25px;
    line-height: 24px;
    margin: 0 auto 27px auto;
    text-align: center;
    color: #666666 !important;
  }
}

.compliance-firstscreen {
  background: #ffffff;
  border-radius: 26px;
  padding-bottom: 36px;
  margin: auto;
  .allcard-container {
    width: 422px;
    height: 88px;
    margin: auto;
    align-items: center;
    margin-bottom: 14px;
    background: #f7f7f7;
    border-radius: 5px;
  }
  .card-left {
    display: flex;
    background: #f7f7f7;
    height: 100%;
    width: 69px;
    align-items: center;
    justify-content: center;
    border-radius: 5px;
  }
  .card-centercontent {
    background-color: #f7f7f7;
    height: 100%;
    width: 315px;
    .card-data {
      height: 50%;
      width: 100%;
      display: flex;
      align-items: center;
      span.name {
        font-family: "Lato";
        font-style: normal;
        font-weight: 600;
        font-size: 16px;
        line-height: 19px;
        color: #495057;
      }
    }
    .card-status {
      width: 100%;
      height: 50%;
      span.status {
        font-family: "Lato";
        font-style: normal;
        font-weight: 700;
        font-size: 16px;
        line-height: 17px;
        letter-spacing: 0.25px;
        color: #103f5e;
        opacity: 0.8;
      }
      span.second-status {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 17px;
        /* identical to box height, or 106% */

        letter-spacing: 0.25px;

        color: rgba(96, 96, 96, 0.87);

        opacity: 0.8;
      }
    }
  }
  .card-right {
    background: #f7f7f7;
    height: 100%;
    width: 38px;
    display: flex;
    align-items: center;
    border-radius: 5px;
  }
  section.no-usr-pre-reg-head-tab1 {
    // background: blue!important;
    .visit-register-header {
      background: #ffffff;

      border-top-right-radius: 26px;
      border-top-left-radius: 26px;
      margin-top: 50px;
      .logo {
        display: block;
        width: 86px;
        height: 16px;
        margin: 0 auto;
        padding-bottom: 66px;
        padding-top: 46px;
      }
      .welcome-msg {
        font-family: "lato";
        font-style: normal;
        font-weight: 700;
        font-size: 16px;
        line-height: 19px;
        /* identical to box height */

        text-align: center;
        text-transform: uppercase;

        color: #000000;
        margin-bottom: 27px;
      }
    }
    .online-compliance-user-details {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      width: 394px;
      letter-spacing: 0.25px;
      line-height: 24px;
      margin: 0 auto 27px auto;
      text-align: center;
      color: #666666 !important;
    }
  }
}

///////////////////////////////////////////end of custom ui ///////////////////////////////
.break-word {
  word-break: break-word;
}
.closing-overlay {
  width: 415px;
  display: flex;
  height: 55px;
  align-items: center;
  background: #f2f2f2;
  justify-content: space-between;
  border-radius: 4px;
  h4.overlay-con {
    padding-left: 20px;
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    margin-top: 10px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: #103f5e;
  }
  span.overlay-closing {
    padding-right: 16px;
    padding-right: 16px;
    font-family: Lato;
    font-size: 16px;
    font-weight: 600;
    line-height: 17px;
    letter-spacing: 0.25px;
    text-align: left;
    color:#F46A6A;
    cursor:pointer;
  }
}
.note-sep-line {
  background: #000000;
  opacity: 0.08;
  height: 1px;
  margin-top: 27px;
}
div#already-have-email {
  // background: #e5e5e5;
  position: fixed;
}
div#already-have-email___BV_modal_content_ {
  width: 491px;
  height: 273px;
  background: #ffffff;
  border-radius: 26px;
  box-shadow: 0px 1px 40px 3px rgba(0, 0, 0, 0.05);
  margin: 200px 0px 180px 5px;

  .modal-dialog {
    margin: 0px !important;
  }
  // .modal-body{
  //     background: green;
  // position: absolute;
  // float: left;
  // left: 50%;
  // top: 50%;
  // transform: translate(-50%, -50%);
  //   }
  .modal-body {
    padding: 0px !important;
    margin: 0px !important;
    .modal-head {
      display: flex;
      margin-top: 36px;
      justify-content: space-evenly;
      span.modal-head-title {
        margin-left: 157px;

        font-weight: 700;
        font-size: 16px;
        line-height: 19px;
        text-align: center;
        color: #c7c7c7;
      }
    }
    .modal-body-msg {
      width: 403px;
      font-weight: 400;
      font-size: 16px;
      line-height: 27px;
      text-align: center;
      letter-spacing: 0.25px;
      color: #666666;
      margin: 26px auto 33px auto;

      .bold-txt {
        font-weight: 700;
      }
    }
    .modal-f {
      margin: 0px 77px 39px 77px;
      display: flex;
      justify-content: center;
      .login-btn {
        width: 147px;
        height: 37px;
        border: none;
        background: #103f5e;
        color: white !important;
        border-radius: 18.5px;
        margin-right: 44px;
        a.login-link {
          font-weight: 400;
          font-size: 16px;
          line-height: 19px;
          text-align: center;
          color: #ffffff;
        }
      }
      .one-time-btn {
        width: 147px;
        height: 37px;
        background: #ffffff;
        border: 2px solid #103f5e;
        border-radius: 18.6275px;
        a.one-time-login-link {
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          text-align: center;
          letter-spacing: 0.25px;
          color: #103f5e;
        }
      }
    }
  }
}
@media (max-width: 992px) {
  .online-comp-width {
    width: 375px;
  }

  .compliance-firstscreen {
    background: #ffffff !important;
    box-shadow: #ffffff;
    border-radius: 0px;
    padding-bottom: 157px;

    section.no-usr-pre-reg-head-tab1 {
      // background: blue!important;
      .visit-register-header {
        background: #ffffff !important;
        box-shadow: #ffffff !important;
        border-top-right-radius: 0px !important;
        border-top-left-radius: 0px !important;
        margin-top: 0px !important;
        // margin-bottom: 24px!important;
        .logo {
          display: block;
          width: 116px !important;
          height: 22px !important;
          margin: 0 auto;

          padding-top: 63px !important;
        }
        .welcome-msg {
          // margin-top: 24px!important;
          margin-bottom: 24px !important;
        }
      }
      .online-compliance-user-details {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px !important;
        width: 307px !important;
        letter-spacing: 0.25px;
        line-height: 27px !important;
        margin: 0 auto 32px auto !important;
        text-align: center;
        color: #666666 !important;
      }
    }
    .allcard-container {
      width: 308px;
      height: 80px !important;
      margin: auto;
      align-items: center;
      margin-bottom: 14px !important;
      background: #f7f7f7;
      border-radius: 5px;
    }
    .card-left {
      display: flex;
      background: #f7f7f7;
      height: 100%;
      width: 49px !important;
      align-items: center;
      justify-content: center;
      border-radius: 5px;
    }
    .card-centercontent {
      background-color: #f7f7f7;
      height: 100%;
      width: 315px;
      .card-data {
        height: 50%;
        width: 100%;
        display: flex;
        align-items: center;
        span.name {
          font-family: "Lato";
          font-style: normal;
          font-weight: 600;
          font-size: 14px !important;
          line-height: 19px;
          color: #495057;
        }
      }
      .card-status {
        width: 100%;
        height: 50%;
        span.status {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 14px !important;
          line-height: 17px;
          letter-spacing: 0.25px;
          color: #103f5e;
          opacity: 0.8;
        }
        span.second-status {
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 14px !important;
          line-height: 17px;
          /* identical to box height, or 106% */

          letter-spacing: 0.25px;

          color: rgba(96, 96, 96, 0.87);

          opacity: 0.8;
        }
      }
    }

    .card-right {
      background: #f7f7f7;
      height: 100%;
      width: 34px !important;
      display: flex;
      align-items: center;
      border-radius: 5px;
    }
  }

  .compliance-secondScreen {
    background: #ffffff !important;
    border-radius: 0px !important;
    padding-bottom: 46px !important;
    margin-top: 0px !important;
    .vaccine-inputs-wrapper {
      .form-group.m-d-gruop.vaccine-name,.form-group.m-d-gruop.batch-num{
        margin-bottom: 0px;
      }
      width: 309px !important;
      img.img-file {
        left: 250px;
      }
      .file-note-text {
        font-family: "Lato";
        font-style: normal;
        font-weight: 700;
        font-size: 12px !important;
        line-height: 17px;
        text-align: left;

        letter-spacing: 0.25px;

        max-width: 280px !important;

        color: #939393;

        opacity: 0.8;
      }
      button.upload-btn {
        width: 309px;
        .paperclip-icon {
          left: 100px;
        }
      }
      .mx-input-wrapper {
        width: 147px !important;
      }
    }

    .pcr-inputs-wrapperr {
      width: 309px;
      margin-bottom: 128px;
      .file-note-text {
        font-family: "Lato";
        font-style: normal;
        font-weight: 700;
        font-size: 12px !important;
        line-height: 17px;
        text-align: initial;
        margin-left: 60px;
        letter-spacing: 0.25px;
        text-align: left;
        color: #939393;

        opacity: 0.8;
      }
      .pcr-datepicker {
        width: 147px !important;
      }
      button.upload-btn {
        width: 147px !important;
        margin-left: 60px;
        .paperclip-icon {
          position: relative;
          right: 50px;
        }
      }
    }
    .agreement-container {
      margin-bottom: 25px !important;
      margin-left: 44px !important;
    }
    .facemask-questioncon {
      margin-left: 33px;
      hr.question-divider {
        width: 309px !important;
        // margin: auto;
      }
    }
    .vaccine-answers-cont {
      background: #f2f2f2;
      border-radius: 4px;
      width: 309px;
      margin: 13px auto 40px auto;
      padding-top: 8px;
      padding-left: 20px;
      padding-bottom: 8px;
      .sep-between-quessions {
        height: 1px;
        width: 309px;
        margin-left: -20px;
        background: #000000;
        opacity: 0.08;
      }
      p.questions {
        font-family: "Lato";
        font-style: normal;
        font-weight: 500;
        font-size: 16px;
        line-height: 19px;
        margin-top: 16px;
        margin-bottom: 5px;
        color: #939393;
      }
      p.answers {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 19px;
        margin-bottom: 16px;
        color: #495057;
      }
      .img-bg {
        // position: absolute;
        z-index: 4;
        width: 50.5px;
        height: 38.4px;
        border-radius: 5px !important;
        bottom: 7px;
        // left: 143px;
        border: 0px;
      }
      img.img-file {
        position: absolute;
        z-index: 4;
        width: 50.5px;
        height: 38.4px;
        border-radius: 5px !important;
        bottom: 7px;
        left: 140px;
        border: 0px;
      }
    }
    .diffrentactions-btns {
      margin-bottom: 0px !important;

      //     .custom-backBtn{
      //     width: 415px!important;
      //     font-family: 'Lato';
      // font-style: normal;
      // font-weight: 700;
      // font-size: 16px;
      // line-height: 17px;
      // /* identical to box height, or 106% */
      // margin-top: 0px!important;
      // text-align: center;
      // letter-spacing: 0.25px;
      // margin-left: 38px!important;
      // color: #FFFFFF;
      //   }
      button.btn.text-center.custom-back.btn-primary.rounded-pill {
        width: 37px !important;
        height: 37px !important;
      }
      button.btn.text-center.custom-sumbmitbtn.btn-primary.rounded-pill {
        width: 253px !important;
        height: 37px !important;
      }
      .custom-backBtn {
        width: 309px !important;
        margin: auto !important;
        border-radius: 18.5px;
      }
    }
    .user-infocontainer {
      width: 309px;
    }
    img.unselectable.text-center {
      margin-top: 63px !important;
      margin-bottom: 24px !important;
      width: 116px !important;
      height: 22px !important;
    }
    .modal-header-title {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 19px;
      line-height: 20px;
      /* identical to box height, or 105% */

      text-align: center;
      letter-spacing: 0.25px;

      color: #000000;
      margin-top: 0px !important;
      mix-blend-mode: normal;
      margin-bottom: 24px;
    }
    p.visitcard-status {
      width: 323px;
      margin: 0px auto 362px auto;
    }

    .online-compliance-user-details {
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      width: 394px;
      letter-spacing: 0.25px;
      line-height: 24px;
      margin: 0 auto 27px auto;
      text-align: center;
      color: #666666 !important;
    }
  }
}
///////////////////////////end of custom ui media query /////////////////

div#already-have-email___BV_modal_content_ {
  width: 347px;

  background: #ffffff;
  border-bottom-left-radius: 17px;
  border-bottom-right-radius: 17px;
  border-top-left-radius: 17px;
  border-top-right-radius: 17px;

  margin: 150px 75px;

  .modal-body .modal-body-msg {
    background: #ffffff !important;
    width: 100% !important;
  }
  .modal-content {
    height: 247px !important;
  }
  .modal-dialog {
    margin: 0px !important;
    height: 247px;
  }
  .modal-body {
    padding: 0px !important;
    margin: 0px !important;
    .modal-head {
      display: flex;
      margin-top: 24px;
      align-items: center;
      span.modal-head-title {
        margin-left: 96px;
        font-weight: 700;
        font-size: 14px;
        line-height: 17px;
        text-align: center;
        color: #c7c7c7;
      }
    }
    .modal-body-msg {
      font-weight: 400;
      font-size: 14px;
      line-height: 27px;
      text-align: center;
      letter-spacing: 0.25px;
      color: #666666;
      width: 273px;
      margin: 18px auto 0px auto;
      .bold-txt {
        font-weight: 700;
      }
    }
    .modal-f {
      margin: 0px auto 22px auto;
      display: flex;
      justify-content: center;
      background: #ffffff;
      border-bottom-left-radius: 17px;
      border-bottom-right-radius: 17px;
      padding-top: 19px !important;
      .login-btn {
        width: 128px;
        height: 33px;
        border: none;
        background: #103f5e;
        color: white !important;
        border-radius: 16.5px;
        margin-right: 17.5px;
        margin-bottom: 22px;
        a.login-link {
          font-weight: 400;
          font-size: 14px;
          line-height: 17px;
          text-align: center;
          color: #ffffff;
        }
      }
      .one-time-btn {
        width: 128px;
        height: 33px;
        background: #ffffff;
        border: 2px solid #103f5e;
        border-radius: 16.6275px;
        margin-bottom: 22px;
        a.one-time-login-link {
          font-weight: 700;
          font-size: 14px;
          line-height: 17px;
          text-align: center;
          letter-spacing: 0.25px;
          color: #103f5e;
        }
      }
    }
  }
}

@media (max-width: 449px) {
  div#already-have-email___BV_modal_content_ {
    width: 100%;
    border-bottom-left-radius: 17px;
    border-bottom-right-radius: 17px;
    margin: 180px 0px !important;

    .modal-body .modal-body-msg {
      background: #ffffff !important;
      width: 100% !important;
    }
  }
}
div#visit_modal___BV_modal_content_ {
  background: #ffffff;
  min-width: 491px !important;
  box-shadow: 0px 1px 40px 3px rgba(0, 0, 0, 0.05);
  border-radius: 26px;
  z-index: 10001;
}
div#visit_modal___BV_modal_body_, div[id*="compFillIn_modal"] {
  padding: 0px !important;
}
p.modal-title {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 17px;
  line-height: 20px;
  text-align: center;
  // display: none;
  color: #000000;
}
.vue-form-wizard .wizard-tab-content {
  padding: 0px !important;
}
.vue-form-wizard {
  padding-bottom: 0px !important;
}

.modal-toptitle {
  width: 100%;
  // display: flex;
  // justify-content: center;
  margin-top: 33px;
  margin-bottom: 38px;
}
.modal-closeing {
  margin-right: 33px;
  cursor: pointer;
}
// .modal-topheader-left {
  // display: flex;
  // align-items: center;
  // width: 100%;
  // margin-top: 33px;
  // margin-bottom: 38px;
// }
.modal-toptitle-left {
  width: 100%;
  display: flex;
  justify-content: center;
}
p.modal-title-left {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 17px !important;
  line-height: 20px !important;
  margin-bottom: 0px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000000 !important;
}
// .modal-closeing {
//   margin-right: 33px;
//   cursor: pointer;
// }

// element.style {
// }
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
p.visitcard-status {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  text-align: center;
  letter-spacing: 0.25px;
  color: #666666;

  margin: 0px auto 31px auto !important;
  padding: 0px !important;
}
.user-infocontainer {
  background: #f7f7f7;
  width: 411px;
  margin: 0px auto 26px auto;
  p.user-info {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 17px;
    color: #939393;

    padding-top: 5px;
    padding-bottom: 5px;
    padding-left: 11px;
    margin: 0px !important;
  }
}
.facemask-questioncon {
  width: 415px;
  margin: auto;
  p.facemask {
    margin-left: 10px;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 28px;
    letter-spacing: 0.25px;
    color: rgba(96, 96, 96, 0.87);
    opacity: 0.8;
    margin-bottom: 18px;
  }
  .first-radiocheck.custom-control.custom-radio {
    margin-left: 10px;

    label.custom-control-label {
      position: relative;
      padding-left: 20p;
      padding-left: 20px;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      letter-spacing: 0.25px;
      color: rgba(96, 96, 96, 0.87);
      opacity: 0.8;
    }
  }
}
.vaccine-title {
  color: #939393;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;
  margin-bottom: 20px;
}
.agreement-container {
  margin-bottom: 36px;
  margin-left: 52px;
  p.static-agreement {
    margin: 0px !important;
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 19px;
    color: #939393;
  }
}

hr.question-divider {
  opacity: 0.08;
  background: #000000;
  margin-bottom: 19px;
}
.notes-form.text-center {
  width: 415px;
  // margin-bottom:14px;
  margin: 0px auto 14px auto;
  .card-notecontainer {
    margin-left:10px;
    width: 380px;
    .card-note {
      text-align: start;
      margin-bottom: 9px;
      width: 388px;
      // margin-left: 20px;
      font-family: "Lato";
      font-style: normal;
      font-weight: 400;
      font-size: 14px;
      line-height: 22px;
      letter-spacing: 0.25px;
      color: #939393;
      opacity: 0.8;
      .diff-note {
        font-weight: 700;
        font-size: 16px;
      }
    }
  }
}
.diffrentactions-btns {
  width: 100%;
  display: flex;
  /* margin-top: 16px; */
  margin-bottom: 38px;
  button.btn.text-center.custom-back.btn-primary.rounded-pill {
    width: 44px;
    height: 44px;
    margin-top: 16px;
    align-items: center;
    justify-content: center;
    display: flex;
    margin-right: 24px;
    margin-left: 30px;
    background: #103f5e;
  }
  button.btn.text-center.custom-sumbmitbtn.btn-primary.rounded-pill {
    background: #103f5e;

    margin-top: 16px;
    border-radius: 22px;
    width: 347px;
    height: 44px;
    span {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 17px;

      text-align: center;
      letter-spacing: 0.25px;
      color: rgba(255, 255, 255, 0.87);
    }
  }
  button.btn.text-center.custom-backBtn.btn-primary.rounded-pill {
    background: #103f5e;

    margin-top: 16px;
    border-radius: 22px;
    width: 415px;
    height: 44px;
    span {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 17px;

      text-align: center;
      letter-spacing: 0.25px;
      color: rgba(255, 255, 255, 0.87);
    }
  }
}
.documents {
  width: 415px !important;

  margin: 0px auto 32px auto;
  label {
    margin: 0px auto 30px 10px;
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 19px;

    color: #939393;
  }
  .multiselect__tags {
    height: 55px !important;
    background: #f2f2f2 !important;
    border-radius: 4px !important;
    border: none !important;
    span.multiselect__placeholder {
      background: transparent !important;
      margin-top: 10px !important;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 17px;
      margin-left: 10px;
      letter-spacing: 0.25px;

      color: #787878;

      opacity: 0.8;
    }

    .multiselect__input {
      background: transparent !important;
    }
  }
}
.document-details {
  margin: 0px auto 35px auto;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  width: 248px;

  letter-spacing: 0.25px;

  color: #666666;
}
.vaccine-pcrradio {
  width: 225px;
  margin-left: 54px;
  margin-bottom: 25px;
  label.custom-control-label {
    padding-left: 20px;
  }
  .pcr-radio.custom-control.custom-radio {
    margin-left: 56px;
  }
}
.vaccine-inputs-wrapper {
  width: 415px;
  margin: auto;
  input.mx-input {
  height: 55px !important;
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  line-height: 17px !important;
  letter-spacing: 0.25px !important;
  color: #000000de !important;
}
div#date-vaccine {
  width: 200px !important;
  margin-right: 15px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
  //focus
}
div#expire_date {
  width: 200px !important;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
}
  .form-group.m-d-gruop.vaccine-name,.form-group.m-d-gruop.batch-num{
        margin-bottom: 0px;
      }
  // input#name {

  //   .m-d-gruop > label {

  //   bottom: 25px!important;
  //   margin-bottom: 0;
  //   left: 20px!important;
  //   color: red!important;
  //   opacity: 0.8;
  //   position: relative;
  //   font-size: 16px!important;
  //   -webkit-transition: 0.2s;
  //   transition: 0.2s;
  //   pointer-events: none;
  //   }
  //   .m-d-gruop > .form-control:valid ~ label {
  //     font-weight: 700 !important;
  //     font-size: 12px !important;
  //     line-height: 17px !important;
  //     letter-spacing: 0.25px !important;
  //     color: #103f5e !important;
  //     bottom: 40px !important; //editable
  //   }
  //   .form-control:focus ~ label {
  //     font-weight: 700 !important;
  //     font-size: 12px !important;
  //     line-height: 17px !important;
  //     letter-spacing: 0.25px !important;
  //     color: red !important;
  //     bottom: 30px !important; //editable
  //   }

  //   }
}




// }
// }
textarea#rejectTextarea {
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
  margin-top: 36px;
}
textarea#notesTextarea {
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
}
textarea#notes {
  background: #f2f2f2 !important;
  border-radius: 4px;
  width: 415px;
  margin: auto;
  border: none !important;
}
textarea::placeholder {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  // padding-left: 15px;
  // padding-top: 15px;
  letter-spacing: 0.25px;

  color: rgba(96, 96, 96, 0.87);

  opacity: 0.8;
}
.pcr-inputs-wrapperr {
  input.mx-input {
  height: 55px !important;
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  line-height: 17px !important;
  letter-spacing: 0.25px !important;
  color: #000000de !important;
}
div#date-vaccine {
  width: 200px !important;
  margin-right: 15px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
  //focus
}
div#expire_date {
  width: 200px !important;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
}
  width: 415px;
  margin: auto;
}

.protocols-multiselect {
  margin-bottom: 15px;
  .multiselect__select {
    z-index: 5;
    margin-top: 5px;
  }
  .multiselect__tags {
    border: 0px !important;
    height: 55px;
    .multiselect__input {
      background-color: #f2f2f2 !important;
    }
  }
  .multiselect__single {
    position: relative;
    top: 11px;
    left: 12px;
    font-family: "Lato";
    font-size: 16px !important;
    font-weight: 700;
    line-height: 17px;
    letter-spacing: 0.25px;
  }
  .multiselect__tags,
  .multiselect__single {
    background-color: #f2f2f2 !important;
    border-radius: 4px;
  }
  .multiselect__placeholder {
    margin-top: 10px;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.25px;
  }
}

.pcr-inputs-wrapperr {
  .multiselect__tags {
    height: 55px !important;
    background: #f2f2f2 !important;
    border-radius: 4px !important;
    border: none !important;
    span.multiselect__placeholder {
      background: transparent !important;
      margin-top: 10px !important;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 17px;
      margin-left: 10px;
      letter-spacing: 0.25px;

      color: #787878;

      opacity: 0.8;
    }
    span.multiselect__single {
      background: transparent !important;
      /* height: 48px; */
      /* width: 300px; */
      font-family: "Lato";
      font-style: normal;
      font-weight: 700 !important;
      font-size: 16px !important;
      line-height: 17px !important;
      letter-spacing: 0.25px !important;
      color: rgba(0, 0, 0, 0.87) !important;
      opacity: 0.8;
      margin-top: 10px !important;
      margin-left: 10px !important;
    }
    .multiselect__input {
      background: transparent !important;
    }
  }
  input.mx-input {
    height: 55px !important;
    background: #f2f2f2 !important;
    border-radius: 4px;
    border: none !important;
    font-size: 16px !important;
    font-weight: 700 !important;
    line-height: 17px !important;
    letter-spacing: 0.25px !important;
    color: #000000de !important;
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
  i.mx-icon-calendar {
    margin-right: 10px;
  }
}
.strong-txt {
  color: #939393;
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
button.btn.text-center.btn-outline-primary.rounded-pill {
  width: 112px;
  height: 33px;
  display: flex;
  align-items: center;
  justify-content: center;

  margin-top: 15px;
  span {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
  }
}
.reason-txt {
  margin-bottom: 38px;
}
.aprove-reject {
  width: 380px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 38px;
  text-align: center;
  margin: 0px auto 52px auto;
  color: #787878;
}
.reason-txt {
  margin-bottom: 38px;
}
.aprove-reject {
  width: 380px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 38px;
  text-align: center;
  margin: 0px auto 36px auto;
  color: #787878;
}
.firsttxt-card {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 26px;
  width: 389px;
  text-align: center;
  letter-spacing: 0.25px;
  margin: 0px auto 36px auto;
  color: #666666;
}
textarea {
  font-family: "Lato" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 24px !important;
  padding-left: 15px !important;
  padding-top: 15px !important;

  letter-spacing: 0.25px !important;

  color: rgba(96, 96, 96, 0.87) !important;

  opacity: 0.8 !important;
}

.upload-btn {
  background-color: #f2f2f2;
  color: #000000;
  width: 200px;
  height: 55px;
  border-radius: 4px;
  border: 0;
}
.file-label {
  color: #787878;
  font-weight: 700;
  font-size: 16px;
  line-height: 17px;
  letter-spacing: 0.25px;
  min-width: 160px;
  margin-left: 3px;
  margin-bottom:10px;
}
.file-label-img-selected {
  color: #3d637c;
}
.logo-note-text {
  font-family: "Lato";
  font-weight: 400;
  font-size: 12px;
  line-height: 17px;
  letter-spacing: 0.25px;
  color: #939393;
  width: 90%;
  margin: auto;
  margin-top: 6px;
  opacity: 80%;
}
.img-bg {
  // position: absolute;
  z-index: 4;
  width: 50.5px;
  height: 38.4px;
  border-radius: 5px !important;
  bottom: 7px;
  // left: 143px;
  border: 0px;
}
img.img-file {
  position: absolute;
  z-index: 4;
  width: 50.5px;
  height: 38.4px;
  border-radius: 5px !important;
  bottom: 7px;
  left: 140px;
  border: 0px;
}
.remove-btn {
  position: relative;
  bottom: 40px;
  left: 20%;
  width: 68px;
  height: 25px;
  border: none;
  color: #fff;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 17px;
  text-align: center;
  color: #ffffff;
  border-radius: 16px;
  background: #f46a6a;
}

.file-validation {
  border: red solid 1px;
}
.remove-file-icon {
  position: absolute;
  z-index: 5;
  width: 51px;
  height: 39px;
  border-radius: 5px;
  bottom: 7px;
  left: 140px;
  opacity: 0;
  color: #ffffff;
}
.remove-file-icon:hover {
  background-color: #666666;
  opacity: 0.8 !important;
  display: block;
}

.paperclip-icon {
  position: relative;
  right: 16px;
}

.file-note-text {
  font-family: "Lato";
  font-size: 14px;
  text-align: left;
  line-height: 22.5px;
  letter-spacing: 0.25px;
  color: #939393;
  font-weight: 400;
  max-width: 200px;
  padding-left: 15px;
  padding-right: 15px;
  b {
    font-weight: 700;
  }
}
.file-err-text {
  font-family: "Lato";
  font-size: 14px;
  line-height: 22.5px;
  letter-spacing: 0.25px;
  font-weight: 600;
  color: #f46a6a;
  max-width: 200px;
  padding-left: 15px;
  padding-right: 20px;
  text-align: left;
}

.pcr-datepicker {
  width: 200px !important;
}

.modal-header-title {
  font-family: "Lato";
  font-weight: 700;
  font-size: 25px;
  line-height: 25px;
  letter-spacing: 0.25px;
  margin-top: 26px;
}
.modal-optional-text {
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  color: #666666;
  margin-bottom: 26px;
  margin-top: 26px;
}

.scan-btn {
  width: 415px;
  height: 55px;
  margin: auto;
  background-color: #f2f2f2;
  border: none;
  border-radius: 4px;
  text-align: start;
  font-family: "Lato";
  font-weight: 700;
  font-size: 16px;
  line-height: 17px;
  letter-spacing: 0.25px;
  color: #787878;
  padding: 15px;
}

.scan-icon {
  position: absolute;
  left: 360px;
  top: 8px;
}

.online-compliance-user-details {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  width: 394px;
  letter-spacing: 0.25px;
  line-height: 24px;
  margin: 0 55px 43px 55px;
  text-align: center;
  color: #666666;
}

.visit-register-header {
  .logo-2 {
    display: block;
    width: 116px;
    height: 22px;
    margin: 0 auto;
    margin-bottom: 20px;
    img {
      width: 116px;
      height: 22px;
    }
  }
  .form-title {
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    color: #000;
    margin-bottom: 28px;
  }
  .sub-title {
    font-weight: 400;
    font-size: 14px;
    text-align: center;
    color: #666666;
    margin-bottom: 26px;
    .login-btn {
      color: #103f5e;
    }
  }
}

// .logo {
//   display: block;
//   width: 116px !important;
//   height: 22px !important;
//   margin: 0 auto;
//   margin-bottom: 24px;
//   margin-top: 64px;
//   img {
//     width: 86.11px !important;
//     height: 16.4px !important;
//   }
// }
.welcome-msg {
  text-transform: uppercase;
  font-family: "SF Pro Display";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;
  /* identical to box height */
  color: #000000;
  text-align: center;
  margin-bottom: 27px;
}

.disabledWithOpacity {
  .first-radiocheck.custom-control.custom-radio {
    .custom-control-input:not(:checked) ~ .custom-control-label {
      opacity: 0.2 !important;
      cursor: not-allowed;
      // color: yellow !important;
    }
  }
  .first-radiocheck.custom-control.custom-radio {
    .custom-control-input:disabled ~ .custom-control-label {
      // opacity: 0.2 !important;
      cursor: not-allowed;
      // color: yellow !important;
    }
  }
}
</style>

<style lang="scss" scoped>
::v-deep {
  .cursor-pointer{
    cursor: pointer;
  }
  .cursor-stop{
    cursor: not-allowed;
  }
  input.mx-input {
  height: 55px !important;
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  line-height: 17px !important;
  letter-spacing: 0.25px !important;
  color: #000000de !important;
}
div#date-vaccine {
  width: 200px !important;
  margin-right: 15px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
  //focus
}
div#expire_date {
  width: 200px !important;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 16px !important;
  line-height: 17px !important;
  /* identical to box height, or 106% */

  letter-spacing: 0.25px;

  color: rgba(0, 0, 0, 0.87);

  opacity: 0.8;
  ::placeholder {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    letter-spacing: 0.25px;

    color: #787878;
  }
}
  .custom-radio .custom-control-input:checked ~ .custom-control-label::after {
    border-radius: 50%;
    background-image: none !important;
    width: 12px !important;
    height: 12px !important;
    background: #103f5e !important;
    position: absolute;
    top: 5.7px;
    left: -20.2px;
  }
  .custom-radio .custom-control-input:checked ~ .custom-control-label {
    font-family: "Lato" !important;
    font-style: normal !important;
    font-weight: 700 !important;
    font-size: 16px !important;
    line-height: 17px !important;
    /* identical to box height, or 106% */

    letter-spacing: 0.25px;

    color: #103f5e !important;

    opacity: 0.8 !important;
  }
  .custom-radio .custom-control-label::before {
    border-radius: 50%;
    position: absolute;
    width: 20px !important;
    height: 20px !important;
    background: #c7c7c7 !important;
    border-color: #c7c7c7 !important;
    opacity: 0.3 !important;
  }
}
</style>
