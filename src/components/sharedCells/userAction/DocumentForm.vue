<template>
  <div>
    <div class="form-group">
      <h5 class="title-text mb-3">
        {{
          isOptional
            ? `${vaccineComplianceName.charAt(0).toUpperCase() +
                vaccineComplianceName.slice(1)} (Optional)`
            : vaccineComplianceName.charAt(0).toUpperCase() +
              vaccineComplianceName.slice(1)
        }}
      </h5>

      <div class="user-infocontainer">
        <p
          class="user-info"
          v-if="vaccine_pcr.pivot && vaccine_pcr.pivot.updated_at"
        >
          {{ getDate(vaccine_pcr.pivot.updated_at) }}<b> . </b> By
          {{
            vaccine_pcr.pivot.metadata
              ? vaccine_pcr.pivot.metadata.actionBy
              : "User"
          }}<strong class="strong-txt">
            ({{
              vaccine_pcr.pivot.full_name_action_by
                ? vaccine_pcr.pivot.full_name_action_by
                : "-"
            }})</strong
          >
        </p>
      </div>
      <!-- document  -->
      <div
        v-if="!default_walk_in"
        class="mb-3 d-flex align-items-center document-style"
      >
        <multiselect
          v-if="!vaccine_pcr.document"
          id="document"
          v-model="vaccine_pcr.document"
          :options="vaccine_pcr.documentOptions"
          placeholder="Select a document"
          :show-labels="false"
          label="value"
          :allowEmpty="true"
          :taggable="true"
          deselectLabel
          @select="updateDocumentDetails()"
        />

        <div class="alloverlay-layers" v-if="vaccine_pcr.document">
          <div class="closing-overlay" v-if="vaccine_pcr.document">
            <h4 class="overlay-con">{{ vaccine_pcr.document.value }}</h4>
            <span
              class="overlay-closing"
              @click="
                clearDocument();
                requiredModelsHandler();
              "
            >
              Remove
              <!-- <svg
                width="21"
                height="21"
                viewBox="0 0 21 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                
              >
                <path
                  d="M10.5 0C4.69 0 0 4.69 0 10.5C0 16.31 4.69 21 10.5 21C16.31 21 21 16.31 21 10.5C21 4.69 16.31 0 10.5 0ZM15.8433 14.0467C16.3333 14.5367 16.3333 15.33 15.8433 15.82C15.5867 16.0767 15.2833 16.1933 14.9567 16.1933C14.63 16.1933 14.3033 16.0767 14.07 15.82L10.57 12.32L7.04667 15.82C6.79 16.0767 6.48667 16.1933 6.16 16.1933C5.83333 16.1933 5.50667 16.0767 5.27333 15.82C4.78333 15.33 4.78333 14.5367 5.27333 14.0467L8.79667 10.5233L5.27333 7.02333C4.78333 6.53333 4.78333 5.74 5.27333 5.25C5.76333 4.76 6.55667 4.76 7.04667 5.25L10.57 8.77333L14.0933 5.25C14.5833 4.76 15.3767 4.76 15.8667 5.25C16.3567 5.74 16.3567 6.53333 15.8667 7.02333L12.3433 10.5467L15.8433 14.0467Z"
                  fill="#F46A6A"
                />
              </svg> -->
            </span>
          </div>
          <!-- <div class="note-sep-line"></div> -->
          <ShowDocumentDetails
            :document_file_src="documentFile.img"
            :documentDetails="documentDetails"
          />
        </div>
        <!-- <i
          v-if="vaccine_pcr.document"
          class="mdi mdi-close-thick mx-1 clear-icon"
          @click="clearDocument"
        ></i> -->
      </div>
      <template v-if="!vaccine_pcr.document">
        <div class="info-wrapper text-center">
          <p class="add-docs-msg">
            <template v-if="!default_walk_in" class="text-muted mb-1"
              >Or</template
            >
            add document details manually
          </p>
        </div>
        <!-- vaccine-pcr toggle -->
        <b-form-radio-group
          :class="vaccine_pcr.document && 'disabled-item'"
          class="checkbox-wrapper"
          v-model="vaccine_pcr.vaccine_pcr"
          @change="requiredModelsHandler()"
        >
          <div
            v-if="isPcrEnabled"
            class="
              d-flex
              align-items-center align-content-center
              vaccine-pcrradio
            "
          >
            <b-form-radio value="vaccine">Vaccine</b-form-radio>
            <b-form-radio class="pcr-radio" value="pcr">PCR</b-form-radio>
          </div>
        </b-form-radio-group>

        <!-- vaccine data -->
        <div
          v-if="vaccine_pcr.vaccine_pcr == 'vaccine'"
          class="vaccine-inputs-wrapper"
        >
          <!-- name   -->
          <!-- v-model="vaccine.vaccine_protocol" -->
          <b-form-group :class="vaccine_pcr.document && 'disabled-item'">
            <multiselect
              id="protocols"
              v-model="vaccine_pcr.vaccine_protocol"
              class="protocols-multiselect"
              :options="protocolOptions"
              placeholder="Vaccine Protocol"
              :show-labels="false"
              :allowEmpty="true"
              @input="updateProtocolModel(), requiredModelsHandler()"
            />
            <b-form-input
              id="name"
              v-model="vaccine_pcr.vaccine_name"
              type="text"
              class="input-style"
              placeholder="Vaccine Name"
              :class="{
                'is-invalid':
                  submitted &&
                  validation.vaccine_pcr.vaccine_name.$error &&
                  !isLoading,
                'cursor-stop':
                  vaccine_pcr.vaccine_name &&
                  vaccine_pcr.vaccine_name.length >= 30,
              }"
              maxlength="30"
              @input="requiredModelsHandler()"
            ></b-form-input>
            <div
              v-if="
                submitted &&
                  !validation.vaccine_pcr.vaccine_name.required &&
                  !isLoading
              "
              class="invalid-feedback"
            >
              Vaccine name is required.
            </div>
          </b-form-group>
          <!-- number   -->
          <b-form-group :class="vaccine_pcr.document && 'disabled-item'">
            <b-form-input
              :disabled="
                vaccine_pcr.document &&
                  Object.keys(vaccine_pcr.document).length > 0
              "
              id="number"
              v-model="vaccine_pcr.vaccine_number"
              type="text"
              class="input-style"
              placeholder="Batch Number"
            ></b-form-input>
          </b-form-group>

          <div class="d-flex justify-content-between">
            <!-- given date  -->
            <b-form-group
              :class="vaccine_pcr.document && 'disabled-item'"
              class="w-48"
            >
              <date-picker
                id="vaccine-doc-date"
                :class="{
                  'is-invalid invalid-date-input':
                    submitted &&
                    validation.vaccine_pcr.vaccine_expire_date.$error &&
                    !isLoading,
                }"
                v-model="vaccine_pcr.vaccine_given_date"
                :first-day-of-week="1"
                lang="en"
                placeholder="Date Taken"
                value-type="format"
                format="YYYY-MM-DD"
                :disabledDate="disableDateAfterCurrent"
                :disabled="
                  vaccine_pcr.document &&
                    Object.keys(vaccine_pcr.document).length > 0
                "
                @input="requiredModelsHandler()"
              >
                <i slot="icon-calendar">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                      :fill="
                        vaccine_pcr.vaccine_given_date ? '#103F5E' : '#787878'
                      "
                    />
                  </svg>
                </i>
              </date-picker>
              <div
                v-if="
                  submitted &&
                    !validation.vaccine_pcr.vaccine_given_date.required &&
                    !isLoading
                "
                class="invalid-feedback"
              >
                Vaccine given date is required.
              </div>
            </b-form-group>
            <!-- expire date  -->
            <b-form-group
              :class="vaccine_pcr.document && 'disabled-item'"
              class="w-48"
            >
              <date-picker
                id="expire_date"
                :class="{
                  'is-invalid invalid-date-input':
                    submitted &&
                    validation.vaccine_pcr.vaccine_expire_date.$error &&
                    !isLoading,
                }"
                v-model="vaccine_pcr.vaccine_expire_date"
                :first-day-of-week="1"
                lang="en"
                placeholder="Expiry Date"
                type="datetime"
                value-type="format"
                format="YYYY-MM-DD"
                :disabledDate="disabledExpiredDate"
                :disabled="!vaccine_pcr.vaccine_given_date"
                @input="requiredModelsHandler()"
              >
                <i slot="icon-calendar">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                      :fill="
                        vaccine_pcr.vaccine_given_date ? '#103F5E' : '#787878'
                      "
                    />
                  </svg>
                </i>
              </date-picker>
              <div
                v-if="
                  submitted &&
                    !validation.vaccine_pcr.vaccine_expire_date.required &&
                    !isLoading
                "
                class="invalid-feedback"
              >
                Vaccine expire date is required.
              </div>
            </b-form-group>
          </div>

          <!-- vaccine file upload -->
          <div class="mb-3">
            <div>
              <button
                type="button"
                @click="pickImage"
                class="upload-btn"
                :class="{
                  'file-validation': documentFileErr && !documentFile.img,
                }"
              >
                <b-form-file
                  accept="image/*"
                  id="imagePicker"
                  @change="onFileChange"
                  class="d-none upload-btn"
                  v-model="vaccine_pcr.vaccine_document"
                  @input="requiredModelsHandler()"
                ></b-form-file>
                <div class="d-flex justify-content-between">
                  <p
                    class="mt-3 file-label"
                    :class="{
                      'file-label-img-selected': documentFile.img,
                    }"
                  >
                    Vaccine File
                  </p>
                  <span class="mt-2 paperclip-icon" v-if="!documentFile.img"
                    ><i class="mdi mdi-paperclip mdi-24px"></i
                  ></span>
                </div>
              </button>
              <div v-if="documentFile.img" style="position: relative">
                <img
                  :class="{
                    'img-bg': !documentFile.img,
                    'img-file': documentFile.img,
                  }"
                  :src="documentFile.img"
                />
                <i
                  @click="removeImage()"
                  class="
                      mdi mdi-delete mdi-24px
                      remove-file-icon
                      text-center
                    "
                >
                </i>
              </div>

              <div
                class="file-note-text mt-1"
                v-if="!documentFileErr && !documentFile.img"
              >
                <b>Note: </b>Uploaded image should be .png or .jpg and with max
                size 3MB
              </div>
              <p class="file-err-text mt-1" v-if="documentFileErr">
                Uploaded image should be .png or .jpg and with max size 3MB
              </p>
            </div>
          </div>
        </div>
        <!-- pcr data  -->
        <div
          v-if="vaccine_pcr.vaccine_pcr == 'pcr'"
          class="pcr-inputs-wrapper mt-4"
        >
          <!-- v-model="vaccine_pcr.pcr_result" -->
          <multiselect
            class="mb-3"
            v-model="vaccine_pcr.pcr_result"
            placeholder="PCR Result"
            temperature-label
            id="pcr"
            :options="pcrOptions"
            :show-labels="false"
            label="label"
            track-by="value"
            :allowEmpty="true"
            @input="requiredModelsHandler()"
          />
          <!-- {{ vaccine_pcr.pcr_result }} -->
          <!-- <b-form-checkbox
            class="comp-checkbox"
            v-model="vaccine_pcr.pcr_result"
            disabled
          >
            {{vaccine_pcr.pcr_result}}
          </b-form-checkbox> -->

          <!-- pcr date  -->
          <!-- :disabled="
                vaccine_pcr.document &&
                  Object.keys(vaccine_pcr.document).length > 0
              " -->

          <div class="d-flex justify-content-between">
            <b-form-group>
              <date-picker
                id="pcr_date"
                v-model="vaccine_pcr.pcr_date"
                :class="{
                  'is-invalid invalid-date-input':
                    submitted &&
                    validation.vaccine_pcr.pcr_date.$error &&
                    !isLoading,
                }"
                :first-day-of-week="1"
                lang="en"
                placeholder="Date Taken"
                type="datetime"
                value-type="format"
                format="YYYY-MM-DD"
                :disabledDate="disableDateAfterCurrent"
                @input="requiredModelsHandler()"
              >
                <i slot="icon-calendar">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                      :fill="
                        vaccine_pcr.vaccine_given_date ? '#103F5E' : '#787878'
                      "
                    />
                  </svg>
                </i>
                <div
                  v-if="
                    submitted &&
                      !validation.vaccine_pcr.pcr_date.required &&
                      !isLoading
                  "
                  class="invalid-feedback"
                >
                  PCR date is required.
                </div>
              </date-picker>
            </b-form-group>

            <!-- PCR File (upload) -->
            <div class="mb-3">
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
                  v-model="vaccine_pcr.pcr_document"
                  class="d-none upload-btn"
                  @input="requiredModelsHandler()"
                ></b-form-file>
                <div class="d-flex justify-content-between">
                  <p
                    class="mt-3 file-label"
                    :class="{
                      'file-label-img-selected': pcrFile.img,
                    }"
                  >
                    PCR File
                  </p>
                  <span class="mt-2 paperclip-icon" v-if="!pcrFile.img"
                    ><i class="mdi mdi-paperclip mdi-24px"></i
                  ></span>
                </div>
              </button>
              <div v-if="pcrFile.img" style="position: relative">
                <img
                  :class="{
                    'img-bg': !vaccine_pcr.pcr_document,
                    'img-file': vaccine_pcr.pcr_document,
                  }"
                  :src="pcrFile.img"
                />
                <i
                  @click="removePcrImage()"
                  class="mdi mdi-delete mdi-24px remove-file-icon"
                >
                </i>
              </div>

              <div
                class="file-note-text mt-1"
                v-if="!pcrFileErr && !pcrFile.img"
              >
                <b>Note: </b>Uploaded image should be .png or .jpg and with max
                size 3MB
              </div>
              <p class="file-err-text mt-1" v-if="pcrFileErr">
                Uploaded image should be .png or .jpg and with max size 3MB
              </p>
            </div>
          </div>
        </div>
        <!-- notes  -->
        <b-form-group
          :class="
            vaccine_pcr.document &&
              Object.keys(vaccine_pcr.document).length > 0 &&
              'disabled-item'
          "
        >
          <b-form-textarea
            class="input-style mb-2"
            id="notes"
            v-model="vaccine_pcr.notes"
            type="text"
            placeholder="Document Notes"
            rows="3"
            no-resize
          ></b-form-textarea>
        </b-form-group>
      </template>
    </div>
    <!-- </div> -->
  </div>
