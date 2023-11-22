<template>
  <section
    class="journey-builder"
    v-if="getTypes().length == 0 && currentRoute == addJourneyFlow && !loading"
  >
    <PageHeader
      title="Journey Flow"
      className="d-flex align-items-center justify-content-between mb-2"
    >
      <div class="page-title-right mb-2 d-flex">
        <router-link to="/add-user-type">
          <b-button
            pill
            class="d-flex align-items-center px-4"
            variant="primary"
            size="md"
          >
            <i class="bx bx bx-plus font-size-18 mr-2"></i>
            <span role="link"> Create User Type </span>
          </b-button>
        </router-link>
        <router-link to="/journeys">
          <b-button
            pill
            class="d-flex align-items-center px-4 mx-3"
            variant="outline-primary"
            size="md"
          >
            <i class="bx bx bx bx-right-arrow-alt font-size-18 mr-2"></i>
            <span role="link"> Journeys list </span>
          </b-button>
        </router-link>
      </div>
    </PageHeader>
    <h4 class="mt-5 text-muted">
      There is no user types to add a new flow to this journey, Please add new a
      user type!
    </h4>
  </section>
  <section v-else class="journey-builder">
    <!-- selected journey wrapper  -->
    <div class="mb-3 d-flex justify-content-between">
      <div class="selected-journey journey-wrapper d-flex align-items-center">
        <label for="journey" class="mb-0">Journey: </label>
        <p class="text-muted mb-0 ml-2">
          {{
            currentRoute == addFlowRoute ? getSelectedJourney.name : journeyName
          }}
        </p>
      </div>
      <router-link to="/add-journey" custom v-slot="{ navigate }">
        <b-button
          @click="navigate"
          pill
          class="d-flex align-items-center px-4"
          variant="outline-primary"
          size="sm"
        >
          <i class="bx bx-plus font-size-18 mr-2"></i>
          Add New Journey
        </b-button>
      </router-link>
    </div>
    <!-- journey builder wrapper  -->
    <div class="journey-builder d-flex">
      <div class="journey-inputs-wrapper">
        <!-- journey flow wrapper  -->
        <div class="form-elements-wrapper mb-3">
          <h5 class="text-muted mt-4 mb-3">
            {{
              $route.name == "updateFlow"
                ? "Update Journey Flow"
                : "Create Journey Flow"
            }}
          </h5>
          <label for="flow_name" class="mb-1">Flow Name</label>
          <b-form-input
            id="flow_name"
            class="mb-3"
            placeholder="Flow Name"
            v-model="name"
          ></b-form-input>
          <label for="flow_description" class="mb-1">Flow Description</label>
          <b-form-textarea
            id="flow_description"
            v-model="description"
            class="form-control"
            rows="3"
            placeholder="Flow Description"
            no-resize
          ></b-form-textarea>
        </div>
        <div class="settings-wrapper mb-5">
          <!-- user types -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="user_type" class="mb-0">User Type </label>
          </div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="user_type"
              v-model="userType"
              label="name"
              :options="userTypesOptions"
              placeholder="select user type.."
              trackBy="id"
              :show-labels="false"
              :hideSelected="false"
              multiple
              @select="onSelectUserType"
              @input="
                checkNodeType('User Type')
                  ? editNode('User Type', userType)
                  : addNode('User Type', userType, 0, 100)
              "
            >
              <template slot="option" slot-scope="props">
                <div class="option__desc">
                  <span
                    v-if="props.option.parent_id == null"
                    class="option__name font-weight-bold"
                    >{{ props.option.name }}</span
                  >
                  <span
                    v-else
                    class="option__usertype__child font-weight-bold ml-2"
                  >
                    - {{ props.option.name }}</span
                  >
                </div>
              </template>

              <template slot="selection" slot-scope="{ values }">
                <span
                  v-for="(selected, indx) in values"
                  :key="indx"
                  class="multiselect__tag"
                  :class="{ 'disabled-tags': selected.$isDisabled }"
                >
                  <span>{{ selected.name }}</span>
                  <i
                    aria-hidden="true"
                    tabindex="1"
                    class="multiselect__tag-icon"
                    @click="removeUserTypeHandler(selected.id);onRemoveUserType(selected)"
                  ></i>
                </span>
              </template>
            </multiselect>

            <!-- <button
              class="btn p-0 mx-2"
              :disabled="!userType || (userType && userType.length == 0)"
              @click="
                checkNodeType('User Type')
                  ? editNode('User Type', userType)
                  : addNode('User Type', userType, 0, 100)
              "
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('User Type') && !disableJourneyInputs
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <p
            class="h5 my-2"
            style="color: DODGERBLUE; font-size: 14px"
            v-if="showUserTypeUnpermittedMessage"
          >
            <b-icon icon="info-circle"></b-icon>
            {{ unpermittedUserTypeMessage }}
          </p>
          <!-- <p
            class="h5 mb-2"
            style="color: DODGERBLUE; font-size: 14px"
            v-if="notReqUserTypeExists"
          >
            <b-icon icon="info-circle"></b-icon> Only one registration not
            required user type can be added per journey.
          </p> -->
          <p
            class="h5 mb-2"
            style="color: DODGERBLUE; font-size: 14px"
            v-if="!touch_mode && registerationNotRequiredCount > 1"
          >
            <b-icon icon="info-circle"></b-icon> Only one "Registration not
            required" user type can be added per journey.
          </p>

          <!-- input -->
          <label for="input" class="mb-0">Input</label>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="input"
              v-model="input"
              label="name"
              :options="InputTypes"
              placeholder="select input.."
              trackBy="name"
              :show-labels="false"
              :hideSelected="true"
              @input="
                checkNodeType('Input')
                  ? editNode('Input', input)
                  : addNode('Input', input, 120, 100)
              "
              multiple
              :disabled="!userType || disableJourneyInputs"
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Input')
                  ? editNode('Input', input)
                  : addNode('Input', input, 120, 100)
              "
              :disabled="
                !input || (input && input.length == 0) || disableJourneyInputs
              "
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Input')
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <p
            class="h5 mb-2"
            style="color: DODGERBLUE; font-size: 14px"
            v-if="
              selected_register_not_required && isFaceRecognition && touch_mode
            "
          >
            <b-icon icon="info-circle"></b-icon> Face Recognition will not work
            for undefined users.
          </p>
          <!-- checks -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="check" class="mb-0">Check</label>
            <button
              v-if="checkSetting"
              :disabled="disableJourneyInputs"
              class="bx bx-cog ml-1 settings-icon"
              @click="openSetting('Check')"
            />
          </div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="check"
              v-model="check"
              :options="checks"
              placeholder="select check.."
              :show-labels="false"
              :hideSelected="true"
              @input="
                checkNodeType('Checks')
                  ? editNode('Checks', check)
                  : addNode('Checks', check, 240, 100)
              "
              multiple
              trackBy="name"
              label="name"
              :disabled="!userType || disableJourneyInputs"
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Checks')
                  ? editNode('Checks', check)
                  : addNode('Checks', check, 240, 100)
              "
              :disabled="
                !check || (check && check.length == 0) || disableJourneyInputs
              "
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Checks')
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <!-- compliance -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="compliance" class="mb-0">Compliance</label>
            <button
              v-if="compliance && compliance.length"
              :disabled="disableJourneyInputs"
              class="bx bx-cog ml-1 settings-icon"
              v-b-modal="'complianceSettings'"
            />
          </div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="compliance"
              v-model="compliance"
              :options="getComplianceList"
              placeholder="select compliance.."
              :show-labels="false"
              :hideSelected="true"
              trackBy="name"
              label="name"
              multiple
              :disabled="!userType || disableJourneyInputs"
              @select="updateComplianceMetadata"
              @remove="removeCompliance"
              @input="
                checkNodeType('Compliance')
                  ? editNode('Compliance', compliance)
                  : addNode('Compliance', compliance, 360, 100)
              "
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Compliance')
                  ? editNode('Compliance', compliance)
                  : addNode('Compliance', compliance, 360, 100)
              "
              :disabled="
                !compliance ||
                  (compliance && compliance.length == 0) ||
                  disableJourneyInputs
              "
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Compliance') && !disableJourneyInputs
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <b-modal
            id="complianceSettings"
            hide-footer
            hide-header
            title="Compliance Settings"
            size="md"
            no-close-on-esc
            no-close-on-backdrop
            scrollable
          >
            <ComplianceSettingsForm
              :compliances="onlineComplianceSettings"
              @complianceSettingsCanceled="onComplianceSettingsCanceled"
            />
          </b-modal>
          <!-- start::Host -->
          <template v-if="touch_mode">
            <div class="title-wrapper d-flex align-items-center mb-1">
              <label for="output" class="mb-0">Host</label>
              <button
                v-if="settings.host && settings.host.length"
                :disabled="disableJourneyInputs"
                class="bx bx-cog ml-1 settings-icon"
                @click="$bvModal.show('hostSettings')"
              />
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <multiselect
                id="host"
                v-model="settings.host"
                :options="hostTypesOptions"
                placeholder="Select host.."
                :show-labels="false"
                :hideSelected="false"
                :multiple="true"
                label="name"
                trackBy="id"
                :disabled="disableJourneyInputs"
                @input="
                  checkNodeType('Host')
                    ? editNode('Host', settings.host)
                    : addNode('Host', settings.host, 480, 100)
                "
              >
                <template slot="option" slot-scope="props">
                  <div class="option__desc">
                    <span
                      v-if="props.option.parent_id == null"
                      class="option__name font-weight-bold"
                      >{{ props.option.name }}</span
                    >
                    <span
                      v-else
                      class="option__usertype__child font-weight-bold ml-2"
                    >
                      - {{ props.option.name }}</span
                    >
                  </div>
                </template>

                <template slot="selection" slot-scope="{ values }">
                <span
                  v-for="(selected, indx) in values"
                  :key="indx"
                  class="multiselect__tag"
                  :class="{ 'disabled-tags': selected.$isDisabled  }"
                >
                  <span>{{ selected.name }}</span>
                  <i
                    aria-hidden="true"
                    tabindex="1"
                    class="multiselect__tag-icon"
                    @click="removeHostHandler(selected.id)"
                  ></i>
                </span>
              </template>
              </multiselect>
              <!-- <button
                class="btn p-0 mx-2"
                @click="
                  checkNodeType('Host')
                    ? editNode('Host', settings.host)
                    : addNode('Host', settings.host, 480, 100)
                "
                :disabled="
                  !settings.host ||
                    (settings.host && settings.host.length == 0) ||
                    disableJourneyInputs
                "
              >
                <i
                  class="mdi add-icon"
                  :class="
                    checkNodeType('Host')
                      ? 'mdi-rotate-3d-variant text-success'
                      : 'mdi-plus-circle-outline'
                  "
                >
                </i>
              </button> -->
            </div>
            <p
              class="h5 my-2"
              style="color: DODGERBLUE; font-size: 14px"
              v-if="showHostsUnpermittedUserTypeMessage"
            >
              <b-icon icon="info-circle"></b-icon>
              {{ unpermittedUserTypeMessage }}
            </p>
            <p
              class="h5 my-2"
              style="color: DODGERBLUE; font-size: 14px"
              v-if="getHostNoteMessage"
            >
              <b-icon icon="info-circle"></b-icon> {{ getHostNoteMessage }}
            </p>
            <b-modal
              id="hostSettings"
              scrollable
              hide-footer
              hide-header
              size="md"
            >
              <div class="modal-header-group">
                <span class="host-modal-header-title">Host Settings</span>
                <svg
                  style="float: right"
                  @click="$bvModal.hide('hostSettings')"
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

              <div class="host-modal-body">
                <b-form-group>
                  <b-form-checkbox
                    id="allow_select_idk"
                    v-model="settings.allow_not_select_host"
                    class="hostSettingsCheckbox"
                    :disabled="
                      touch_mode &&
                        getHostOptions &&
                        getHostOptions.isDisabledAllowNotSelectHost
                    "
                  >
                    Allow the users to select "I don't know my host" for their
                    visit.
                  </b-form-checkbox>

                  <!-- show & disable if expected scan on area with current journey  -->
                  <p
                    class="allow_not_select_host"
                    v-if="
                      touch_mode &&
                        getHostOptions &&
                        getHostOptions.isDisabledAllowNotSelectHost &&
                        settings.allow_not_select_host
                    "
                  >
                    <b>Note: </b>You can uncheck it, if no related expected
                    visits exist.
                  </p>

                  <b-form-checkbox
                    id="notify_host"
                    class="hostSettingsCheckbox"
                    v-model="settings.notify_host"
                  >
                    Notify the host when there is any visitor to him.
                  </b-form-checkbox>
                </b-form-group>
              </div>

              <div class="host-modal-footer">
                <button class="saveBtn" @click="$bvModal.hide('hostSettings')">
                  Save
                </button>
              </div>
            </b-modal>
          </template>
          <!-- end::Host -->

          <!-- start::Attendance Mode -->
          <template v-if="touch_mode && showAttendanceModes">
            <div class="title-wrapper d-flex align-items-center mb-1">
              <label for="attendanceMode" class="mb-0">Attendance Mode</label>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              <multiselect
                id="attendanceMode"
                v-model="settings.attendance_mode"
                :options="attendanceModesOptions"
                placeholder="Select mode.."
                :show-labels="false"
                label="name"
                trackBy="id"
                :disabled="disableAttendanceMode || disableJourneyInputs"
                @input="changeAttendanceModeVal"
              >
                <template slot="option" slot-scope="props">
                  <div class="option__desc">
                    <span class="option__name font-weight-bold">{{
                      props.option.name
                    }}</span>
                  </div>
                </template>
              </multiselect>
              <!-- <button
                class="btn p-0 mx-2"
                @click="
                  checkNodeType('Attendance Mode')
                    ? editNode('Attendance Mode', settings.attendance_mode)
                    : addNode(
                        'Attendance Mode',
                        settings.attendance_mode,
                        880,
                        100
                      )
                "
                :disabled="!settings.attendance_mode || disableJourneyInputs || disableAttendanceMode"
              >
                <i
                  class="mdi add-icon"
                  :class="
                    checkNodeType('Attendance Mode') && !disableJourneyInputs && !disableAttendanceMode
                      ? 'mdi-rotate-3d-variant text-success'
                      : 'mdi-plus-circle-outline'
                  "
                />
              </button> -->
            </div>
            <p
              v-if="showAttendanceModesMessage"
              class="h5 my-2"
              style="color: DODGERBLUE; font-size: 14px"
            >
              <b-icon icon="info-circle"></b-icon> {{ attendanceModesMessage }}
            </p>

            <p
              v-if="disableAttendanceMode"
              class="h5 my-2"
              style="color: DODGERBLUE; font-size: 14px"
            >
              <b-icon icon="info-circle"></b-icon> {{ disabledAttendanceModeMessage }}
            </p>
          </template>
          <!-- end::Attendance Mode -->

          <!-- output -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="output" class="mb-0">Output</label>
            <button
              v-if="outputSetting"
              :disabled="disableJourneyInputs"
              class="bx bx-cog ml-1 settings-icon"
              @click="openSetting('Output')"
            ></button>
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <multiselect
              id="output"
              v-model="output"
              :options="outputs"
              placeholder="select output.."
              :show-labels="false"
              :hideSelected="true"
              @input="
                checkNodeType('Output')
                  ? editNode('Output', output)
                  : addNode('Output', output, 600, 100)
              "
              multiple
              trackBy="name"
              label="name"
              :disabled="!userType || disableJourneyInputs"
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Output')
                  ? editNode('Output', output)
                  : addNode('Output', output, 600, 100)
              "
              :disabled="!output || (output && output.length == 0) || disableJourneyInputs"
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Output')
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <!-- notification -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="notification" class="mb-0">Notification</label>
            <button
              v-if="notification && notification.length"
              :disabled="disableJourneyInputs"
              class="bx bx-cog ml-1 settings-icon"
              @click="openSetting('Notification')"
            ></button>
          </div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="notification"
              v-model="notification"
              :options="notifications"
              placeholder="select notification.."
              :show-labels="false"
              :hideSelected="true"
              @input="
                checkNodeType('Notifications')
                  ? editNode('Notifications', notification)
                  : addNode('Notifications', notification, 720, 100)
              "
              multiple
              trackBy="name"
              label="name"
              :disabled="!userType || disableJourneyInputs"
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Notifications')
                  ? editNode('Notifications', notification)
                  : addNode('Notifications', notification, 720, 100)
              "
              :disabled="
                !notification || (notification && notification.length == 0) || disableJourneyInputs
              "
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Notifications')
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
          <!-- feedback -->
          <div class="title-wrapper d-flex align-items-center mb-1">
            <label for="feedback" class="mb-0">Feedback </label>
            <button
              v-if="feedbackSetting"
              :disabled="disableJourneyInputs"
              class="bx bx-cog ml-1 settings-icon"
              @click="openSetting('Feedback')"
            ></button>
          </div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <multiselect
              id="feedback"
              v-model="feedback"
              :options="feedbacks"
              placeholder="select feedback.."
              multiple
              trackBy="name"
              label="name"
              :show-labels="false"
              @input="
                checkNodeType('Feedback')
                  ? editNode('Feedback', feedback)
                  : addNode('Feedback', feedback, 840, 100)
              "
              :hideSelected="true"
              :disabled="!userType || disableJourneyInputs"
            />
            <!-- <button
              class="btn p-0 mx-2"
              @click="
                checkNodeType('Feedback')
                  ? editNode('Feedback', feedback)
                  : addNode('Feedback', feedback, 840, 100)
              "
              :disabled="!feedback || (feedback && feedback.length == 0) || disableJourneyInputs"
            >
              <i
                class="mdi add-icon"
                :class="
                  checkNodeType('Feedback')
                    ? 'mdi-rotate-3d-variant text-success'
                    : 'mdi-plus-circle-outline'
                "
              >
              </i>
            </button> -->
          </div>
        </div>
      </div>
      <div id="flowchart" class="w-100">
        <div
          class="d-md-flex justify-content-between align-items-center digram-config p-2"
          style="border: 1px solid #f8f8fb"
        >
          <div class="d-flex align-items-center my-2">
            <label v-if="userType" class="mb-0 mr-3" for="scale">Scale</label>
            <b-form-input
              size="sm"
              v-if="userType"
              id="scale"
              type="number"
              min="0.1"
              step="0.1"
              v-model.number="scene.scale"
            />
          </div>
          <div>
            <button
              @click="onBuilderSubmit"
              :disabled="getLoading"
              pill
              class="submit-btn btn btn-primary px-4 no-wrap btn-sm"
              size="md"
            >
              <i
                v-if="getLoading"
                class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
              ></i>
              <span v-else>
                {{
                  currentRoute == "updateFlow"
                    ? "Update Journey Builder"
                    : "Save Journey Builder"
                }}
              </span>
            </button>
            <router-link to="/journeys" custom v-slot="{ navigate }">
              <button
                @click="navigate"
                class="btn btn-outline-primary px-3 ml-4 btn-sm my-2"
              >
                Cancel
              </button>
            </router-link>
          </div>
        </div>
        <light-flowchart
          class="flowchart-wrapper"
          :scene.sync="scene"
          @nodeDelete="nodeDelete"
        />
      </div>
    </div>
    <!-- settings modal   -->
    <b-modal
      id="setting_modal"
      scrollable
      size="md"
      ref="modal"
      hide-footer
      :title="`${modalTitle} Settings`"
    >
      <form ref="form">
        <div v-for="setting in getchildSettings" :key="setting.id">
          <!-- user type settings  -->
          <div v-if="setting.parent_id == 1 && modalTitle == 'Feedback'">
            <label class="user-type-setting-label" style="font-size: 0.9rem">{{
              setting.label
            }}</label>
            <b-form-textarea
              v-model="settings[setting.name]"
              placeholder="Enter text..."
              rows="1"
            ></b-form-textarea>
            <br />
          </div>
          <!-- feedback settings  -->
          <div v-if="setting.parent_id == 32 && modalTitle == 'Feedback'">
            <div class="d-flex align-items-center mb-3"></div>
          </div>
          <!-- output settings  -->
          <div
            v-if="
              (setting.parent_id == 7 ||
                setting.id == 61 ||
                setting.id == 73 ||
                setting.id == 72 ||
                setting.id == 62) &&
                modalTitle == 'Output'
            "
          >
            <div
              class="title-wrapper d-flex align-items-center mb-3"
              v-if="setting.type == 'string'"
            >
              <label
                class="mb-0 font-weight-normal no-wrap mr-3"
                style="width: 300px"
                >{{ setting.label }}</label
              >
              <multiselect
                v-model="settings[setting.name]"
                :options="optionsWeigand"
                placeholder="select .."
                multiple
                trackBy="name"
                label="name"
                :show-labels="false"
                :hideSelected="true"
              />
            </div>
            <div
              class="d-flex align-items-center mb-3"
              v-if="setting.type == 'boolean' || setting.type == 'Boolean'"
            >
              <label
                class="mb-0 font-weight-normal no-wrap mr-3"
                style="width: 180px"
                >{{ setting.label }}</label
              >
              <b-form-checkbox
                switch
                size="lg"
                v-model="settings[setting.name]"
              ></b-form-checkbox>
            </div>
          </div>
          <!-- checks settings  -->
          <div
            v-if="
              (setting.parent_id == 3 || setting.parent_id == 75) &&
                modalTitle == 'Check'
            "
          >
            <div
              class="d-flex align-items-center mb-3"
              v-if="setting.type == 'float' && isTemperature"
            >
              <label
                for="checksSetting"
                class="mb-0 font-weight-normal no-wrap input-label mr-4"
                >{{ setting.label }}</label
              >
              <input
                v-if="companyTemp == 'c'"
                id="checksSetting"
                v-model="settings[setting.name]"
                min="35"
                max="45"
                type="range"
                class="form-control-range"
                step="0.1"
                v-b-tooltip.bottom="parseFloat(settings[setting.name]) + ' C'"
              />
              <input
                v-if="companyTemp == 'f'"
                id="checksSetting"
                v-model="settings[setting.name]"
                min="95"
                max="113"
                type="range"
                class="form-control-range"
                step="0.1"
                v-b-tooltip.bottom="parseFloat(settings[setting.name]) + ' F'"
              />
            </div>
            <div
              class="d-flex align-items-center mb-3"
              v-if="setting.type == 'radio' && isTemperature"
            >
              <label
                for="checksSetting"
                class="mb-0 font-weight-normal no-wrap input-label mr-5"
                >{{ setting.label }}</label
              >
              <div class="flex-row">
                <b-form-radio
                  name="some-radios"
                  v-model="settings[setting.name]"
                  value="sampled"
                  >Sampled</b-form-radio
                >
                <b-form-radio
                  class="mx-3"
                  name="some-radios"
                  v-model="settings[setting.name]"
                  value="rapid"
                  >Rapid</b-form-radio
                >
              </div>
            </div>
            <div
              class="d-flex align-items-center mb-3"
              v-if="setting.type == 'Boolean' && isVaccine"
            >
              <label class="mb-0 font-weight-normal no-wrap mr-4">{{
                setting.label
              }}</label>
              <b-form-checkbox
                switch
                size="lg"
                v-model="settings[setting.name]"
              ></b-form-checkbox>
            </div>
          </div>
          <!-- notification settings  -->
          <div v-if="setting.parent_id == 17 && modalTitle == 'Notification'">
            <div
              class="d-flex align-items-center mb-3"
              v-if="setting.type == 'boolean' && setting.name != 'send_via_sms'"
            >
              <label class="mb-0 font-weight-normal no-wrap mr-4">{{
                setting.label
              }}</label>
              <b-form-checkbox
                switch
                size="lg"
                v-model="settings[setting.name]"
              ></b-form-checkbox>
            </div>
            <div
              class="mb-3"
              v-if="
                setting.type == 'string' && setting.name != 'send_to_email_sms'
              "
            >
              <div class="d-flex align-items-center">
                <label class="mb-0 font-weight-normal no-wrap mr-4">{{
                  setting.label
                }}</label>
                <b-form-input
                  :class="{
                    'is-invalid': $v.settings.send_to_email.$error,
                  }"
                  v-model="settings[setting.name]"
                  name="email"
                  type="email"
                  placeholder="Enter Email"
                  @input="$v.settings.send_to_email.$touch()"
                  :disabled="!settings.send_via_email"
                />
              </div>
              <div class="err-wrapper">
                <div v-if="!$v.settings.send_to_email.required">
                  <span class="text-danger">Email is required.</span>
                </div>
                <div v-else-if="!$v.settings.send_to_email.multiEmail">
                  <span class="text-danger"
                    >Please enter a vaild emails format, separated by
                    comma.</span
                  >
                </div>
              </div>
              <br />
            </div>
          </div>
        </div>
        <template v-if="outputExist && modalTitle == 'Output'">
          <hr />
          <p class="output-spacing">Select when to apply each output:</p>
          <table class="table table-bordered">
            <thead>
              <tr>
                <th class="border">Output</th>
                <th class="border text-center">Sign in</th>
                <th class="border text-center">Sign out</th>
                <th class="border text-center">Check in</th>
              </tr>
            </thead>

            <tbody>
              <tr v-for="el in output" :key="el.name">
                <template v-if="el.name !== 'Save data'">
                  <td class="bold-cell">{{ el.name }}</td>
                  <td class="text-center">
                    <b-form-checkbox
                      size="sm"
                      v-model="el.signIn"
                    ></b-form-checkbox>
                  </td>
                  <td class="text-center">
                    <b-form-checkbox
                      size="sm"
                      v-model="el.signOut"
                    ></b-form-checkbox>
                  </td>
                  <td class="text-center">
                    <b-form-checkbox
                      size="sm"
                      v-model="el.checkIn"
                    ></b-form-checkbox>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
          <p
            class="h5 my-3"
            style="color: #f46a6a; font-size: 16px; font-weight: 400"
            v-if="removeOutput"
          >
            <b-icon icon="info-circle"></b-icon>
            "{{ removeOutput }}" will be removed from the outputs added to this
            flow because you didn't select when it should be applied
          </p>
        </template>
      </form>
      <div class="d-flex justify-content-end align-items-center">
        <button class="btn btn-primary px-3" @click="onSubmitPopupSettings">
          Ok
        </button>
      </div>
    </b-modal>

    <!-- warning -->
    <b-modal
      id="warning_modal"
      scrollable
      size="md"
      ref="modal"
      hide-footer
      hide-header
    >
      <div class="modal-height">
        <slot name="modal-header">
          <div class="headeer">
            <h5 class="modal-title" style="width: 90%">
              <slot name="modal-title" class="">
                <span class="warningTitle"> Warning! </span>
              </slot>
            </h5>
            <div class="header-close-style d-flex align-items-center">
              <div class="closing-design">
                <svg
                  @click="$bvModal.hide('warning_modal')"
                  style="cursor: pointer; margin-right: 20px"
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
          </div>
        </slot>
        <div class="warningMsg">
          Please make sure that if there are users signed into your site
          according to this flow, they are still permitted to access their
          areas, otherwise their visit statuses will be updated to "Auto signed
          out" by the system.
        </div>
      </div>
    </b-modal>
  </section>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import LightFlowchart from "vue-light-flowchart";