</template>

<script>
import moment from "moment";

import Multiselect from "vue-multiselect";
import ShowDocumentDetails from "../../reports/showDocumentDetails/showDocumentDetails.vue";

export default {
  components: { Multiselect, ShowDocumentDetails },
  props: [
    "vaccineComplianceName",
    "vaccine_pcr",
    "submitted",
    "validation",
    "default_walk_in",
    "isOptional",
    "isPcrEnabled",
    "isLoading",
  ],
  data() {
    return {
      pcrOptions: [
        { label: "Negative", value: false },
        { label: "Positive", value: true },
      ],
      protocolOptions: [
        "EU Digital COVID Certificate",
        "NHS (Domestic/International)",
        "Smart Health Card (SHC)",
        "NYS Excelsior Pass & NYS Excelsior Pass Plus",
      ],
      pcrResult: false,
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
      documentDetails: {},
    };
  },
  destroyed() {
    this.vaccine_pcr.document = "";
  },
  methods: {
    updateDocumentDetails(document) {
      this.vaccine_pcr.vaccine_protocol = "";
      this.vaccine_pcr.vaccine_name = "";
      this.vaccine_pcr.vaccine_number = "";
      this.vaccine_pcr.vaccine_given_date = "";
      this.vaccine_pcr.vaccine_expire_date = "";
      this.vaccine_pcr.vaccine_document = "";
      this.vaccine_pcr.pcr_result = "";
      this.vaccine_pcr.pcr_date = "";
      this.vaccine_pcr.pcr_document = "";

      this.requiredModelsHandler();

      const certificateModel = document?.metadata?.certificateModel;
      if (document?.type == "covid_vaccine") {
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
          "Expiry Date": document.expiry_date,
          "Vaccine File": document.metadata.fileAttach,
        };
      } else if (document?.type == "covid_pcr") {
        console.log(document);
        this.documentDetails = {
          "PCR Result": document.name,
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
    requiredModelsHandler() {
      if (this.isOptional) {
        //If a field is filled up ,the rest of the fields must be submitted
        if (
          this.vaccine_pcr.vaccine_pcr == "vaccine" &&
          (this.vaccine_pcr.vaccine_name ||
            this.vaccine_pcr.vaccine_given_date ||
            this.vaccine_pcr.vaccine_expire_date ||
            this.vaccine_pcr.vaccine_document ||
            this.vaccine_pcr.vaccine_protocol)
        ) {
          this.$emit("updateIsOptional", false);
        } else if (
          this.vaccine_pcr.vaccine_pcr == "pcr" &&
          (this.vaccine_pcr.pcr_date ||
            this.vaccine_pcr.pcr_document ||
            this.vaccine_pcr.pcr_result)
        ) {
          this.$emit("updateIsOptional", false);
        } else {
          this.$emit("updateIsOptional", true);
        }
      }
    },
    getDate(date) {
      return moment
        .utc(date)
        .tz(moment.tz.guess())
        .format("DD/MM/YYYY - h:mm A");
    },
    disabledExpiredDate(date) {
      const givenDate = new Date();
      givenDate.setHours(0, 0, 0, 0);
      return date <= givenDate;
    },
    disableDateAfterCurrent(date) {
      return date > new Date();
    },
    clearDocument() {
      this.vaccine_pcr.document = null;
    },
    updateProtocolModel() {
      this.$emit("vaccineProtocolChange", this.vaccine_pcr.vaccine_protocol);
    },
    pickImage() {
      document.getElementById("imagePicker").click();
    },
    onFileChange(e) {
      //Vaccine file
      if (this.vaccine_pcr.vaccine_pcr == "vaccine") {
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
          // this.vaccineUploadedImg = file;
          this.vaccine_pcr.vaccine_document = file;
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
          // this.pcrUploadedImg = file;
          this.vaccine_pcr.pcr_document = file;
        };
        reader.onerror = (evt) => {
          console.error(evt);
        };
      }
    },
    removeImage() {
      this.documentFile.img = "";
      this.isDocumentFileRemoved = true;
      this.vaccine_pcr.vaccine_document = null;
    },
    removePcrImage() {
      this.pcrFile.img = "";
      this.isPcrFileRemoved = true;
      this.vaccine_pcr.pcr_document = null;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep {
  .pcr-inputs-wrapper {
    .mdi-24px.mdi:before {
      margin-left: 14px;
      margin-top: 1px;
    }
    .mdi-paperclip {
      position: relative;
      right: 14px;
    }
  }

  .vaccine-inputs-wrapper {
    .mdi-paperclip {
      position: relative;
      // right: 115px;
    }
  }
  .upload-btn {
    background-color: #f2f2f2;
    color: #000000;
    width: 200px;
    height: 55px;
    border-radius: 4px;
    border: 0;
  }
  .remove-file-icon {
    position: absolute;
    z-index: 5;
    width: 51px;
    height: 39px;
    border-radius: 5px;
    bottom: 6px;
    left: 143px;
    opacity: 0;
    color: #ffffff;
  }
  .remove-file-icon:hover {
    background-color: #666666;
    opacity: 0.8 !important;
    display: block;
  }
  .file-note-text {
    width: 200px;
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

  .file-label {
    margin-left: 15px;
    margin-bottom: 10px;
  }
  .file-label-img-selected {
    color: #3d637c;
    margin-bottom: 15px;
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
  .img-file {
    position: absolute;
    z-index: 4;
    width: 51px;
    height: 38.4px;
    border-radius: 5px !important;
    bottom: 6px;
    left: 143px;
    border: 0px;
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
      position: relative !important;
      top: 2px !important;
      left: 12px;
      font-family: "Lato";
      font-size: 16px !important;
      font-weight: 700;
      line-height: 17px;
      letter-spacing: 0.25px;
      width: 327px !important;
    }
    .multiselect__tags,
    .multiselect__single {
      background-color: #f2f2f2 !important;
      border-radius: 4px;
    }
    .multiselect__placeholder {
      margin-bottom: 10px !important;
      padding-left: 10px !important;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.25px;
    }
  }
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
    font-family: Lato;
    font-size: 16px;
    font-weight: 600;
    line-height: 17px;
    letter-spacing: 0.25px;
    text-align: left;
    color: #f46a6a;
    cursor: pointer;
  }
}

.add-docs-msg {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  /* identical to box height, or 125% */

  letter-spacing: 0.25px;
  margin-top: 35px;
  margin-bottom: 35px;

  color: #666666;

  mix-blend-mode: normal;
}
.title-text {
  color: #bebebe;
  font-weight: bold;
}
.disabled-item {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-style {
  background-color: #f2f2f2;
  border-radius: 4px;
}
.w-48 {
  width: 48%;
}
</style>
<style lang="scss">
div#dashboardActionOne {
  div#dashboardActionOne___BV_modal_content_ {
    width: 491px !important;
    div#dashboardActionOne___BV_modal_body_ {
      padding: 0px !important;
      .first-radiocheck.custom-control.custom-radio {
        // background: green;
        label.custom-control-label {
          position: relative;
          padding-left: 20px;
          padding-top: 0px !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 17px;
          letter-spacing: 0.25px;
          color: rgba(96, 96, 96, 0.87);
          opacity: 0.8;
        }
        .custom-control-input:checked ~ .custom-control-label::after {
          border-radius: 50%;
          background-image: none !important;
          width: 12px !important;
          height: 12px !important;
          background: #103f5e !important;
          position: absolute;
          top: 5.7px;
          left: -20.2px;
        }
        .custom-control-input:checked ~ .custom-control-label {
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
        .custom-control-label::before {
          border-radius: 50%;
          position: absolute;
          width: 20px !important;
          height: 20px !important;
          background: #c7c7c7 !important;
          border-color: #c7c7c7 !important;
          opacity: 0.3 !important;
        }
      }
      input.mx-input {
        height: 55px !important;
        background: #f2f2f2 !important;
        border-radius: 4px;

        border: none !important;
      }
      div#pcr_date {
        width: 207px !important;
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
      input#document,
      input#pcr {
        background: #f2f2f2 !important;
        // width: 100px!important;
        &::placeholder {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 17px !important;
          /* identical to box height, or 106% */

          letter-spacing: 0.25px;

          color: rgba(0, 0, 0, 0.87);

          opacity: 0.8;
        }
      }
      .multiselect__tags {
        height: 55px !important;
        background: #f2f2f2 !important;
        border-radius: 4px !important;
        border: none !important;
        display: flex;
        align-items: center;
        .multiselect__single {
          background: #f2f2f2 !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 17px !important;
          width: 327px !important;
          letter-spacing: 0.25px;
          color: rgba(0, 0, 0, 0.87);

          opacity: 0.8;
        }
        .multiselect__placeholder {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700 !important;
          font-size: 16px !important;
          line-height: 17px !important;
          padding-left: 10px !important;

          letter-spacing: 0.25px;
          opacity: 0.8;
          color: rgba(96, 96, 96, 0.87) !important;
        }
      }
      .vaccine-inputs-wrapper {
        width: 415px;
        margin: auto;
        input#name {
          height: 55px;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;

          position: relative;
          letter-spacing: 0.25px;
          padding-left: 21px;

          color: rgba(0, 0, 0, 0.87);

          opacity: 0.8;
          transition: 0.6s;
          background: #f2f2f2;
          border-radius: 4px;
          border: none;
        }
        input#name::placeholder {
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
        input#name:focus::placeholder {
          top: 4px !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700 !important;
          font-size: 12px !important;
          line-height: 17px !important;
          position: absolute !important;
          letter-spacing: 0.25px !important;

          color: #103f5e !important;

          opacity: 0.8;
        }

        input#number {
          height: 55px;
          background: #f2f2f2;
          border-radius: 4px;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          position: relative;

          letter-spacing: 0.25px;

          color: rgba(0, 0, 0, 0.87);
          padding-left: 21px;

          opacity: 0.8;
          border: none;
        }
        input#number::placeholder {
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 17px;
          position: absolute;
          cursor: text;
          top: 15px;
          transition: transform 0.3s ease;

          letter-spacing: 0.25px;

          color: rgba(96, 96, 96, 0.87);
          padding-left: 0px;

          opacity: 0.8;
        }
        input#number:focus::placeholder {
          top: 4px !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 700 !important;
          font-size: 12px !important;
          line-height: 17px !important;

          letter-spacing: 0.25px !important;

          color: #103f5e !important;

          opacity: 0.8;
        }
        input.mx-input {
          height: 55px !important;
          background: #f2f2f2 !important;
          border-radius: 4px;
          border: none !important;
          padding-left: 21px !important;
        }
        div#vaccine-doc-date {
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
            // padding-left: 9px;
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
        button.upload-btn {
          // width: 309px;
          .paperclip-icon {
            // left: 100px;
          }
        }
      }
      .vaccine-pcrradio {
        margin-left: 13px;
        margin-bottom: 39px;
        label.custom-control-label {
          position: relative;
          padding-left: 20px;
          padding-top: 0px !important;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 17px;
          letter-spacing: 0.25px;
          color: rgba(96, 96, 96, 0.87);
          opacity: 0.8;
        }
        .custom-control-input:checked ~ .custom-control-label::after {
          border-radius: 50%;
          background-image: none !important;
          width: 12px !important;
          height: 12px !important;
          background: #103f5e !important;
          position: absolute;
          top: 5.7px;
          left: -20.2px;
        }
        .custom-control-input:checked ~ .custom-control-label {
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
        .custom-control-label::before {
          border-radius: 50%;
          position: absolute;
          width: 20px !important;
          height: 20px !important;
          background: #c7c7c7 !important;
          border-color: #c7c7c7 !important;
          opacity: 0.3 !important;
        }
        label.custom-control-label {
          padding-left: 20px;
        }
        .pcr-radio.custom-control.custom-radio {
          margin-left: 56px;
        }
      }
    }
  }
}
</style>