import Multiselect from "vue-multiselect";
import store from "@/state/store";
// import ComplianceSettingsForm from "./ComplianceSettings";
import ComplianceSettingsForm from "./CompliancesSettings";
import PageHeader from "@/components/page-header";
import { requiredIf } from "vuelidate/lib/validators";
import { sliceLongString } from "@/utils/mixins/sliceLongString";
import integtationService from "@/services/integration";
import { cloneDeep } from "lodash"

export default {
  title: "Journey Builder",
  name: "SubmitBuilder",
  mixins: [sliceLongString],
  components: {
    Multiselect,
    LightFlowchart,
    ComplianceSettingsForm,
    PageHeader,
  },
  data() {
    return {
      apiStoredNotificationSettings: {},
      onlineComplianceSettings: {},
      onlineComplianceAllowedUserTypes: [
        "REGISTRATION_ALLOWED",
        "PRE_REGISTERED_ONLY",
        "PRE_REGISTRATION_WITH_APPROVAL_REQUIRED",
      ],
      userTypesOptions: [],
      attendanceModesOptions: [],
      hostTypesOptions: [],
      usedUserTypesOptions: [],
      notReqUserTypeExists: false,
      registerationNotRequiredCount: 0,
      regNotReqSelectedOnCurrentFlow: false,
      companyTemp: "",
      isWalkinUserType: false,
      isFaceRecognition: false,
      optionsWeigand: [
        { id: "rfid", name: "RFID" },
        { id: "face_recognition", name: "Face Recognition" },
      ],
      currentRoute: null,
      addFlowRoute: "addFlow",
      addJourneyFlow: "addJourneyFlow",
      updateFlowRoute: "updateFlow",
      journeyName: null,
      journeyId: null,
      name: null,
      description: null,
      scene: {
        centerX: 900,
        centerY: 100,
        scale: 0.9,
        nodes: [],
        links: [],
        orientation: "hor",
        canChangeNodes: true,
        canChangeLinks: false,
      },
      journeyFlowSelection: null,
      journey: null,
      journeyFlow: {},
      createdArr: [],
      checkLinks: [],
      entity_id: null,
      userTypeArray: [],
      dataUserType: "",
      //setting
      modalTitle: null,
      checkSetting: false,
      isTemperature: false,
      isVaccine: false,
      feedbackSetting: false,
      outputSetting: false,
      outputExist: false,
      notificationSetting: false,
      settings: {
        show_user_type: true,
        show_temperature: true,
        show_company_name: true,
        save_scan_image: true,
        show_photo: true,
        show_name: true,
        show_date_time: true,
        check_type: "rapid",
        temperature_threshold: 37.3,
        send_via_email: 0,
        send_to_email: "",
        send_via_sms: 0,
        send_to_email_sms: "",
        host: null,
        attendance_mode: null,
        notify_host: 0,
        allow_not_select_host: 0,
        granted_message: "Welcome",
        denied_message: "Please seek assistance",
        enable_weigand_output: true,
        weigand_output_settings: [{ id: "rfid", name: "RFID" }],
      },
      can_type_email: false,
      // journey settings
      selectedFlow: null,
      userType: null,
      input: null,
      output: null,
      is_reg_not_required: false,
      InputTypes: [
        { id: "facial_recognition", name: "Face Recognition" },
        { id: "rfid", name: "RFID" },
        { id: "qr_code", name: "QR Code" },
      ],
      outputs: [
        {
          id: "door_relay",
          name: "Door relay",
          data: "door_relay",
          signIn: true,
          signOut: false,
          checkIn: true,
        },
        {
          id: "print_badge",
          name: "Print badge",
          data: "print_badge",
          signIn: true,
          signOut: false,
          checkIn: true,
        },
        {
          id: "save_data",
          name: "Save data",
          data: "save_data",
          signIn: true,
          signOut: false,
          checkIn: true,
        },
      ],
      removeOutput: "",
      check: null,
      checks: [
        { id: "temperature_check", name: "Temperature" },
        { id: "mask_check", name: "Mask" },
      ],
      feedback: null,
      feedbacks: [
        { id: "audio_feedback", name: "Audio" },
        { id: "temperature_feedback", name: "Temperature" },
        { id: "light_feedback", name: "Light" },
      ],
      notification: null,
      notifications: [
        { id: "temperature_alert", name: "Temperature Alert" },
        { id: "mask_alert", name: "Mask Alert" },
        { id: "compliance_alert", name: "Compliance Alert" },
      ],
      compliance: null,
      complianceToogle: "daily",
      complianceSettings: [],
      addedNodes: [],
      complianceAddedToDiagram: false,
      touch_mode: false,
      check_register_counter: 0,
      selected_register_not_required: false,
      deleted_user_type_id: [],
      default_selected_register_not_required: null,
      showAttendanceModes: false,
      attendanceModesMessage: "",
      showAttendanceModesMessage: false,
      // attendanceModeUserTypesNames : null,
      unpermittedUserTypeMessage:
        "Removing user types is not allowed if you are not allowed to access them.",
      showHostsUnpermittedUserTypeMessage: false,
      showUserTypeUnpermittedMessage: false,
      disableJourneyInputs: false,
      getJourneyDetails: null,
      getFlowsandTypes: null,
      loading: true,
      disableAttendanceMode: false,
      disabledAttendanceModeMessage:"You don't have access to this attendance mode."
    };
  },
  validations: {
    settings: {
      send_to_email: {
        required: requiredIf(function() {
          return !this.settings.send_via_email ||
            this.settings.send_via_email == 0
            ? false
            : true;
        }),
        multiEmail: function(value) {
          // eslint-disable-next-line no-useless-escape
          return !this.settings.send_via_email ||
            this.settings.send_via_email == 0
            ? true
            : /^(\s?[^\s,]+@[^\s,]+\.[^\s,]+\s?,)*(\s?[^\s,]+@[^\s,]+\.[^\s,]+)$/.test(
                value
              );
        },
      },
    },
  },
  watch: {
    "settings.send_via_email"(value) {
      if (!value) {
        this.settings.send_to_email = "";
      }
    },
    "settings.host"(hosts) {
      const currHosts = JSON.parse(JSON.stringify(this.settings.host));
      if (currHosts && !currHosts.length) {
        this.removeNodeAfterClearInput(hosts, "Host");
      }
    },
    "settings.attendance_mode"() {
      if (!this.settings.attendance_mode) {
        this.removeNodeAfterClearInput(
          this.settings.attendance_mode,
          "Attendance Mode"
        );
      }
    },
    "scene.nodes"(nodes) {
      const nodesList = JSON.parse(JSON.stringify(nodes));
      const checkLastIndex = nodesList.length > 0 && nodesList.slice(-1)[0];
      nodesList.length > 0
        ? nodesList.map((node) => {
            // check compliance added to digram
            if (node.type == "Compliance") {
              this.complianceAddedToDiagram = true;
            }
            // check index
            let move = this.moveElementIndex;
            let elementIndex = nodesList.indexOf(node);
            switch (node.type) {
              case "User Type":
                return move(nodesList, elementIndex, 0);
              case "Input":
                return move(nodesList, elementIndex, 1);
              case "Checks":
                return move(nodesList, elementIndex, 2);
              case "Compliance":
                return move(nodesList, elementIndex, 3);
              case "Output":
                return move(nodesList, elementIndex, 4);
              case "Notifications":
                return move(
                  nodesList,
                  elementIndex,
                  checkLastIndex.type == "Feedback"
                    ? nodesList.length - 2
                    : nodesList.length + 1
                );
              case "Feedback":
                return move(nodesList, elementIndex, nodesList.length + 1);
              default:
                null;
            }
          })
        : [];
    },
    userType(userType) {
      let isNotPermittedFound = false;

      this.showAttendanceModes = false;
      this.selected_register_not_required = false;
      this.disableJourneyInputs = true;

      this.disableRegistrationNotRequiredOption();

      // check if walkin user is selected
      // this.isWalkinUserType = userType.find((item) => !!item.is_walkin_user_type);

      // remove node after empty input
      const type = userType;
      if (userType?.length != 0) {
        this.scene.nodes.length > 0 &&
          this.removeNodeAfterClearInput(type, "User Type");
        this.dataUserType = "";
        userType?.forEach((type) => {
          // Show attendance mode flag
          if (type.pre_registration_method == "PRE_REGISTERED_BY_ADMIN") this.showAttendanceModes = true;
          // else if(type.children?.length){
          //   // Check for children of selected user type if any has pre_registered_by_admin usertype
          //   const isChildPreRegByAdmin = this.userTypesOptions?.some(userType => userType?.parent_id == type?.id && userType?.is_used != 1 && userType?.pre_registration_method == "PRE_REGISTERED_BY_ADMIN")
          //     if(isChildPreRegByAdmin) this.showAttendanceModes = true;
          // }

          if(this.disableJourneyInputs){
            //Check if all selected user types are disabled (Not permitted)
            if (type.is_permitted) this.disableJourneyInputs = false;
            else{
              //Filter children for the current type  
              const userTypeChildren = this.getFlowsandTypes.userTypes?.filter(userType => userType.parent_id == type.id)
              //Check if any of the child is permitted && not used in other flow
              const isAllowed = userTypeChildren?.find(userType => userType?.is_permitted && userType?.is_used === 0)
              if(isAllowed) this.disableJourneyInputs = false;
            }
          }
          this.dataUserType += this.userTypeArray[type.name] + ",";

          if (type.pre_registration_method == "REGISTRATION_NOT_REQUIRED") {
            this.selected_register_not_required = true;
            type.register_not_required = true;
            this.default_selected_register_not_required = type;
          }

          //Disable previously selected user type was disabled
          if (type?.is_permitted === false) {
            isNotPermittedFound = true;
            type.$isDisabled = true;
          }
        });

        if (isNotPermittedFound) this.showUserTypeUnpermittedMessage = true;
        else this.showUserTypeUnpermittedMessage = false;
      } else {
        this.disableJourneyInputs = false;
        this.removeNodeAfterClearInput(type, "User Type");
        this.userType = null;
      }
      this.checkUserTypesWithModes()
    },
    input(input) {
      this.isFaceRecognition = input.find(
        (item) => item.name == "Face Recognition"
      );

      const inputValue = JSON.parse(JSON.stringify(input));
      this.removeNodeAfterClearInput(inputValue, "Input");
    },
    check(check) {
      // remove node after clear check input
      const inputValue = JSON.parse(JSON.stringify(check));
      this.removeNodeAfterClearInput(inputValue, "Checks");
      // check settings
      let flag = false;
      let isTemperature = false;
      let isVaccine = false;
      this.checkSetting = false;
      this.isTemperature = false;
      this.isVaccine = false;
      if (check) {
        for (let i = 0; i < check.length; i++) {
          if (
            check[i].name == "Temperature" ||
            check[i].name == "Vaccine Check"
          ) {
            if (check[i].name == "Temperature") {
              isTemperature = true;
            }
            if (check[i].name == "Vaccine Check") {
              isVaccine = true;
            }
            flag = true;
          }
        }
      }
      if (flag) {
        this.checkSetting = true;
      }
      if (isTemperature) {
        this.isTemperature = true;
      }
      if (isVaccine) {
        this.isVaccine = true;
      }
    },
    compliance(compliance) {
      // remove node after clear compliance input
      const inputValue = JSON.parse(JSON.stringify(compliance));
      this.removeNodeAfterClearInput(inputValue, "Compliance");
      // settings
      this.complianceSettings =
        compliance &&
        compliance.map((compliance) => {
          const { getJourneyDetails } = this;
          return {
            name: compliance.name,
            id: compliance.id,
            setting: compliance.setting ? compliance.setting : "every_time",
            type: compliance.type
              ? compliance.type
              : getJourneyDetails.journeyFlow.compliance
                  .map((item) => item.id == compliance.id && item.type)
                  .filter(Boolean)
                  .toString(),
          };
        });
    },
    output: {
      handler: function(output) {
        const removeOutput = [];
        this.removeOutput = "";
        this.outputExist = false;
        // remove node after clear compliance input
        const inputValue = JSON.parse(JSON.stringify(output));
        this.removeNodeAfterClearInput(inputValue, "Output");
        // settings
        let flag = false;
        this.outputSetting = false;
        if (output) {
          for (let i = 0; i < output.length; i++) {
            if (
              output[i].name == "Door relay" ||
              output[i].name == "Print badge" ||
              output[i].name == "Save data"
            ) {
              flag = true;
            }
            if (
              output[i].name == "Door relay" ||
              output[i].name == "Print badge"
            ) {
              this.outputExist = true;
            }
            if (
              output[i].name !== "Save data" &&
              !output[i].signOut &&
              !output[i].signIn &&
              !output[i].checkIn
            ) {
              removeOutput.push(output[i].name);
              this.removeOutput = removeOutput.join(", ");
            }
          }
        }
        if (flag) {
          this.outputSetting = true;
        }
      },
      deep: true,
    },
    feedback(feedback) {
      // remove node after clear compliance input
      const inputValue = JSON.parse(JSON.stringify(feedback));
      this.removeNodeAfterClearInput(inputValue, "Feedback");
      // settings
      if (feedback && feedback.length > 0) {
        this.feedbackSetting = true;
      }
    },
    notification(notification) {
      // remove node after clear compliance input
      const inputValue = JSON.parse(JSON.stringify(notification));
      this.removeNodeAfterClearInput(inputValue, "Notifications");
    },
    getHostOptions(hosts) {
      let isNotPermittedFound = false;

      let journeysData = this.getJourneyDetails;
      this.hostTypesOptions = hosts.map((item) => {
        //Unasign parent_id from host user type if parent user type is not permitted(#TODO backend)
        if (item.parent_id) {
          const hostParentUserType = hosts.find(
            (type) => type.id == item.parent_id
          );
          if (hostParentUserType?.is_permitted === false) item.parent_id = null;
        }

        //Disable unpermitted user types
        item.$isDisabled =
          item.is_disabled || item?.is_permitted === false ? true : false;
        return item;
      });

      this.settings.host = hosts?.filter((host) => host.is_selected);

      //Show warning message if previously selected host user type is not permitted
      isNotPermittedFound = this.settings.host.some(host=> host?.is_permitted === false )

      if (journeysData && journeysData.journeyFlow) {
        journeysData.journeyFlow.setting?.forEach((journeySetting) => {
          if (journeySetting.parent_id == "89" || journeySetting.id == "89") {
            //Current selected host user types

            /** Host Refactor ---Begin--- */
            // if (journeySetting.id == "89") {
            //   this.settings.host =
            //     journeySetting.pivot.value != "0"
            //       ? journeySetting.pivot.value
            //       : null;
            //   if (this.settings.host && this.settings.host.length) {
            //     this.settings.host = this.settings.host.split(",");
            //     this.settings.host = this.settings.host.map((hostID) => {
            //       let host = hosts.find((userType) => userType.id == hostID);

            //       //Show warning message if previously selected host user type is not permitted
            //       if (host.is_permitted === false) {
            //         host.$isDisabled = true;
            //         isNotPermittedFound = true;
            //       }

            //       return host;
            //     });
            //   }
            //
            // } else
            /** Host Refactor ---End--- */

            //Host setting ->  Allow "I don't know host" setting
            if (journeySetting.id == "90") {
              this.settings.allow_not_select_host =
                journeySetting.pivot.value == "0" ? false : true;
              journeySetting.pivot.value == "0" ? false : true;
            }
            //Host setting -> 'Notify host' setting
            else if (journeySetting.id == "91") {
              this.settings.notify_host =
                journeySetting.pivot.value == "0" ? false : true;
            }
          }
        });

        if (isNotPermittedFound)
          this.showHostsUnpermittedUserTypeMessage = true;
        else this.showHostsUnpermittedUserTypeMessage = false;
      }
    },
  },
  computed: {
    ...mapGetters("dailyLogbook", ["getUserTypes", "getInputTypes"]),
    ...mapGetters("userType", ["getAllUsersTypes"]),
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("journeyBuilder", [
      "getLoading",
      "getJourneys",
      "getHostOptions",
      "getHostNoteMessage",
      "getJourneyAttendanceModes",
    ]),
    ...mapGetters("compliance", ["getComplianceList"]),
    ...mapGetters("setting", ["getchildSettings"]),
    ...mapGetters("journey", ["getSelectedJourney", "getJourneyList"]),
    watchFlowNodes() {
      const { nodes } = this.scene.diagram;
      return nodes;
    },
    getNodeType() {
      const { nodes } = this.scene;
      return nodes.length > 0 ? nodes.map((node) => node.type) : ["no type"];
    },
    checkRoute() {
      return this.currentRoute == "updateJourney" ||
        this.currentRoute == "addJourney"
        ? true
        : false;
    },
    checkMainNodes() {
      return this.userType &&
        this.userType.length > 0 &&
        ((this.input && this.input.length > 0) || this.touch_mode) &&
        this.feedback &&
        this.feedback.length > 0
        ? true
        : false;
    },
    checkFlowInfo() {
      return this.name && this.description ? true : false;
    },
    getFlows() {
      return Object.keys(this.getFlowsandTypes).length > 0
        ? this.getFlowsandTypes.journeyFlows
        : [];
    },
  },
  methods: {
    ...mapActions("dailyLogbook", ["fetchInputTypes", "fetchUserTypes"]),
    ...mapActions("compliance", ["fetchComplianceList"]),
    ...mapActions("setting", ["fetchChildSettings"]),
    ...mapActions("entity", ["fetchEntityDataById"]),
    ...mapActions("journey", { fetchJourney:'fetchJourneyDetails'}),
    ...mapActions("journeyBuilder", [
      "addJourney",
      "fetchJourneyDetails",
      "updateJourney",
      "fetchJourneysFlowandTypes",
      "fetchJourneyHost",
      "fetchJourneyAttendanceModes",
    ]),
    removeUserTypeHandler(userTypeId) {

      this.userType = this.userType?.filter((type) => type.id != userTypeId);
      this.checkNodeType('User Type')
                  ? this.editNode('User Type', this.userType)
                  : this.addNode('User Type', this.userType, 0, 100)
    },
    removeHostHandler(hostId){
      this.settings.host = this.settings.host?.filter((host) => host.id != hostId);
      this.checkNodeType('Host')
                    ? this.editNode('Host', this.settings.host)
                    : this.addNode('Host', this.settings.host, 480, 100)
    },
    onComplianceSettingsCanceled(previousOnlineCompliancesSettings) {
      this.onlineComplianceSettings = previousOnlineCompliancesSettings;
    },
    onRemoveUserType(selectedUserType) {
      if (
        this.onlineComplianceAllowedUserTypes.indexOf(
          selectedUserType.pre_registration_method
        ) >= 0
      ) {
        for (const key in this.onlineComplianceSettings) {
          this.onlineComplianceSettings[key]?.forEach((compliance) => {
            if (
              compliance.metadata.notification &&
              compliance.metadata.notification.length
            ) {
              compliance.metadata.notification = compliance.metadata.notification.filter(
                (setting) => setting.userTypeId != selectedUserType.id
              );
            }
          });
        }
      }
    },
    onSelectUserType(selectedUserType) {
      //check if selected user type is allowed for online compliance setting
      if (
        this.onlineComplianceAllowedUserTypes.indexOf(
          selectedUserType.pre_registration_method
        ) >= 0
      ) {
        let defaultUserTypeSetting = {
          periodOfTimeToSendBeforeVisit: 1,
          periodOfTimeToSendReminderVisit: 6,
          typeOfTimeToSendBeforeVisit: "Days",
          typeOfTimeToSendReminderVisit: "Hours",
        };
        Object.assign(defaultUserTypeSetting, {
          userTypeId: selectedUserType.id,
          name: selectedUserType.name,
        });

        //Add new user type to all online compliance settings
        for (const key in this.onlineComplianceSettings) {
          this.onlineComplianceSettings[key]?.forEach((compliance) => {
            compliance.metadata.notification.push(defaultUserTypeSetting);
          });
        }
      }
    },
    async checkUserTypesWithModes() {
      // this.showAttendanceModes = false;
      this.attendanceModesMessage = "";
      if (this.userType && this.userType.length) {
        let userTypesNames = [];
        this.userType.map((type) => {
          if (!type.parent_id) {
            if (type.pre_registration_method == "PRE_REGISTERED_BY_ADMIN")
              userTypesNames.push(type.name);
            if (type.children) {
              type.children.map((child) => {
                if (
                  child.is_used != 1 &&
                  child.pre_registration_method == "PRE_REGISTERED_BY_ADMIN"
                )
                  userTypesNames.push(child.name);
              });
            }
          } else {
            if (
              !type.is_used &&
              type.pre_registration_method == "PRE_REGISTERED_BY_ADMIN"
            )
              userTypesNames.push(type.name);
          }
        });
        // }
        if (userTypesNames.length) {
          let uniqueStrings = [...new Set(userTypesNames)];
          let lastUserType = uniqueStrings.pop();
          let userTypesNamesStrings = '"' + uniqueStrings.join('" , "') + '"';
          if (userTypesNamesStrings && userTypesNamesStrings != '""') {
            this.attendanceModesMessage = `This attendance mode will be applied only on the ${userTypesNamesStrings} and "${lastUserType}" users.`;
          } else {
            this.attendanceModesMessage = `This attendance mode will be applied only on the "${lastUserType}" users.`;
          }
          // this.showAttendanceModes = true;
        }
      }
      // if (!this.showAttendanceModes) this.settings.attendance_mode = null;
    },
    updateComplianceMetadata(selectedCompliance) {
      let metadataNotification = [];

      const currentUserTypes = this.userType;
      currentUserTypes?.forEach((userType) => {
        if (
          this.onlineComplianceAllowedUserTypes.indexOf(
            userType.pre_registration_method
          ) >= 0
        ) {
          let defaultUserTypeSetting = {
            periodOfTimeToSendBeforeVisit: 1,
            periodOfTimeToSendReminderVisit: 6,
            typeOfTimeToSendBeforeVisit: "Days",
            typeOfTimeToSendReminderVisit: "Hours",
          };
          Object.assign(defaultUserTypeSetting, {
            userTypeId: userType.id,
            name: userType.name,
          });
          metadataNotification.push(defaultUserTypeSetting);
        }
      });
      const complianceObject = {};
      Object.assign(complianceObject, {
        id: selectedCompliance.id,
        name: selectedCompliance.name,
        setting: "every_time",
        type: selectedCompliance.type,
        metadata: { notification: metadataNotification },
      });

      let type = "";
      switch (complianceObject.type) {
        case "agreement":
          type = "Agreement";
          break;
        case "questionnaire":
          type = "Questionnaire";
          break;
        case "vaccine_document":
          type = "Document - Vaccine/PCR";
      }
      if (this.onlineComplianceSettings[type]) {
        this.onlineComplianceSettings[type].push(complianceObject);
      } else {
        this.onlineComplianceSettings[type] = [complianceObject];
      }
    },
    removeCompliance(selectedCompliance) {
      let type = "";
      switch (selectedCompliance.type) {
        case "agreement":
          type = "Agreement";
          break;
        case "questionnaire":
          type = "Questionnaire";
          break;
        case "vaccine_document":
          type = "Document - Vaccine/PCR";
      }
      if (
        this.onlineComplianceSettings[type] &&
        this.onlineComplianceSettings[type].length > 1
      ) {
        this.onlineComplianceSettings[type] = this.onlineComplianceSettings[
          type
        ].filter((compliance) => {
          return compliance.id != selectedCompliance.id;
        });
      } else {
        delete this.onlineComplianceSettings[type];
      }
    },
    disableRegistrationNotRequiredOption() {
      if (!this.touch_mode) {
        let regNotRequiredItem = {};
        let regNotRequiredItemsCount = 0;
        let selectedUserTypes = this.userType;

        if (selectedUserTypes) {
          //Check if usertype of type 'REGISTERATION_NOT_REQUIRED' is selected
          selectedUserTypes?.forEach((type) => {
            if (type.pre_registration_method == "REGISTRATION_NOT_REQUIRED") {
              regNotRequiredItem = type;
              regNotRequiredItemsCount++;
            }
          });
        }
        // Check if more than one 'Registration not required' user type was
        // selected before disabling touch mode
        if (
          regNotRequiredItemsCount > 1 ||
          (!this.regNotReqSelectedOnCurrentFlow &&
            !this.getFlowsandTypes?.enable_registration_not_required_user_type)
        ) {
          this.userTypesOptions = this.userTypesOptions.map((item) => {
            if (item.pre_registration_method == "REGISTRATION_NOT_REQUIRED") {
              item.$isDisabled = true;
            } else {
              item.$isDisabled = false;
            }
            return item;
          });
        }
        //Disable all other "REGISTERATION_NOT_REQUIRED" type if found a 'registration not required' selected item
        else if (
          this.registerationNotRequiredCount > 1 &&
          Object.keys(regNotRequiredItem).length
        ) {
          this.userTypesOptions = this.userTypesOptions.map((item) => {
            if (
              item.id != regNotRequiredItem.id &&
              item.pre_registration_method == "REGISTRATION_NOT_REQUIRED"
            ) {
              item.$isDisabled = true;
            } else {
              item.$isDisabled = false;
            }
            return item;
          });
        }
        //Enable all items if no "REGISTERATION_NOT_REQUIRED type found in selected usertype
        else if (
          this.registerationNotRequiredCount > 1 &&
          !Object.keys(regNotRequiredItem).length
        ) {
          this.userTypesOptions = this.userTypesOptions.map((item) => {
            item.$isDisabled = false;
            return item;
          });
        }
      } else {
        this.userTypesOptions = this.userTypesOptions.map((item) => {
          item.$isDisabled = false;
          return item;
        });
      }

      if (this.usedUserTypesOptions.length) {
        this.userTypesOptions = this.userTypesOptions.map((item) => {
          let disableItem = this.usedUserTypesOptions.findIndex(
            (type) => type.id == item.id
          );
          if (disableItem >= 0) {
            item.$isDisabled = true;
          }
          return item;
        });
      }

      this.userTypesOptions?.forEach((userType) => {
        if (userType.is_permitted === false) userType.$isDisabled = true;
        //Remove parent_id if the parent user type is not permitted (#TODO from backend)
        if (userType.parent_id) {
          const parentUserType = this.userTypesOptions.find(
            (type) => type.id == userType.parent_id
          );
          if (!parentUserType?.is_permitted) userType.parent_id = null;
        }
      });
    },
    onSubmitPopupSettings() {
      this.$v.$touch();
      const index = [];
      for (let i = 0; i < this.output.length; i++) {
        if (
          this.output[i].name !== "Save data" &&
          !this.output[i].signOut &&
          !this.output[i].signIn &&
          !this.output[i].checkIn
        ) {
          index.push(i);
        }
      }
      for (let i = index.length - 1; i >= 0; i--) {
        this.output.splice(index[i], 1);
      }
      this.$bvModal.hide("setting_modal");
    },
    //setting
    openSetting(title) {
      this.modalTitle = title;
      this.$bvModal.show("setting_modal");
      if (this.output && title == "Output")
        for (let i = 0; i < this.output.length; i++) {
          if (
            this.output[i].name !== "Save data" &&
            !this.output[i].signOut &&
            !this.output[i].signIn &&
            !this.output[i].checkIn
          ) {
            if (this.$route.name != "updateFlow") {
              // add flow
              this.output[i].signOut = false;
              this.output[i].signIn = true;
              this.output[i].checkIn = true;
            } else {
              // edit flow
              this.output[i].signOut = this.output[i].originalSignOut;
              this.output[i].signIn = this.output[i].originalSignIn;
              this.output[i].checkIn = this.output[i].originalCheckIn;
            }
          }
        }
    },
    getTypes() {
      return this.getFlowsandTypes &&
        Object.keys(this.getFlowsandTypes)?.length > 0
        ? this.getFlowsandTypes.userTypes
        : [];
    },
    setJourneyDetails(data) {
      if (this.getJourneyDetails.have_users_signed_in) {
        this.$bvModal.show("warning_modal");
      }
      let journeysData = JSON.parse(JSON.stringify(data));

      (this.scene.nodes = [...journeysData.journeyFlow.diagram.nodes]),
        (this.name = journeysData.journeyFlow.name);
      this.description = journeysData.journeyFlow.description;
      this.journeyId = journeysData.journeyFlow.journey_id;

      this.journeyName = journeysData.journeyFlow.journey.name;
      const journeyData = this.getJourneyDetails;

      // userType
      this.complianceSettings =
        journeyData.compliance &&
        journeyData.compliance.length > 0 &&
        journeyData.compliance.map((compliance) => {
          return {
            name: compliance.name,
            id: compliance.id,
            setting: compliance.setting,
            type: journeysData.journeyFlow.compliance
              .map((item) => item.id == compliance.id && item.type)
              .filter(Boolean)
              .toString(),
          };
        });
      //  if input has single value node.type == "Input" => { name: node.label }
      journeysData.journeyFlow.diagram.nodes &&
        journeysData.journeyFlow.diagram.nodes.length > 0 &&
        journeysData.journeyFlow.diagram.nodes.map((node) => {
          let labelArr =
            node.label &&
            node.label.length > 0 &&
            node.label.split(", ").map((value) => {
              const data =
                value == "Save data"
                  ? "save_data"
                  : value == "Door relay"
                  ? "door_relay"
                  : value == "Print badge"
                  ? "print_badge"
                  : "";
              const itemFound = journeysData.journeyFlow.setting.find(
                (item) => item.name == data
              );

              return {
                data,
                name: value,
                checkIn:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        1
                      )
                    : this.$route.name == "updateFlow" &&
                      node.id == "Output" &&
                      value !== "Save data" &&
                      itemFound &&
                      !itemFound.pivot.metadata
                    ? true
                    : false,
                originalCheckIn:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        1
                      )
                    : this.$route.name == "updateFlow" &&
                      node.id == "Output" &&
                      value !== "Save data" &&
                      itemFound &&
                      !itemFound.pivot.metadata
                    ? true
                    : false,
                signIn:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        3
                      )
                    : this.$route.name == "updateFlow" &&
                      node.id == "Output" &&
                      value !== "Save data" &&
                      itemFound &&
                      !itemFound.pivot.metadata
                    ? true
                    : false,
                originalSignIn:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        3
                      )
                    : this.$route.name == "updateFlow" &&
                      node.id == "Output" &&
                      value !== "Save data" &&
                      itemFound &&
                      !itemFound.pivot.metadata
                    ? true
                    : false,
                signOut:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        4
                      )
                    : false,
                originalSignOut:
                  this.$route.name == "updateFlow" &&
                  node.id == "Output" &&
                  value !== "Save data" &&
                  itemFound &&
                  itemFound.pivot.metadata
                    ? !!JSON.parse(itemFound.pivot.metadata).loginMode.includes(
                        4
                      )
                    : false,
              };
            });
          switch (node.type) {
            case "User Type":
              // eslint-disable-next-line no-case-declarations
              if (this.userType && this.userType.length > 0) {
                const regExists = this.userType.find(
                  (item) =>
                    item.pre_registration_method == "REGISTRATION_NOT_REQUIRED"
                );
                if (regExists) this.is_reg_not_required = true;
                else this.is_reg_not_required = false;
              }
              break;
            case "Input":
              this.input = labelArr;
              break;
            case "Compliance":
              this.compliance = labelArr;
              break;
            case "Checks":
              this.check = labelArr;
              break;
            case "Feedback":
              this.feedback = labelArr;
              break;
            case "Notifications":
              this.notification = labelArr;
              break;
            case "Output":
              this.output = labelArr;
              break;
            default:
              break;
          }
          this.compliance = JSON.parse(
            JSON.stringify(this.getJourneyDetails.journeyFlow.compliance)
          );
        });
      // settings
      for (let i = 0; i < journeysData.journeyFlow.setting.length; i++) {
        if (
          journeysData.journeyFlow.setting[i].name == "temperature_threshold"
        ) {
          const tempSetting = journeysData.journeyFlow.setting[i].pivot.value;
          this.settings.temperature_threshold = tempSetting.replace("f", "");
        }
        if (
          journeysData.journeyFlow.setting[i].parent_id != "" &&
          journeysData.journeyFlow.setting[i].parent_id != 14
        ) {
          if (journeysData.journeyFlow.setting[i].id == 62) {
            this.settings.weigand_output_settings = [];
            let value = journeysData.journeyFlow.setting[i].pivot.value;
            if (value) {
              value = value.split(",");
              for (let i = 0; i < value.length; i++) {
                if (value[i] == "rfid") {
                  this.settings.weigand_output_settings.push({
                    id: "rfid",
                    name: "RFID",
                  });
                }
                if (value[i] == "face_recognition") {
                  this.settings.weigand_output_settings.push({
                    id: "face_recognition",
                    name: "Face Recognition",
                  });
                }
              }
            }
          } else {
            this.settings[journeysData.journeyFlow.setting[i].name] =
              journeysData.journeyFlow.setting[i].pivot.value == 1 &&
              (journeysData.journeyFlow.setting[i].type == "boolean" ||
                journeysData.journeyFlow.setting[i].type == "Boolean")
                ? true
                : journeysData.journeyFlow.setting[i].pivot.value;
          }
        }
      }
    },
    // onSubmit
    onBuilderSubmit() {
      this.$v.$touch();
      if (!this.$v.settings.send_to_email.$error) {
        const journeySettings = JSON.parse(JSON.stringify(this.settings));
        if (journeySettings.weigand_output_settings.length > 0) {
          let value = "";
          for (
            let i = 0;
            i < journeySettings.weigand_output_settings.length;
            i++
          ) {
            if (journeySettings.weigand_output_settings[i].id) {
              value += journeySettings.weigand_output_settings[i].id + ",";
            }
          }
          journeySettings.weigand_output_settings = value;
        } else {
          journeySettings.weigand_output_settings = "rfid";
        }

        if (journeySettings.host) {
          journeySettings.host = journeySettings.host
            .map((host) => {
              return host.id;
            })
            .join(",");
          journeySettings.allow_not_select_host = this.settings
            .allow_not_select_host
            ? "1"
            : "0";
          journeySettings.notify_host = this.settings.notify_host ? "1" : "0";
        }
        if (journeySettings.attendance_mode) {
          journeySettings.attendance_mode = journeySettings.attendance_mode.id;
        }
        journeySettings.card_feedback = true;
        journeySettings.message_feedback = true;
        const { nodes, links } = this.scene;
        this.journeyFlow.jourenyFlowData = {
          name: this.name,
          description: this.description,
          journey_id:
            this.currentRoute == this.addFlowRoute
              ? this.getSelectedJourney.id
              : this.journeyId,
        };
        //Flattern online compliances settings
        let complianceSettingsFlattened = [];
        for (let key in this.onlineComplianceSettings) {
          this.onlineComplianceSettings[key]?.forEach((typeSetting) => {
            complianceSettingsFlattened.push(typeSetting);
          });
        }

        if (this.companyTemp?.toLowerCase() == "f") {
          journeySettings.temperature_threshold =
            ((parseFloat(journeySettings.temperature_threshold) - 32) * 5) / 9;
          journeySettings.temperature_threshold =
            Math.round(journeySettings.temperature_threshold * 10) / 10;
        }

        this.journeyFlow.jourenyFlowSetting = {
          nodes: nodes,
          links: links,
          settings: journeySettings,
          metadata: {},
          compliance: complianceSettingsFlattened,
        };

        if (this.output)
          for (let i = 0; i < this.output.length; i++) {
            if (this.output[i].name !== "Save data") {
              const loginMode = [];
              if (this.output[i].signIn) loginMode.push(3);
              if (this.output[i].signOut) loginMode.push(4);
              if (this.output[i].checkIn) loginMode.push(1);
              if (
                !this.output[i].signOut &&
                !this.output[i].signIn &&
                !this.output[i].checkIn
              ) {
                if (this.$route.name != "updateFlow") {
                  // add flow
                  this.output[i].signOut = false;
                  this.output[i].signIn = true;
                  this.output[i].checkIn = true;
                  loginMode.push(1, 3);
                } else {
                  // edit flow
                  this.output[i].signOut = this.output[i].originalSignOut;
                  this.output[i].signIn = this.output[i].originalSignIn;
                  this.output[i].checkIn = this.output[i].originalCheckIn;
                  if (this.output[i].originalSignIn) loginMode.push(3);
                  if (this.output[i].originalSignOut) loginMode.push(4);
                  if (this.output[i].originalCheckIn) loginMode.push(1);
                }
              }
              this.journeyFlow.jourenyFlowSetting.metadata[
                this.output[i].data
              ] = {
                loginMode,
              };
            }
          }

        // validation
        nodes.length == 0
          ? this.$toast.error(
              "You should add the required nodes on right side",
              {
                position: "top-right",
              }
            )
          : !this.checkMainNodes
          ? this.$toast.error(
              `Journey should have User type${
                this.touch_mode ? "" : ", input"
              } and feedback nodes!`,
              {
                position: "top-right",
              }
            )
          : !this.checkFlowInfo
          ? this.$toast.error(
              "Please enter journey flow name and description!",
              {
                position: "top-right",
              }
            )
          : this.$route.name == "updateFlow"
          ? (this.updateJourney({
              id: this.getJourneyDetails.journeyFlow.id,
              params: { journeyFlow: this.journeyFlow },
              journey_id: this.journeyId,
            }),
            (this.deleted_user_type_id = []))
          : this.addJourney({
              journeyFlow: this.journeyFlow,
              journey_id: this.journeyId,
            });
      } else {
        if (!this.$v.settings.send_to_email.required) {
          this.$toast.error(
            "Your email on notifications settings is required.",
            {
              position: "top-right",
            }
          );
        } else if (!this.$v.settings.send_to_email.email) {
          this.$toast.error(
            "Your email on notifications settings is not valid, please enter a valid email",
            {
              position: "top-right",
            }
          );
        }
      }
    },
    // links
    addDynamicLinks(nodes) {
      let nodesList = JSON.parse(JSON.stringify(nodes));
      let nodesValue =
        nodesList.length > 0 &&
        nodesList.slice(nodesList.length - 2, nodesList.length);
      if (nodesValue.length > 1) {
        this.scene.links.push({ nodes: [nodesValue[0].id, nodesValue[1].id] });
      }
    },
    moveElementIndex(arr, fromIndex, toIndex) {
      let element = arr[fromIndex];
      arr.splice(fromIndex, 1);
      arr.splice(toIndex, 0, element);
    },
    getIndexOfArr(arr, element) {
      arr.indexOf(element);
    },
    // nodes
    nodeObject(type, label, y, x) {
      return {
        id: type,
        x: -700 + (x ? x : 0),
        y: -80 + (y ? y : 0),
        type: type,
        data: this.checkArray(label)
          ? label.map((value) => value.id).join(",")
          : label.id,
        label: this.checkArray(label)
          ? label.map((value) => value.name).join(", ")
          : label.name,
      };
    },
    addNode(type, label, y, x) {
      if (type == "Checks") {
        //Check if mask is selected
        const isMaskCheck = this.check?.find((item) => item.name == "Mask");
        this.settings.mask_check = isMaskCheck ? true : false;

        //Check if temperature is selected
        const isTemperatureCheck = this.check?.find(
          (item) => item.name == "Temperature"
        );
        this.settings.temperature_check = isTemperatureCheck ? true : false;
      }

      Math.max(
        0,
        ...this.scene.nodes
          .filter((link) => Number.isFinite(link.id))
          .map((link) => link.id)
      );

      switch (type) {
        case "User Type":
          return this.scene.nodes.splice(
            0,
            0,
            this.nodeObject(type, label, y, x)
          );
        // return ""
        case "Input":
          return this.scene.nodes.splice(
            1,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Checks":
          return this.scene.nodes.splice(
            2,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Compliance":
          return this.scene.nodes.splice(
            3,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Host":
          return this.scene.nodes.splice(
            4,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Attendance Mode":
          return this.scene.nodes.splice(
            5,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Output":
          return this.scene.nodes.splice(
            6,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Notifications":
          return this.scene.nodes.splice(
            7,
            0,
            this.nodeObject(type, label, y, x)
          );
        case "Feedback":
          return this.scene.nodes.push(this.nodeObject(type, label, y, x));
        default:
          null;
      }
    },
    editNode(type, label) {
      //Check if mask is selected
      const isMaskCheck = this.check?.find((item) => item.name == "Mask");
      this.settings.mask_check = isMaskCheck ? true : false;

      //Check if temperature is selected
      const isTemperatureCheck = this.check?.find(
        (item) => item.name == "Temperature"
      );
      this.settings.temperature_check = isTemperatureCheck ? true : false;

      const { nodes } = this.scene;
      let objIndex = nodes.findIndex((obj) => obj.type == type); // get index
      let idsArr = this.checkArray(label) // we get journey inputs with ids to assign them to key data
        ? this.getJourneyInputData(nodes[objIndex].type).map((item) =>
            label.map((label) => label.name == item.name && item.id)
          )
        : label.id; // get update label id
      let labelIds = this.checkArray(idsArr)
        ? idsArr
            .map((ids) => [...new Set(ids)].filter(Boolean))
            .filter(function(el) {
              return (el != el.length) != 0;
            })
        : idsArr; // remove duplicated values

      this.currentRoute == this.addFlowRoute
        ? (nodes[objIndex].data = this.checkArray(label)
            ? label.map((value) => value.id).join(",")
            : label.id)
        : (nodes[objIndex].data = this.checkArray(label)
            ? labelIds.join(",")
            : labelIds); // set data
      nodes[objIndex].label = this.checkArray(label) // set label
        ? label.map((value) => value.name).join(", ")
        : label.name;
    },
    getJourneyInputData(inputType) {
      switch (inputType) {
        case "User Type":
          return this.getTypes();
        case "Input":
          return this.InputTypes;
        case "Checks":
          return this.checks;
        case "Host":
          return this.settings.host;
        case "Attendance Mode":
          return this.settings.attendance_mode;
        case "Output":
          return this.outputs;
        case "Notifications":
          return this.notifications;
        case "Feedback":
          return this.feedbacks;
        case "Compliance":
          return this.complianceSettings;
        default:
          [];
      }
    },
    removeNodeAfterClearInput(input, type) {
      if (input == null || (input && input.length == 0)) {
        this.scene.nodes.map((item) => {
          item.type == type &&
            this.removeParticularItem(this.scene.nodes, item);
          this.scene.links.map((link) => {
            (link.nodes[0] == type || link.nodes[1] == type) &&
              this.removeParticularItem(this.scene.links, link);
          });
        });
      }
      if (type == "Compliance") {
        this.complianceAddedToDiagram = false;
      }
      if (type == "Checks") {
        const isMaskCheck = this.check?.find((item) => item.name == "Mask");
        const isTemperatureCheck = this.check?.find(
          (item) => item.name == "Temperature"
        );
        if (!isMaskCheck && !isTemperatureCheck) {
          this.settings.mask_check = false;
          this.settings.temperature_check = false;
        }
      }
    },
    removeParticularItem(arr, value) {
      let itemIndex = arr.indexOf(value);
      arr.splice(itemIndex, 1);
    },
    getArraysIntersection(arr, arr2) {
      return arr.filter((n) => {
        return arr2.indexOf(n) !== -1;
      });
    },
    clearFlowInputs() {
      this.input = null;
      this.check = null;
      this.compliance = null;
      this.output = null;
      this.feedback = null;
      this.notification = null;
      this.settings.host = null;
      this.settings.attendance_mode = null;
    },
    nodeDelete(id) {
      switch (id) {
        case "User Type":
          this.userType = null;
          break;
        case "Input":
          this.input = null;
          break;
        case "Checks":
          this.check = null;
          break;
        case "Host":
          this.settings.host = null;
          break;
        case "Attendance Mode":
          this.settings.attendance_mode = null;
          break;
        case "Compliance":
          this.complianceAddedToDiagram = false;
          this.compliance = null;
          break;
        case "Output":
          this.output = null;
          break;
        case "Feedback":
          this.feedback = null;
          break;
        case "Notifications":
          this.notification = null;
          break;
        default:
          break;
      }
      // this.userType && this.addDynamicLinks(this.scene.nodes);
    },
    checkArray(arr) {
      return Array.isArray(arr);
    },
    checkNodeType(type) {
      return this.getNodeType.includes(type) ? true : false;
    },
    deleteComplianceSetting(index) {
      this.compliance.splice(index, 1);
      this.complianceSettings.splice(index, 1);
    },
    setJourneyId(route) {
      if (route == this.addFlowRoute) {
        this.journeyId = this.getSelectedJourney.id;
      }
      if (route == this.addJourneyFlow) {
        this.getJourneys.map((journey) => {
          if (journey.id == this.$route.params.id) {
            this.journeyName = journey.name;
            this.journeyId = journey.id;
          }
        });
      }
    },
    changeAttendanceModeVal(value) {
      if (value) {
        this.showAttendanceModesMessage = true;
        this.checkNodeType('Attendance Mode')
        ? this.editNode('Attendance Mode', this.settings.attendance_mode)
        : this.addNode( 'Attendance Mode',this.settings.attendance_mode, 880, 100)
      } else{ 
        this.showAttendanceModesMessage = false;
      }


    },
  },
  async beforeMount() {
    let journeyId = "";

    let journeySites = [];

    this.setJourneyId(this.$route.name);
    this.currentRoute = this.$route.name;

    if (
      this.currentRoute == this.addFlowRoute ||
      this.currentRoute == this.addJourneyFlow
    ) {
      const { data } = await this.fetchJourney(this.journeyId);
      journeySites = data?.sites?.filter(site=> site.isPermitted && site.isSelected);
      
      this.getFlowsandTypes = await this.fetchJourneysFlowandTypes({
        id: this.journeyId,
        flowId: null,
      });

      this.getFlowsandTypes = this.getFlowsandTypes.data;
    } else if (this.currentRoute == "updateFlow") {
      const flowId = this.$route.params.id;
      const { data } = await this.fetchJourneyDetails(flowId);

      journeySites = data.journeyFlow?.journey?.sites;

      journeyId = data.journeyFlow.journey.id;

      this.getFlowsandTypes = await this.fetchJourneysFlowandTypes({
        id: journeyId,
        flowId,
      });
      this.getFlowsandTypes = this.getFlowsandTypes.data;

      //Get current flow user types
      const currentFlow = this.getFlowsandTypes?.journeyFlows.find(
        (flow) => flow.id == flowId
      );
      this.userType = currentFlow?.user_type;

      this.getJourneyDetails = data;
      this.setJourneyDetails(data);
      this.settings.attendance_mode = data?.attendanceMode || null

      this.changeAttendanceModeVal(this.settings.attendance_mode)
    }

    //Set touch mode
    const touchModeSetting = this.getFlowsandTypes?.journeySettings?.find(
      (item) => item.name == "touch_mode"
    );
    this.touch_mode = touchModeSetting?.pivot.value == 1;

    await this.fetchComplianceList();
    await this.fetchChildSettings();
    await this.fetchUserTypes();
    await this.fetchEntityDataById();

    this.getTypes();

    let entitySettings = store.getters["entity/getEntityDataById"];
    let tempUnit =
      entitySettings?.setting?.filter(
        (setting) => setting.name == "temperature_display_unit_for_company"
      )[0]?.pivot?.value || "c";
    this.companyTemp = tempUnit;

    if (this.companyTemp?.toLowerCase() == "f") {
      this.settings.temperature_threshold =
        parseFloat(this.settings.temperature_threshold) * (9 / 5) + 32;
      this.settings.temperature_threshold =
        Math.round(this.settings.temperature_threshold * 10) / 10;
    }

    //Remove host node if touch mode is disabled or no host selected
    if ((this.touch_mode && !this.settings.host) || !this.touch_mode) {
      this.nodeDelete("Host");
      this.removeNodeAfterClearInput(this.settings.host, "Host");
    }

    //Remove host node if touch mode is disabled or no Pre-registered by admin method
    if (!this.touch_mode || !this.settings.attendance_mode) {
      this.nodeDelete("Attendance Mode");
      this.removeNodeAfterClearInput(
        this.settings.attendance_mode,
        "Attendance Mode"
      );
    }

    if (this.touch_mode) {
      if (this.currentRoute == "updateFlow")
        await this.fetchJourneyHost({
          journeyId: this.journeyId,
          flowId: this.$route.params.id,
        });
      else await this.fetchJourneyHost({ journeyId: this.journeyId });
      await this.checkUserTypesWithModes();
      await this.fetchJourneyAttendanceModes(this.journeyId);

      const wondeIntegrations = await integtationService.getWondeIntegrations();

      this.attendanceModesOptions = this.getJourneyAttendanceModes?.attendanceModes?.filter(mode => !mode.integration_id);

      //Only wonde attendance modes allowed if the integration has at least one of the journey sites
      const wondeAttendanceModes = this.getJourneyAttendanceModes?.attendanceModes?.filter(mode => mode.integration_id);

      wondeAttendanceModes?.forEach(wondeMode=>{
        // Get integration_id from current attendance mode list(linked to wonde)
        const integrationId = wondeMode.integration_id

        // Find that integrationId in the api list from '/directories/wonde' api
        const wonde = wondeIntegrations?.find(mode => mode.id == integrationId)
        let isAllowedIntegration = false;

        // Check if wonde site exists/permitted in the current journey sites  
        isAllowedIntegration = wonde?.site?.some(wondeSite=>{
           return journeySites?.some(site => site.id == wondeSite.id);
          })

        //Add allowed wonde integrations to attendance modes options
        if(isAllowedIntegration) this.attendanceModesOptions.push(wondeMode)        
      })    

      //Check if current attendance mode is permitted ( current mode is permitted if it exists in the attendance mode options)
      const isCurrentModePermitted = this.attendanceModesOptions?.some(mode=> mode.id == this.settings?.attendance_mode?.id)
      if(!isCurrentModePermitted && this.settings?.attendance_mode?.id) this.disableAttendanceMode = true
    } else {
      //Remove host node if touch mode is disabled
      this.removeNodeAfterClearInput(this.settings.host, "Host");
      this.removeNodeAfterClearInput(
        this.settings.attendance_mode,
        "Attendance Mode"
      );
    }

    this.getUserTypes.length > 0 &&
      this.getUserTypes.map((type) => {
        this.userTypeArray[type.name] = type.id;
      });

    this.userTypesOptions = cloneDeep(this.getFlowsandTypes.userTypes);

    //calculate count of user type 'registeration not required' in entity
    this.getUserTypes.map((type) => {
      if (type.pre_registration_method == "REGISTRATION_NOT_REQUIRED") {
        this.registerationNotRequiredCount++;
      }
    });

    /**
     * @usedUserTypesOptions => all user types that are used
     * in another flow in same journey that should be disabled
     */
    this.userTypesOptions?.forEach((type) => {
      //Check if user type is used in the current flow
      let typeExistOnCurrentFlow = -1;
      if (this.userType && this.userType.length) {
        typeExistOnCurrentFlow = this.userType.findIndex(
          (userType) => userType.id == type.id
        );

        // check if registration_not_required is selected in the current flow
        if (!this.regNotReqSelectedOnCurrentFlow) {
          this.regNotReqSelectedOnCurrentFlow = this.userType.find(
            (userType) =>
              userType.pre_registration_method == "REGISTRATION_NOT_REQUIRED"
          );
        }
      }
      if (type.is_used && typeExistOnCurrentFlow < 0) {
        type.$isDisabled = true;
        this.usedUserTypesOptions.push(type);
      }

      //Disable unpermitted user types options
      if (type.is_permitted === false) type.$isDisabled = true;
    });
    this.disableRegistrationNotRequiredOption();

    if (this.$route.name == "updateFlow") {
      //get current flow id
      const currentFlowId = this.$route.params.id;
      const journeyFlowIndex = this.getFlowsandTypes.journeyFlows.findIndex(
        (flow) => flow.id == currentFlowId
      );

      //Store API metadata for usertypes (metadata->notification)
      if (
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance &&
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance
          .length &&
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance[0]
          .pivot &&
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance[0].pivot
          .metadata &&
        JSON.parse(
          this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance[0]
            .pivot.metadata
        ).notification &&
        JSON.parse(
          this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance[0]
            .pivot.metadata
        ).notification.length
      ) {
        this.getFlowsandTypes?.journeyFlows[0]?.compliance?.forEach(
          (compliance) => {
            this.apiStoredNotificationSettings[compliance.id] = JSON.parse(
              compliance.pivot.metadata
            );
          }
        );
      }

      // //Online compliance settings

      const filteredUserTypes = [];
      this.userType?.forEach((type) => {
        if (
          this.onlineComplianceAllowedUserTypes.indexOf(
            type.pre_registration_method
          ) >= 0
        ) {
          filteredUserTypes.push(
            //Remove unwanted values from usertype object
            Object.assign({}, { name: type.name, id: type.id })
          );
        }
      });

      // //Group compliances by their type
      // //Check previously selected compliances data
      if (
        this.getFlowsandTypes &&
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex] &&
        this.getFlowsandTypes.journeyFlows[journeyFlowIndex].compliance
      ) {
        this.getFlowsandTypes?.journeyFlows[
          journeyFlowIndex
        ]?.compliance?.forEach((compliance) => {
          //assign user type name to metadata.notification (#TODO:Remove when user type name is added to metadata)
          /****************************START*********************************/
          let userTypesSettings = [];
          if (
            compliance.pivot &&
            compliance.pivot.metadata &&
            JSON.parse(compliance.pivot.metadata).notification
          ) {
            userTypesSettings = JSON.parse(compliance.pivot.metadata)
              .notification;
            userTypesSettings?.forEach((metadataType) => {
              const userType = filteredUserTypes.find(
                (type) => type.id == metadataType.userTypeId
              );
              if (userType) {
                Object.assign(metadataType, { name: userType.name });
              }
            });
          }
          /****************************END*********************************/
          const complianceObject = {};
          Object.assign(complianceObject, {
            id: compliance.id,
            name: compliance.name,
            type: compliance.type,
            setting: compliance.pivot.check_type,
            metadata: { notification: userTypesSettings },
          });
          let type = "";
          switch (compliance.type) {
            case "agreement":
              type = "Agreement";
              break;
            case "questionnaire":
              type = "Questionnaire";
              break;
            case "vaccine_document":
              type = "Document - Vaccine/PCR";
          }
          if (this.onlineComplianceSettings[type]) {
            this.onlineComplianceSettings[type].push(complianceObject);
          } else {
            this.onlineComplianceSettings[type] = [complianceObject];
          }
        });
      }
    }
    document.getElementById("preloader").style.display = "none";
    document.getElementById("status").style.display = "none";
    this.loading = false;
  },
  mounted() {
    if (
      this.currentRoute == "updateJourney" ||
      this.currentRoute == "updateFlow"
    ) {
      setTimeout(() => {
        document.getElementById("preloader").style.display = "block";
        document.getElementById("status").style.display = "block";
      }, 509);
    } else {
      document.getElementById("preloader").style.display = "none";
      document.getElementById("status").style.display = "none";
    }
    localStorage.removeItem("firstSelectedRegisterType");
    this.entity_id = this.currentEntity.id;
  },
};
</script>
<style lang="scss">
.disabled-tags {
  opacity: 0.6 !important;
  pointer-events: none;
}
div#hostSettings {
  div#hostSettings___BV_modal_content_ {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, 30%);
    width: 491px !important;
    box-shadow: 0px 1px 40px 3px rgba(0, 0, 0, 0.05);
    border-radius: 26px;
    div#hostSettings___BV_modal_body_ {
      padding: 32px 33px 38px 38px !important;
      .modal-header-group {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-bottom: 38px;
        .host-modal-header-title {
          margin-right: 139px;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          color: #000000;
        }
      }
      .custom-checkbox .custom-control-label::before {
        border: 3px solid #000000 !important;
      }
      .custom-checkbox
        .custom-control-input:disabled:checked
        ~ .custom-control-label::before {
        border: transparent !important;
      }
      label.custom-control-label {
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 24px;
        letter-spacing: 0.25px;
        padding-left: 15px;
      }
    }
  }
}

.allow_not_select_host {
  width: 373px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
  text-align: center;
  letter-spacing: 0.25px;
  color: #939393;
  opacity: 0.8;
  margin-bottom: 37px;
}

.hostSettingsCheckbox {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.25px;
  color: #666666;
  margin-bottom: 20px;
}

.saveBtn {
  width: 415px;
  height: 44px;
  background: #103f5e;
  border-radius: 22px;

  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 17px;
  text-align: center;
  letter-spacing: 0.25px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.87);
}

#warning_modal > .modal-dialog.modal-md.modal-dialog-scrollable {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
div#warning_modal___BV_modal_content_ {
  width: 457px;
  //figma height 199 too short
  height: 235px;
  background: #ffffff;
  box-shadow: 0px 1px 40px 3px rgba(0, 0, 0, 0.05);
  border-radius: 13px;
  .modal-body {
    padding: 0 !important ;
    padding-bottom: 0 !important;
  }
  .headeer {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 30px;
    margin-bottom: 26px;
    .warningTitle {
      font-family: "Lato";
      font-style: normal;
      font-weight: 700;
      font-size: 14px;
      line-height: 17px;
      text-align: center;
      color: #c7c7c7;
    }
  }

  .warningMsg {
    color: #495057;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 24px;
    text-align: center;
    margin-right: 26px;
    margin-bottom: 32px;
    margin-left: 26px;
  }
}
.bs-tooltip-bottom .arrow::before {
  border-color: #ffffff !important;
}
p.output-spacing {
  margin-top: 30px;
  margin-bottom: 30px;
  font-weight: 700;
}
td.bold-cell {
  font-weight: 900;
}
.journey-builder {
  background-color: #fff;
  .journey-wrapper {
    font-size: 1.1rem;
  }
  .compliance-checks {
    border: 1px solid #ccc;
  }
  .settings-icon {
    background:transparent;
    border:none;
    padding:unset;
    cursor: pointer;
    font-size: 1.2rem;
    transition: 0.5s;
    color: #818794;
    outline: none;
    &:hover {
      color: #1971c2;
    }
    &:disabled:hover{
      color:#818794;
    }
  }
  .add-icon {
    font-size: 1.8rem;
    color: #103f5e;
    transition: 0.5s;
    &:hover {
      color: #1971c2;
    }
  }
  .dropdown-divider {
    border-top-color: #dddbda;
    margin: 1% 0;
  }
  .journey-select-wrapper {
    width: 70%;
  }
  .journey-inputs-wrapper {
    width: 400px;
    margin-right: 2%;
  }
  // diagram style
  #flowchart {
    position: relative;
    bottom: -30px;
    font-family: "Avenir", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    margin: 0;
    .flowchart-wrapper {
      background-color: #f8f8fb;
      height: 86.5% !important;
    }
    .flowchart-node {
      box-shadow: 0 0 0 2px #dddbda;
      width: 150px !important;
      height: 100px !important;
    }
    .node-type {
      background-color: #fafaf9;
      color: #000;
      border-bottom: 1px solid #dddbda;
    }
    .node-label {
      padding: 0px 10px;
      color: #000;
      text-align: left;
      font-size: 0.7rem;
      font-weight: bold;
      border-color: black;
      margin-top: 5px;
      max-height: 50px;
      overflow: hidden;
    }
    .node-port {
      display: none;
    }
    .node-delete {
      line-height: 15px;
      width: 15px;
      height: 15px;
      color: #103f5e;
      background: #fff;
      border: 1px solid #103f5e;
      &:hover {
        color: #fff;
        background: #103f5e;
      }
    }
  }
}
</style>
