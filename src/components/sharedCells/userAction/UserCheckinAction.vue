<script>
import { mapActions, mapGetters } from "vuex";
import moment from "moment";
// import Multiselect from "vue-multiselect";
import { FormWizard, TabContent, WizardButton } from "vue-form-wizard";
import ComplianceForm from "./ComplianceForm";
import DocumentForm from "./DocumentForm";
import { requiredIf, maxLength } from "vuelidate/lib/validators";
import { debounce } from "lodash";
import CheckedInUserModal from "./CheckedInUserModal.vue";
import attendanceModeService from "@/services/attendanceMode";
import siteService from "@/services/sites";
import integtationService from "@/services/integration";

export default {
  name: "ActionForm",
  components: {
    // Multiselect,
    FormWizard,
    TabContent,
    WizardButton,
    ComplianceForm,
    DocumentForm,
    CheckedInUserModal,
  },
  props: ["parentGrid"],
  data() {
    return {
      siteErrMsg: null,
      vaccineComplianceName: null,
      siteDetails: {},
      siteOptions: [],
      isVaccineRequired: null,
      vaccineProtocolOptions: [],
      vaccineProtocol: null,
      isOptional: false,
      isPcrEnabled: false,
      areaChecksDone: false,
      isAreaSelected: false,
      hideIcon: false,
      checksNote: "",
      documentNotes: "",
      compliancesNotes: [],
      showHostTab: false,
      showReasonTab: false,
      skipTabContent: 0,
      host: null,
      allow_not_select_host: 0,
      journeyFlowId: "",
      isNoHostSelected: false,
      hostOptions: [],
      checksStatus: false,
      notes: "",
      buttonValue: "",
      hideSiteAndArea: false,
      site: null,
      disableSite: false,
      area: null,
      disableArea: false,
      areaOptions: [],
      areaLoading: false,
      mask_check: false,
      isSignedOut: false,
      check_mask: false,
      check_temperature: false,
      valid_temperature: false,
      temperature_threshold: "",
      compliancesStatus: [],
      isCompliancesValid: null,
      currentComplainceValid: null,
      regEmail:
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))$/,
      userSearchLabel: "userName_with_userType",
      documentComplianceId: null,
      scan: {
        temperature: 36,
        temperature_type: "c",
        has_mask: 0,
        area_id: null,
        data_type_id: null,
      },
      visit: {
        user_id: null,
        entity_id: null,
        scan_data_type_id: null,
        timezone: null,
      },
      vaccine_pcr: {
        flow_has_vaccien: null,
        document: null,
        documentOptions: [
          {
            id: 1,
            name: "document_1",
          },
          {
            id: 2,
            name: "document_2",
          },
        ],
        vaccine_pcr: "vaccine",
        vaccine_name: null,
        vaccine_number: null,
        vaccine_given_date: null,
        vaccine_expire_date: null,
        vaccine_document: null,
        vaccine_protocol: null,
        pcr_result: null,
        pcr_document: null,
        pcr_date: null,
        notes: "",
      },
      complinaces: null,
      submitted: null,
      user_id: null,
      default_walk_in: false,
      isDefaultUser: false,
      reason: null,
      attendanceModeReasons: [],
      attendanceCodeInMode: "",
      showModalMessage: null,
      isAttendanceModePermitted: null,
      attendanceModeErrMsg: "",
      userHasVisitToDayInOnOfSites: false,
      hostMessage: "",
      hostErrorMessage: "",
      haveUsersToSelectHost: true,
      dontChangeArea: false,
    };
  },
  validations: {
    vaccine_pcr: {
      vaccine_name: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "vaccine" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.document
          );
        }),
        maxLength: maxLength(30),
      },
      vaccine_given_date: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "vaccine" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.document
          );
        }),
      },
      vaccine_expire_date: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "vaccine" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.document
          );
        }),
      },
      vaccine_document: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "vaccine" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.vaccine_document
          );
        }),
      },
      vaccine_protocol: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "vaccine" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.vaccine_protocol
          );
        }),
      },
      pcr_date: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "pcr" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.document
          );
        }),
      },
      pcr_document: {
        required: requiredIf(function () {
          return (
            this.vaccine_pcr.vaccine_pcr === "pcr" &&
            this.vaccine_pcr.flow_has_vaccien &&
            !this.vaccine_pcr.pcr_document
          );
        }),
      },
      pcr_result: {
        mustBeNegative: function (pcrResult) {
          if (
            !this.vaccine_pcr.document &&
            this.vaccine_pcr.vaccine_pcr === "pcr" &&
            this.vaccine_pcr.flow_has_vaccien
          ) {
            return (
              (pcrResult?.value && this.documentNotes.length >= 20) ||
              pcrResult?.value === false
            );
          }
          return true;
        },
      },
    },
    reason: {
      required: requiredIf(function () {
        return this.showReasonTab;
      }),
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", [
      "getSites",
      "getStatusForArea",
      "getCompliances",
      "getAreaDocuments",
      "getHasVisit",
      // "getCheckInMsg",
      "getLoader",
      "getStatusesForArea",
      "getUserHasVisitTodayOnOneOfSites",
      "getLoading",
      "getSignedInUserVisitDetails",
    ]),
    ...mapGetters("dailyLogbook", ["getScanDataTypes", "getLoadingStatus"]),
    ...mapGetters("authfack", ["currentEntity", "userDetails"]),
    ...mapGetters("journey", ["getJourneyChecks"]),
    ...mapGetters("userType", ["getAvailableHosts"]),
  },
  watch: {
    getSites(sites) {
      let options = [];
      if (this.parentGrid == "notOnSite") {
        options = this.getModalInfo.sitesIds?.map((siteId) =>
          sites.find((site) => site.id == siteId)
        );
      } else {
        options = sites;
      }
      this.siteOptions = options;
    },
    getModalState(state) {
      state == true && this.$bvModal.hide("dashboardActionOne");
    },
    compliancesNotes: {
      handler() {
        this.checkCompliancesValidityOnNotesChange();
      },
      deep: true,
      immediate: true,
    },
    host: {
      handler() {
        if (this.host) {
          this.clearNoUserHost();
        }
      },
    },
    isNoHostSelected: {
      handler() {
        if (this.isNoHostSelected) {
          this.clearHost();
        }
      },
    },
    scan: {
      handler() {
        let scanTempInCelsius = this.scan.temperature;

        if (this.scan.temperature_type == "f") {
          scanTempInCelsius = ((this.scan.temperature - 32) * 5) / 9;
        }

        if (
          this.check_temperature &&
          scanTempInCelsius > +this.temperature_threshold
        ) {
          this.valid_temperature = false;
        } else {
          this.valid_temperature = true;
        }
      },
      deep: true,
      immediate: true,
    },
    getLoader() {
      // console.log("getLoader", getLoader);
    },
    async site(site) {
      this.site = site;
      this.hostMessage = "";
      this.hostErrorMessage = "";
      this.areaLoading = true;
      this.areaOptions = [];
      this.isAttendanceModePermitted = null;
      // site && this.fetchAreasHaskiosks(site.id);
      if (site) {
        this.siteErrMsg = null;
        const { data } = await siteService.checkIfExpectedIsPermitted({
          userId: this.user_id,
          siteId: site.id,
          userTypeId: this.getModalInfo.user
            ? this.getModalInfo?.user?.user_type_id
            : this.getModalInfo?.user_type_id,
        });

        if (data.expected) {
          this.siteErrMsg = data.expected;
          return;
        }
        const response = await siteService.getAreasHaskiosk(site.id);
        this.areaOptions = response.data;
      }
      if (!this.dontChangeArea) this.area = null;
      this.isAreaSelected = false;
      this.submitted = null;
    },
    getJourneyChecks(checks) {
      // console.log('checkssss', checks);
      checks.forEach((check) => {
        if (check.name == "mask_check") {
          this.check_mask = check.value == 1 ? true : false;
        }
        if (check.name == "temperature_check") {
          this.check_temperature = check.value == 1 ? true : false;
        }
        if (check.name == "temperature_threshold") {
          if (
            check.value?.toString()?.toLowerCase().includes("f") ||
            parseFloat(check.value) > 85
          )
            this.temperature_threshold =
              ((parseFloat(check.value) - 32) * 5) / 9;
          else this.temperature_threshold = check.value;
        }
        if (check.name == "host") {
          this.journeyFlowId = check.journey_flow_id;
          if (check.value && check.value != "0") {
            this.showHostTab = true;
            this.skipTabContent++;
          }
        }
        if (check.name == "allow_not_select_host") {
          this.allow_not_select_host = check.value == "1" ? true : false;
        }
        if (check.name == "select_host_permitted") {
          this.haveUsersToSelectHost = check.value == "1" ? true : false;
        }
      });
    },
    async area(area) {
      this.hostMessage = "";
      this.hostErrorMessage = "";
      // console.log('area', area);

      if (area && area.loginMode === "Sign In / Sign Out") {
        this.hostMessage = "Sign in without host";
        this.hostErrorMessage =
          "No users available to be selected as a host and you will not be able to sign the user in.";
      } else if (area && area.loginMode === "Check in only") {
        this.hostMessage = "Check in without host";
        this.hostErrorMessage =
          "No users available to be selected as a host and you will not be able to check the user in.";
      }
      //reset scan checks
      (this.scan = {
        temperature: 36,
        temperature_type: "c",
        has_mask: 0,
        area_id: null,
        data_type_id: null,
      }),
        //reset document
        (this.vaccine_pcr = {
          flow_has_vaccien: null,
          document: null,
          documentOptions: [],
          vaccine_pcr: "vaccine",
          vaccine_name: null,
          vaccine_number: null,
          vaccine_given_date: null,
          vaccine_expire_date: null,
          vaccine_protocol: null,
          vaccine_document: null,
          pcr_result: null,
          pcr_date: null,
          pcr_document: null,
          notes: "",
        }),
        (this.mask_check = false);
      this.showHostTab = false;
      this.showReasonTab = false;
      this.isNoHostSelected = false;
      this.host = null;
      this.areaChecksDone = false;
      this.hideSiteAndArea = false;
      this.checksNote = "";
      this.compliancesNotes = [];
      this.compliancesStatus = [];
      this.complinaces = [];
      this.isCompliancesValid = false;
      this.documentComplianceId = null;
      this.skipTabContent = 1;
      this.attendanceModeReasons = [];
      this.attendanceCodeInMode = "";
      this.reason = null;
      this.isAttendanceModePermitted = null;
      this.clearStausesForArea();
      // console.log(this.getStatusesForArea);
      const wiz_nav = this.$el.querySelector(".wizard-nav-pills");
      if (wiz_nav) {
        this.$el.querySelector(".wizard-nav-pills").style.display = "none";
      }
      let typeArr = [];
      typeArr.push("checks");
      typeArr.push("host");

      if (area && area.id) {
        this.isAreaSelected = true;
        console.log(this.getModalInfo);
        const journeyChecksPayload = {
          userTypeId:
            this.getModalInfo?.scan_data_type_id ||
            !this.getModalInfo?.current_entity
              ? this.getModalInfo.user_type_id
              : this.getModalInfo.current_entity.user_type_id,

          //   userTypeId: this.getModalInfo.user
          // ? this.getModalInfo?.user?.user_type_id
          // : this.getModalInfo?.user_type_id,

          // this.getModalInfo && this.getModalInfo.scan_data_type_id
          //   ? this.getModalInfo.user_type_id
          //   : this.getModalInfo.current_entity ?
          //   this.getModalInfo.current_entity.user_type_id :
          //   this.getModalInfo.user_type_id,

          journeyId: area.journey_id,
          siteId: area.site_id,
          userId:
            this.getModalInfo?.scan_data_type_id ||
            !this.getModalInfo?.current_entity
              ? this.getModalInfo.user_id
              : this.getModalInfo.current_entity.user_id,
          type: typeArr,
        };

        //Check if mask & temperature are required
        const journeyChecks = await this.fetchJourneyChecks(
          journeyChecksPayload
        );

        await this.fetchStatusForArea({
          area_id: area.id,
          user_id: this.user_id,
        });

        // console.log('Journey Flow Id :',this.journeyFlowId || this.getModalInfo.metadata?.journey_flow_id)
        // console.log('Area Id :',this.area.id)
        // console.log("Sign in/out: ",  this.getStatusForArea.signedOut ? 'sign_in' :'sign_out')
        // console.log('User type id :', this.getModalInfo.user?.user_type_id || this.getModalInfo.user_type_id)

        const wondeIntegrations =
          await integtationService.getWondeIntegrations();
        const integration_ids =
          wondeIntegrations?.map((integration) => integration.id) || "";

        if (
          !this.getStatusForArea.signedOut &&
          this.parentGrid == "dashboard"
        ) {
          const { data } = await siteService.validateSignOut({
            visit_id: this.getModalInfo?.scan[0]?.visit_id,
            user_id: this.user_id,
            integration_ids,
          });

          if (data === false) {
            this.$bvModal.hide("dashboardActionOne");
            this.$bvModal.show("attendanceModeDeniedAccess");
            return;
          }
        }

        let attendanceModeReasons;
        const userHasJourney = journeyChecks?.data?.length > 0 ? true : false;

        if (userHasJourney) {
          attendanceModeReasons =
            await attendanceModeService.getReasonsForSignIn({
              type: this.getStatusForArea.signedOut ? "sign_in" : "sign_out",
              integrationIds: integration_ids,
              areaId: this.area?.id,
              userId: this.user_id,
              journeyFlowId:
                this.journeyFlowId ||
                this.getModalInfo.metadata?.journey_flow_id,
              userTypeId:
                this.getModalInfo?.scan_data_type_id ||
                !this.getModalInfo?.current_entity
                  ? this.getModalInfo.user_type_id
                  : this.getModalInfo.current_entity.user_type_id,
            });

          this.attendanceCodeInMode =
            attendanceModeReasons?.data?.attendanceCodeInMode?.id || null;

          attendanceModeReasons?.data?.reasons?.forEach((reason) => {
            if (reason.presented?.length)
              reason.presented?.forEach((presentedReason) =>
                this.attendanceModeReasons.push({
                  name: presentedReason,
                  isPresented: true,
                  reason_id: reason.id,
                  attendance_code: reason.attendance_code,
                })
              );
            else
              this.attendanceModeReasons.push({
                name: reason.name,
                isPresented: false,
                reason_id: reason.id,
                attendance_code: reason.attendance_code,
              });
          });

          //Hide reasons tab if there is only one reason option & select it
          if (this.attendanceModeReasons?.length == 1) {
            this.reason = this.attendanceModeReasons[0];
          } else if (this.attendanceModeReasons?.length > 1) {
            this.showReasonTab = true;
            this.skipTabContent++;
          }
        }

        this.isAttendanceModePermitted =
          attendanceModeReasons?.data?.isAttendanceModePermitted;
        if (this.isAttendanceModePermitted === false) {
          this.attendanceModeErrMsg = this.getStatusForArea.signedOut
            ? "You can't sign this user into this area because you don't have access to the applied attendance mode."
            : "You can't sign this user out from this area because you don't have access to the applied attendance mode.";
          this.areaChecksDone = true;
          return;
        }
        this.isAttendanceModePermitted = true;
        // console.log('Reasons ddl options ',this.attendanceModeReasons)

        this.buttonValue =
          area.loginMode.toLowerCase() == "check in only"
            ? "CHECK IN"
            : "SIGN IN";
        // this.fetchJourneyDetails(area.journey_id).then(res=>console.log(res))
        await this.checkUserHasVisitInArea({
          user_id: this.user_id,
          area_id: area.id,
        });
      }
      this.getScanDataTypes.length > 0 &&
        this.getScanDataTypes.map((scan) => {
          scan.name == "Checked in"
            ? ((this.visit.scan_data_type_id = scan.id),
              (this.scan.data_type_id = scan.id))
            : "check out";
        });
      // fill scan state
      this.scan.area_id = area && area.id ? area.id : "";
      // fill visit state
      this.visit.user_id =
        this.getModalInfo.id ||
        this.getModalInfo.user?.id ||
        this.getModalInfo.user_id;
      this.visit.entity_id = this.currentEntity.id;
      // set time zone
      let userTimezone = moment.tz.guess();
      this.visit.timezone = moment()
        .tz(userTimezone)
        .format("YYYY-MM-DD hh:mm:ss");
      if (area && area.id) {
        await this.fetchAllStatusesForArea({
          areaId: area.id,
          userId: this.user_id,
          userTypeId:
            this.getModalInfo?.scan_data_type_id ||
            !this.getModalInfo?.current_entity
              ? this.getModalInfo.user_type_id
              : this.getModalInfo.current_entity.user_type_id,
          isSignedIn: this.getStatusForArea.signedOut ? 1 : 0,
        });
        // fetch compliance by area
        await this.fetchAreaCompliances({
          area_id: area.id,
          user_id: this.user_id,
        });
        await this.fetchAreaDocument({
          area_id: area.id,
          user_id: this.user_id,
        });
        //Hide navigation bar if no compliances found
        const isSignedOut = this.getStatusForArea.signedOut;
        if (
          (isSignedOut &&
            (this.complinaces.length ||
              this.showHostTab ||
              this.showReasonTab)) ||
          this.showReasonTab
        ) {
          if (this.$el.querySelector(".wizard-nav-pills")) {
            this.$el.querySelector(".wizard-nav-pills").style.display = "flex";
          }
        } else {
          if (this.$el.querySelector(".wizard-nav-pills")) {
            this.$el.querySelector(".wizard-nav-pills").style.display = "none";
          }
        }
        // if (!this.complinaces.length && !this.vaccine_pcr.flow_has_vaccien && !this.showHostTab) {
        // this.$el.querySelector(".wizard-nav-pills").style.display = "none";
        // } else {
        //   this.$el.querySelector(".wizard-nav-pills").style.display = "flex";
        // }
        //Check if scan is expected
        if (this.getModalInfo.expected_visit_time) {
          const currentTime = moment()
            .tz(userTimezone)
            .format("YYYY-MM-DD hh:mm:ss");
          let expected_date = moment(
            this.getModalInfo.expected_visit_time,
            "YYYY-MM-DD hh:mm:ss"
          );
          let epxectedDaysDiff = expected_date.diff(currentTime, "days");

          //Bind host value if expected date is today && host exists on scan
          if (epxectedDaysDiff == 0) {
            //check for host
            const scan = this.getModalInfo.scan[0];
            if (scan.area.id == this.area.id) {
              if (!scan.host) {
                this.isNoHostSelected = true;
              } else {
                await this.findHostName(" ", true);
                this.host = this.hostOptions.find(
                  (host) => host.user_id == scan.host
                );
                // console.log('host', this.host);
              }
            }
          }
        }
      }
      this.areaChecksDone = true;
    },
    getCompliances(data) {
      const convertComplinaces = JSON.parse(JSON.stringify(data));
      this.complinaces =
        convertComplinaces.length > 0
          ? convertComplinaces.map((complinace, i) => {
              this.compliancesNotes[i] =
                complinace.pivot &&
                complinace.pivot.metadata &&
                complinace.pivot.metadata[0]
                  ? complinace.pivot.metadata[0].notes
                  : "";
              return {
                name: complinace.name,
                id: complinace.id,
                answer: complinace.form_metadata.data
                  ? complinace.form_metadata.data
                  : complinace.form_metadata.questions,
                pivot: complinace.pivot,
              };
            })
          : [];
      if (
        this.getStatusForArea &&
        !this.getStatusForArea.signedOut &&
        !this.isDefaultUser
      ) {
        this.complinaces = [];
      }
    },
    mask_check(value) {
      value ? (this.scan.has_mask = 1) : (this.scan.has_mask = 0);
    },
    getAreaDocuments(documents) {
      let documentOptions = [];
      const { flow_has_vaccien, user_documents, complianceDocument } =
        documents;
      this.documentComplianceId =
        complianceDocument && complianceDocument.length
          ? complianceDocument[0].id
          : null;
      this.vaccineComplianceName = complianceDocument[0]?.name || "Vaccine/PCR";
      //Check if compliance is optional
      if (this.documentComplianceId) {
        const questions =
          complianceDocument[0]?.form_metadata?.data[0]?.answers || null;
        this.isOptional =
          questions?.length && questions[0]?.desired && questions[1]?.desired
            ? true
            : false;
        this.isVaccineRequired = true;
      }

      //Check if PCR is enabled
      this.isPcrEnabled = complianceDocument[0]?.form_metadata?.data[0]?.pcr
        ? true
        : false;

      //Filter document if pcr is disabled
      if (user_documents?.length && !this.isPcrEnabled) {
        documentOptions = user_documents.filter(
          (item) => item.type == "covid_vaccine"
        );
      } else {
        documentOptions = user_documents;
      }

      //Set vaccine protocols options
      // this.vaccineProtocolOptions = complianceDocument[0]?.form_metadata?.data[0]?.protocols

      this.vaccine_pcr.flow_has_vaccien = flow_has_vaccien;
      this.vaccine_pcr.documentOptions = documentOptions.map((item) => {
        console.log(item);
        if (item.type == "covid_pcr") {
          const {
            metadata: {
              certificateModel: { tests },
            },
          } = item;
          return {
            id: item.id,
            name:
              item?.vaccine_document?.pcr_status == "negative"
                ? "Negative PCR"
                : "Positive PCR",
            // name:
            //   tests[0].testResult == "Not detected"
            //     ? "Negative PCR"
            //     : "Positive PCR",
            date: tests[0].dateTimeOfTestResult,
            value: `${
              item?.vaccine_document?.pcr_status == "negative"
                ? "Negative PCR"
                : "Positive PCR"
            }  (${tests[0].dateTimeOfTestResult.substring(0, 10)})`,
            ...item,
          };
        } else if (item.type == "covid_vaccine") {
          const {
            metadata: {
              certificateModel: { vaccinations },
              greenCertificatData: { expirationTime },
            },
          } = item;
          return {
            id: item.id,
            name:
              vaccinations[0].vaccine && vaccinations[0].vaccine.length
                ? vaccinations[0].vaccine
                : "Vaccine",
            date: expirationTime,
            value: `${
              vaccinations[0].vaccine && vaccinations[0].vaccine.length
                ? vaccinations[0].vaccine
                : "Vaccine"
            }  (${expirationTime ? expirationTime.substring(0, 10) : "N/A"})`,
            ...item,
          };
        }
      });

      if (
        complianceDocument &&
        complianceDocument[0] &&
        complianceDocument[0].pivot
      ) {
        this.documentNotes = complianceDocument[0].pivot.metadata
          ? complianceDocument[0].pivot.metadata.notes
          : "";
        const documentSelected = this.vaccine_pcr.documentOptions.find(
          (item) => item.id == complianceDocument[0].pivot.user_document_id
        );
        if (documentSelected) this.vaccine_pcr.document = documentSelected;
        else this.vaccine_pcr.document = null;
        this.vaccine_pcr.pivot = complianceDocument[0].pivot;
      }
    },
  },
  created() {
    this.findHost = debounce(this.findHostName.bind(this), 500);
  },
  methods: {
    ...mapActions("sites", [
      "fetchSites",
      "fetchAreasHaskiosks",
      "fetchAllStatusesForArea",
      "fetchAreaCompliances",
      "fetchAreaDocument",
      "checkUserHasVisitInArea",
      "fetchStatusForArea",
      "clearStausesForArea",
      "checkUserHasVisitToday",
    ]),
    ...mapActions("dailyLogbook", [
      "dashboardAction",
      "checkInUserAction",
      "fetchScanDatatypes",
      "resetState",
    ]),
    // ...mapActions("journey",["fetchJourneyDetails","fetchJourneyInputs"]),
    ...mapActions("journey", ["fetchJourneyChecks"]),
    ...mapActions("userType", ["fetchAvailableHosts"]),
    // onSiteSelect(selectedSite) {
    //   this.area = "";
    //   selectedSite && this.fetchAreasHaskiosks(selectedSite.id);
    // },
    refreshUsersNotOnSiteGrid() {
      this.$emit("refreshNotOnSiteGrid");
    },
    updateIsOptional(isOptionalValue) {
      this.isVaccineRequired = isOptionalValue;
    },
    updateVaccineProtocol(protocol) {
      this.vaccineProtocol = protocol;
    },
    clearHost() {
      this.host = null;
      this.hostOptions = [];
    },
    clearNoUserHost() {
      this.isNoHostSelected = false;
    },
    async findHostName(val, isExpected) {
      this.userSearchLabel = "userName_with_userType";
      if (!isExpected && !val.trim()) return;
      if (val.length) {
        let userId = "";
        if (this.parentGrid == "notOnSite") userId = this.getModalInfo.user_id;
        else userId = this.getModalInfo.user?.id ?? this.getModalInfo.id;

        const journeyFlowId =
          this.journeyFlowId || this.getModalInfo.metadata.journey_flow_id;

        const params = {
          journeyFlowId: journeyFlowId,
          search: isExpected ? val : val.trim(),
          userId,
          user_type_id: this.getModalInfo.user
            ? this.getModalInfo?.user?.user_type_id
            : this.getModalInfo?.user_type_id,
          site_id: this.site?.id,
        };

        await this.fetchAvailableHosts(params).then(
          (res) => (this.hostOptions = res.data)
        );
        // console.log("this.hostOptions", this.hostOptions);

        let checkStringIsEmail = this.validateEmail(val);
        if (checkStringIsEmail) {
          this.userSearchLabel = "email";
        } else if (!isNaN(val) && !isExpected) {
          this.userSearchLabel = "phone";
        } else {
          this.userSearchLabel = "userName_with_userType";
        }
      } else {
        this.hostOptions = [];
      }
    },
    validateEmail(email) {
      let isEmailForm = false;
      if (this.regEmail.test(email)) {
        isEmailForm = true;
      }
      return isEmailForm;
    },
    handleCovidType() {
      switch (this.vaccine_pcr.vaccine_pcr) {
        case "vaccine":
          return "covid_vaccine";
        case "pcr":
          return "covid_pcr";
        default:
          break;
      }
    },
    beforeTabOneSwitch(element) {
      let status = true;
      element.answer.forEach((item) => {
        if (!item.yesAnswer && !item.noAnswer) {
          status = false;
        } else if ((item.yesAnswer || item.noAnswer) && status) {
          status = true;
        }
      });
      this.submitted = status;
      return this.submitted;
    },
    beforeTempAndMaskSwitch() {
      let scanTempInCelsius = this.scan.temperature;

      if (this.scan.temperature_type == "f") {
        scanTempInCelsius = ((this.scan.temperature - 32) * 5) / 9;
      }

      //If user is not wearing mask and mask is required
      if (
        ((!this.mask_check && this.check_mask) ||
          (this.check_temperature &&
            scanTempInCelsius > +this.temperature_threshold)) &&
        !this.checksNote
      ) {
        this.checksStatus = false;
      } else {
        this.checksStatus = true;
      }
      return this.checksStatus;
    },
    checkCompliancesValidity(complianceValidationObject) {
      
      this.isCompliancesValid = true;

      const complianceIndex = this.compliancesStatus.findIndex(
        (elem) =>
          elem.complianceIndex == complianceValidationObject.complianceIndex
      );

      this.complinaces[complianceIndex] = complianceValidationObject.compliance

      if (complianceIndex < 0) {
        this.compliancesStatus.push(complianceValidationObject);
      } else {
        this.compliancesStatus.splice(
          complianceIndex,
          1,
          complianceValidationObject
        );
      }
      //Check if number of compliances same as number of statuses
      // if (this.compliancesStatus.length != this.complinaces.length) {
      //   console.log("conditional remove")
      //   return (this.isCompliancesValid = false);
      // }

      //Check if all compliances are valid
      this.compliancesStatus?.forEach((compliance) => {
        if (
          (!compliance.valid &&
            this.compliancesNotes[compliance.complianceIndex]?.length < 20) ||
          compliance.complianceChecksCount != compliance.totalAnswersCount
        ) {
          this.isCompliancesValid = false;
        }
      });

      return this.isCompliancesValid;
    },
    checkCompliancesValidityOnNotesChange() {
      //Check if all compliances are valid
      this.isCompliancesValid = true;
      this.compliancesStatus.forEach((compliance) => {
        if (
          (!compliance.valid &&
            this.compliancesNotes[compliance.complianceIndex].length < 20) ||
          compliance.complianceChecksCount != compliance.totalAnswersCount
        ) {
          this.isCompliancesValid = false;
        }
      });
      // console.log(this.isComplianceValid)
      return this.isCompliancesValid;
    },
    onWizardTabIndexChange(prevIndex, nextIndex) {
      if (nextIndex <= 0) {
        this.hideSiteAndArea = false;
      } else {
        this.hideSiteAndArea = true;
      }
    },
    async onSubmit() {
      this.$v.$touch();

      // let checkInData = {};

      // userDetails,
      const { currentEntity, getModalInfo, vaccine_pcr, handleCovidType } =
        this;

      const first_name =
        getModalInfo?.first_name ?? getModalInfo?.user?.first_name;
      const last_name =
        getModalInfo?.last_name ?? getModalInfo?.user?.last_name;

      const {
        // flow_has_vaccien,
        vaccine_name,
        vaccine_number,
        vaccine_given_date,
        vaccine_expire_date,
        pcr_date,
      } = vaccine_pcr;

      const visit = {
        entityId: currentEntity.id,
        userId: this.user_id,
      };

      const scan = {
        areaId: this.area?.id,
        userTypeId: getModalInfo.user_type_id,
        temperature: this.scan.temperature,
        temperatureType: this.scan.temperature_type,
        hasMask: this.mask_check ? 1 : 0,
        notes: this.checksNote,
        host: null,
      };

      //check if host is available in flow
      if (
        this.showHostTab &&
        this.getStatusForArea &&
        this.getStatusForArea.signedOut
      ) {
        Object.assign(scan, {
          host: this.isNoHostSelected ? null : this.host.user_id,
        });
      }

      let answeredCompliance =
        JSON.parse(JSON.stringify(this.complinaces)).length > 0
          ? JSON.parse(JSON.stringify(this.complinaces)).map((answer) => {
              return {
                id: answer.id,
                name: answer.name,
                answer: answer.answer.map((item) => {
                  return {
                    type: item.type,
                    body: item.body,
                    complianceId: answer.id,
                    answerImage: "     ",
                    answer: 
                    Object.assign(item.pivot.answer,{
                      yesAnswer:item.yesAnswer,
                      noAnswer:item.noAnswer,
                      desired:item.isDesired
                    })
                      // item.yesAnswer && item.noAnswer
                      //   ? item.answers
                      //   : item.yesAnswer
                      //   ? item.answers[0]
                      //   : item.answers[1],
                  };
                }),
              };
            })
          : [];

      let compliances = [];
      answeredCompliance.forEach((compliance, indx) => {
        let answerArr = [];
        let currCompId = "";
        compliance.answer.forEach((answer) => {
          currCompId = answer.complianceId;
          let complianceObject = {
            body: answer.body,
            complianceId: answer.complianceId,
            type: answer.type,
            // actionBy: userDetails.isAdmin ? "Admin" : "User",
            actionBy: "Admin",
            notes: this.compliancesNotes[indx],
            answer: Object.assign(answer.answer, {
              answerImage: answer.answerImage,
            }),
          };
          answerArr.push(complianceObject);
        });
        compliances.push({
          answer: answerArr,
          complianceId: currCompId,
          name: compliance.name,
        });
      });

      const vaccineData = {
        certificateModel: {
          extraData: vaccine_expire_date ?? "",
          dateOfBirth: "",
          kid: "",
          person: {
            familyName: last_name,
            givenName: first_name,
            standardisedFamilyName: last_name,
            standardisedGivenName: first_name,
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
          expirationTime: vaccine_expire_date ?? "",
          issuedAt: "",
          issuingCountry: "",
        },
        type: "",
        notes: vaccine_pcr.notes,
        protocol: this.vaccineProtocol,
      };

      const pcrData = {
        certificateModel: {
          dateOfBirth: "",
          kid: "",
          person: {
            familyName: last_name,
            givenName: first_name,
            standardisedFamilyName: last_name,
            standardisedGivenName: first_name,
          },
          signature: "",
          tests: [
            {
              disease: "",
              typeOfTest: "",
              testName: "",
              testNameAndManufacturer: null,
              dateTimeOfCollection: "",
              dateTimeOfTestResult: pcr_date,
              testResult: this.vaccine_pcr.pcr_result?.value,
              testResultCode: "260415000",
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
        notes: vaccine_pcr.notes,
      };
      let documents = {};
      if (this.documentComplianceId) {
        documents = {
          complianceId: this.documentComplianceId ?? null,
          document_id: this.vaccine_pcr.document
            ? this.vaccine_pcr.document.id
            : "",
          notes: this.documentNotes,
          data: {
            entity_id: currentEntity.id,
            metadata:
              vaccine_pcr.vaccine_pcr == "vaccine" ? vaccineData : pcrData,
            // notes:,
            user_id: this.user_id,
            expiry_date: vaccine_expire_date,
            start_date: vaccine_pcr.vaccine_pcr == "vaccine" ? null : pcr_date,
            notes: vaccine_pcr.notes,
            type: handleCovidType(),
            fileAttach:
              vaccine_pcr.vaccine_pcr == "vaccine"
                ? vaccine_pcr.vaccine_document
                : vaccine_pcr.pcr_document,
          },
        };
      }

      let formData = new FormData();
      formData.append("isSignedIn", this.getStatusForArea.signedOut);
      formData.append("visit[userId]", visit?.userId);
      formData.append("visit[entityId]", visit?.entityId);
      formData.append("scan[areaId]", scan?.areaId);
      formData.append("scan[userTypeId]", scan?.userTypeId);
      if (this.check_temperature) {
        formData.append("scan[temperature]", scan?.temperature);
        formData.append("scan[temperatureType]", scan?.temperatureType);
      } else {
        formData.append("scan[temperature]", "0");
        formData.append("scan[temperatureType]", "c");
      }
      if (this.check_mask) formData.append("scan[hasMask]", scan?.hasMask);
      else formData.append("scan[hasMask]", "-1");

      formData.append("scan[notes]", scan?.notes);
      formData.append("scan[host]", scan?.host ?? "");
      formData.append(
        "scan[attendanceCodeId]",
        this.reason?.attendance_code?.id || this.attendanceCodeInMode || ""
      );
      formData.append("scan[reasonId]", this.reason?.reason_id ?? "");
      formData.append(
        "scan[reasonName]",
        this.reason?.isPresented ? this.reason.name : ""
      );

      if (compliances.length)
        formData.append("compliances", JSON.stringify(compliances));
      else formData.append("compliances", []);

      if (
        this.documentComplianceId &&
        (documents?.document_id || documents?.data?.fileAttach)
      ) {
        formData.append(
          "document[data][fileAttach]",
          documents?.data?.fileAttach ?? ""
        );
        formData.append("document[document_id]", documents?.document_id ?? "");
        formData.append(
          "document[complianceId]",
          this.documentComplianceId ?? ""
        );
        formData.append(
          "document[data][entity_id]",
          documents?.data?.entity_id ?? ""
        );
        formData.append(
          "document[data][expiry_date]",
          documents?.data?.expiry_date ?? ""
        );
        formData.append(
          "document[data][metadata][fileAttach]",
          documents?.data?.fileAttach ?? ""
        );

        // formData.append("document[data][metadata]", documents?.data?.metadata??'')
        formData.append(
          "document[data][metadata][protocol]",
          this.vaccineProtocol ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][extraData]",
          vaccine_expire_date ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][dateOfBirth]",
          ""
        );
        formData.append("document[data][metadata][certificateModel][kid]", "");
        formData.append(
          "document[data][metadata][certificateModel][person][familyName]",
          last_name ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][person][givenName]",
          first_name ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][person][standardisedFamilyName]",
          last_name ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][person][standardisedGivenName]",
          first_name ?? ""
        );
        formData.append(
          "document[data][metadata][certificateModel][signature]",
          ""
        );
        formData.append(
          "document[data][metadata][generalVerificationResult]",
          ""
        );
        formData.append(
          "document[data][metadata][greenCertificatData][expirationTime]",
          vaccine_expire_date ?? ""
        );
        formData.append(
          "document[data][metadata][greenCertificatData][issuedAt]",
          ""
        );
        formData.append(
          "document[data][metadata][notes]",
          documents?.data?.notes ?? ""
        );
        formData.append(
          "document[data][metadata][type]",
          documents?.data?.type ?? ""
        );

        if (vaccine_pcr.vaccine_pcr == "vaccine") {
          for (
            let i = 0;
            i < vaccineData.certificateModel.vaccinations.length;
            i++
          ) {
            for (let key of Object.keys(
              vaccineData.certificateModel.vaccinations[i]
            )) {
              formData.append(
                `document[data][metadata][certificateModel][vaccinations][${i}][${key}]`,
                vaccineData.certificateModel.vaccinations[i][key] ?? ""
              );
            }
          }
        } else if (
          vaccine_pcr.vaccine_pcr == "covid_pcr" ||
          vaccine_pcr.vaccine_pcr == "pcr"
        ) {
          for (let i = 0; i < pcrData.certificateModel.tests.length; i++) {
            for (let key of Object.keys(pcrData.certificateModel.tests[i])) {
              formData.append(
                `document[data][metadata][certificateModel][tests][${i}][${key}]`,
                pcrData.certificateModel.tests[i][key] ?? ""
              );
            }
          }
        }

        formData.append("document[data][notes]", documents?.data?.notes ?? "");
        formData.append("document[notes]", this.documentNotes ?? "");
        formData.append(
          "document[data][start_date]",
          documents?.data?.start_date ?? ""
        );
        formData.append(
          "document[data][user_id]",
          documents?.data?.user_id ?? ""
        );
        formData.append("document[data][type]", documents?.data?.type ?? "");
      } else {
        formData.append("document", []);
      }

      await this.checkInUserAction(formData);
      this.parentGrid == "notOnSite" ? this.refreshUsersNotOnSiteGrid() : null;
      this.$emit("submitted", true);
    },
  },
  async beforeMount() {
    this.showModalMessage = null;
    // console.log(this.getModalInfo);
    if (this.parentGrid == "users" || this.parentGrid == "dashboard")
      this.showModalMessage = false;
    this.user_id =
      this.parentGrid == "users"
        ? this.getModalInfo.id
        : this.getModalInfo.user_id;
    this.parentGrid == "notOnSite" &&
      (await this.checkUserHasVisitToday({
        siteIds: this.getModalInfo.sitesIds,
        userId: this.getModalInfo.user_id,
      }).then(async (data) => {
        // console.log('dataaaaaa', data);
        if (data.data && data.data.userHasVisitToDayInOnOfSites) {
          this.userHasVisitToDayInOnOfSites =
            data.data.userHasVisitToDayInOnOfSites;
          this.showModalMessage = true;
        } else {
          this.showModalMessage = false;
        }
      }));

    if (!this.showModalMessage) {
      await this.fetchScanDatatypes();
      await this.fetchSites();
      await this.resetState();
    }

    if (
      (this.getModalInfo?.scan_data_type?.id == 6 &&
        !this.getModalInfo.haveExpectedPermittedUserType) ||
      (this.getModalInfo?.scan_data_type?.id != 6 &&
        !this.getModalInfo.havePermittedUserType)
    ) {
      const expectedScan = this.getModalInfo.scan?.find(
        (item) => item.scan_data_type?.id == 6
      );
      if (expectedScan) {
        // has expected scan
        setTimeout(() => {
          this.site = expectedScan.area.site;
          this.disableSite = true;
        }, 1500);
      } else if (
        this.getModalInfo?.scan_data_type?.id == 3 ||
        this.getModalInfo?.scan_data_type?.id == 9
      ) {
        // visit is signed_in / auto_signed_in
        let scan;
        if (this.getModalInfo?.scan_data_type?.id == 3)
          scan = this.getModalInfo.scan.find(
            (item) => item.scan_data_type?.id == 3
          );
        else
          scan = this.getModalInfo.scan.find(
            (item) => item.scan_data_type?.id == 9
          );
        setTimeout(() => {
          this.site = scan?.area.site;
          this.area = scan?.area;
          this.dontChangeArea = true;
        }, 500);
        this.disableSite = true;
        this.disableArea = true;
      }
    }
  },
  mounted() {
    // user is default walk in
    if (this.currentEntity.id == this.user_id) {
      this.default_walk_in = true;
    }
    this.isDefaultUser = this.getModalInfo.user
      ? this.getModalInfo.user.current_entity.is_default_user
      : this.getModalInfo.current_entity?.is_default_user;
    // console.log("this.default_walk_in", this.isDefaultUser);
  },
};
</script>

<template>
  <div
    class="dashboard-action-wrapper"
    :class="{
      hideBorder:
        (!isDefaultUser &&
          (!getStatusForArea || !getStatusForArea.signedOut)) ||
        getLoader,
    }"
  >
    <div
      v-if="
        !(userHasVisitToDayInOnOfSites && parentGrid == 'notOnSite') &&
        showModalMessage === false
      "
      class="modal-header-group"
    >
      <span class="top-header-title">{{
        parentGrid == "notOnSite" ? "Sign in" : "Sign in / Sign out"
      }}</span>
      <svg
        style="float: right; margin-right: 33px"
        @click="$bvModal.hide('dashboardActionOne')"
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
    <div v-if="showModalMessage === null" class="checkInSpinnerDiv">
      <b-spinner
        variant="primary"
        role="status"
        size="sm"
        class="message-wizard-spinner"
      />
    </div>
    <div
      v-if="
        parentGrid == 'notOnSite' &&
        userHasVisitToDayInOnOfSites &&
        !getLoading &&
        showModalMessage
      "
    >
      <CheckedInUserModal
        @refreshGrid="refreshUsersNotOnSiteGrid"
        :siteDetails="getSignedInUserVisitDetails"
        :user_name="getModalInfo.fullName"
      />
    </div>
    <div v-if="showModalMessage === false" class="sities-con">
      <template v-if="!hideSiteAndArea">
        <div
          :class="{ 'vp-mb-40': !site || !area || (area && !areaChecksDone) }"
        >
          <!-- <vpMultiselect 
                title="Site"
                label="name"
                :showPlaceholderIcon="true"
                :allowEmpty="false"
                :errMsg="siteErrMsg"
                :disabled="getLoading || (area && !areaChecksDone)"
                :loading="getLoading && !site"
                v-model="site"
                :options="siteOptions"
                dropDownStyle="relative"
                width="205"
              />

              <vpMultiselect 
                title="Area"
                width="205"
                label="name"
                :showPlaceholderIcon="true"
                :allowEmpty="false"
                :loading="getLoading"
                :disabled="!site || (area && !areaChecksDone) || (siteErrMsg && siteErrMsg.length>0)"
                v-model="area"
                :options="areaOptions"
                dropDownStyle="relative"
              /> -->
          <div
            class="site-area-container d-flex flex-row justify-content-center"
          >
            <!-- start::site section -->
            <div :class="{ invalid: siteErrMsg && siteErrMsg.length > 0 }">
              <!-- start::site search icon -->
              <svg
                data-v-360da7f5=""
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="search-svg"
                :class="{
                  'disabled-opacity': getLoading || (area && !areaChecksDone),
                }"
              >
                <path
                  data-v-360da7f5=""
                  d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
                  fill="#787878"
                />
              </svg>
              <!-- end::site search icon -->

              <!-- start::site custom label -->
              <span
                class="custom-label"
                :class="{
                  'disabled-opacity': getLoading || (area && !areaChecksDone),
                }"
                v-if="site"
                >Site</span
              >
              <!-- end::site custom label -->

              <!-- start::site multiselect -->
              <multiselect
                class="site-select"
                id="site"
                style="width: 199px; margin-right: 17px"
                :loading="getLoading && !site"
                v-model="site"
                :options="siteOptions"
                placeholder="Site"
                :show-labels="false"
                label="name"
                :allowEmpty="false"
                :errMsg="siteErrMsg"
                :disabled="
                  getLoading || (area && !areaChecksDone) || disableSite
                "
              />
              <label
                class="typo__label form__label vp-width-199 vp-ml-16 vp-mt-8"
                v-show="siteErrMsg && siteErrMsg.length > 0"
                >{{ siteErrMsg }}</label
              >
              <!-- end::site multiselect -->
            </div>
            <!-- end::site section -->

            <div>
              <!-- start::area search icon -->
              <svg
                data-v-360da7f5=""
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="search-svg"
                :class="{
                  'disabled-opacity':
                    getLoading || !site || (area && !areaChecksDone),
                }"
              >
                <path
                  data-v-360da7f5=""
                  d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
                  fill="#787878"
                />
              </svg>
              <!-- end::area search icon -->

              <!-- start::area custom label -->
              <span
                class="custom-label"
                :class="{
                  'disabled-opacity': getLoading || (area && !areaChecksDone),
                }"
                v-if="area"
                >Area</span
              >
              <!-- end::area custom label -->

              <!-- start::area multiselect -->
              <multiselect
                class="area-select"
                id="area"
                style="width: 199px"
                v-model="area"
                :options="areaOptions"
                placeholder="Area"
                :show-labels="false"
                label="name"
                :allowEmpty="false"
                :loading="getLoading"
                :errMsg="attendanceModeErrMsg"
                :disabled="
                  !site ||
                  (area && !areaChecksDone) ||
                  (siteErrMsg && siteErrMsg.length > 0) ||
                  disableArea
                "
              />
              <label
                class="typo__label form__label vp-width-199 vp-ml-16 vp-mt-8"
                v-show="isAttendanceModePermitted === false"
                >{{ attendanceModeErrMsg }}</label
              >
              <!-- end::area multiselect -->
            </div>

            <b-spinner
              v-if="isAreaSelected && !areaChecksDone"
              variant="primary"
              role="status"
              size="sm"
              class="vp-pos-absolute unique-wizard-spinner"
            />
          </div>

          <template
            v-if="
              getStatusesForArea &&
              Object.keys(getStatusesForArea).length &&
              area &&
              !getLoader &&
              !isDefaultUser &&
              areaChecksDone
            "
          >
            <div
              v-for="(msgKey, i) in Object.keys(getStatusesForArea)"
              :key="i"
            >
              <p
                class="h5 d-flex"
                style="
                  color: #f46a6a;
                  font-size: 14px;
                  line-height: 22.5px;
                  font-weight: 500;
                  margin-left: 51px;
                  margin-right: 24px;
                  margin-top: 16px;
                  margin-bottom: 6px;
                "
              >
                <b-icon icon="info-circle-fill" class="mr-2 mt-1"></b-icon>
                {{ getStatusesForArea[msgKey] }}
              </p>
            </div>
          </template>
          <div
            :class="{
              'custom-line-inside':
                !hideSiteAndArea &&
                area &&
                area.id &&
                areaChecksDone &&
                isAttendanceModePermitted,
              'mb-4': !areaChecksDone,
            }"
          ></div>
        </div>
      </template>

      <!-- form wizred  -->
      <div
        class="mt-1"
        :class="{
          'compliance-wizred': area,
          'header-border': !hideSiteAndArea && area && area.id,
          'hide-wizard-visibility': !areaChecksDone,
        }"
        v-if="area && isAttendanceModePermitted"
      >
        <form-wizard
          class="custom-form-wizard form"
          ref="wizard"
          color="#103F5E"
          step-size="xs"
          @on-complete="onSubmit"
          @on-change="onWizardTabIndexChange"
          v-if="
            getStatusForArea &&
            (getStatusForArea.signedOut || isDefaultUser) &&
            !getLoader &&
            isAreaSelected
          "
        >
          <!-- Step 1  -->
          <tab-content
            icon="mdi mdi-account-cog-outline"
            v-if="
              getStatusForArea && (getStatusForArea.signedOut || isDefaultUser)
            "
            :before-change="() => beforeTempAndMaskSwitch()"
          >
            <div
              class="scan-wrapper"
              style="margin-left: 10px; margin-top: 32px"
            >
              <!-- tempreture type -->
              <template v-if="check_temperature">
                <b-form-group
                  label="Temperature Unit"
                  class="label-style align-items-center custom-radios custom-activeRadio mb-5"
                >
                  <div class="w-50 d-flex justify-content-between">
                    <b-form-radio
                      style="margin-top: 25px"
                      class="topPadding"
                      v-model="scan.temperature_type"
                      value="f"
                      >°F</b-form-radio
                    >
                    <b-form-radio
                      style="margin-top: 25px"
                      class="topPadding"
                      v-model="scan.temperature_type"
                      value="c"
                      >°C</b-form-radio
                    >
                  </div>
                </b-form-group>
                <!-- tempreture  -->
                <b-form-group class="input-wrapper">
                  <div class="temp-group d-flex align-items-baseline">
                    <label class="label-style">Temperature </label>
                    <span class="temperature-label ml-3">
                      {{ scan.temperature }} °{{
                        scan.temperature_type.charAt(0).toUpperCase()
                      }}</span
                    >
                  </div>
                  <div
                    class="d-flex align-items-center"
                    style="margin-left: 13px"
                  >
                    <b-slider
                      type=" "
                      v-model="scan.temperature"
                      :min="scan.temperature_type == 'c' ? 30 : 86"
                      :max="scan.temperature_type == 'c' ? 45 : 113"
                      :indicator="false"
                      :tooltip="false"
                      :step="0.1"
                      size="is-medium"
                      :rounded="true"
                    ></b-slider>
                    <div class="custom-line-inside"></div>
                  </div>
                </b-form-group>
              </template>
              <!-- mask  -->
              <template v-if="check_mask">
                <b-form-group
                  label="Has a face mask?"
                  class="align-items-center input-wrapper custom-radios custom-activeRadio label-style"
                >
                  <div class="w-50 d-flex justify-content-between">
                    <b-form-radio
                      style="margin-top: 25px"
                      class="topPadding"
                      v-model="mask_check"
                      :value="true"
                      >Yes</b-form-radio
                    >
                    <b-form-radio
                      style="margin-top: 25px"
                      class="topPadding"
                      v-model="mask_check"
                      :value="false"
                      >No</b-form-radio
                    >
                  </div>
                </b-form-group>
              </template>
            </div>
            <div style="margin-left: 8.5px">
              <p class="note-style vp-mb-10">
                <span style="font-weight: 700">Note</span>: Adding notes is
                mandatory in case of any of the checks doesn't pass the site's
                policy (at least 20 characters).
              </p>
              <vp-textarea
                v-model="checksNote"
                rows="3"
                maxlength="255"
                label="Notes"
                width="415"
              />
            </div>
          </tab-content>

          <!-- step 2 -->
          <tab-content v-if="showHostTab">
            <p class="host-text-header">Select the host</p>
            <div class="d-flex">
              <svg
                v-if="!hideIcon"
                data-v-360da7f5=""
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style="
                  position: absolute;
                  margin-left: 55px;
                  margin-top: 20px;
                  z-index: 99;
                "
              >
                <path
                  data-v-360da7f5=""
                  d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
                  fill="#787878"
                ></path>
              </svg>
              <multiselect
                :class="
                  !allow_not_select_host && !haveUsersToSelectHost
                    ? 'is-invalid'
                    : ''
                "
                class="host-search-name-input"
                :options="hostOptions"
                v-model="host"
                :label="userSearchLabel"
                trackBy="user_id"
                placeholder="Search by name, phone number or email"
                :show-labels="false"
                :multiple="false"
                @search-change="findHost"
                @open="hideIcon = true"
                @close="hideIcon = false"
                :disabled="!haveUsersToSelectHost"
              />
            </div>

            <span
              v-if="allow_not_select_host && !haveUsersToSelectHost"
              class="host-note-no-users-available"
              ><b>Note:</b> No users available to be selected as a host.</span
            >
            <div
              v-if="!allow_not_select_host && !haveUsersToSelectHost"
              class="host-error-no-users-available"
            >
              <span v-text="hostErrorMessage"></span>
            </div>

            <b-form-checkbox
              v-if="allow_not_select_host"
              v-model="isNoHostSelected"
              class="host-checkbox"
            >
              <span v-text="hostMessage"></span>
            </b-form-checkbox>
          </tab-content>

          <!-- Step 3  -->
          <tab-content v-if="showReasonTab">
            <div class="vp-ml-45 site-area-container">
              <p
                class="vp-color-grey-5 vp-width-378 vp-mb-30 text-center vp-font-size-16 vp-ml-12"
                style="font-family: lato"
              >
                Please select the reason for signing in after the start time
                from below.
              </p>

              <div>
                <!-- start::reason search icon -->
                <svg
                  data-v-360da7f5=""
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="search-svg"
                >
                  <path
                    data-v-360da7f5=""
                    d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
                    fill="#787878"
                  />
                </svg>
                <!-- end::reason search icon -->

                <!-- start::reason custom label -->
                <span class="custom-label" v-if="$v.reason.$model">Reason</span>
                <!-- end::reason custom label -->

                <!-- start::reason multiselect -->
                <multiselect
                  class="reason-multiselect"
                  style="width: 415px; margin-right: 17px"
                  v-model="$v.reason.$model"
                  :options="attendanceModeReasons"
                  placeholder="Reason"
                  :show-labels="false"
                  label="name"
                  :allowEmpty="false"
                />
                <!-- end::reason multiselect -->
              </div>
            </div>
          </tab-content>

          <!-- Step 4  -->
          <tab-content
            v-for="(el, i) in complinaces"
            :key="i"
            icon="mdi mdi-account-details-outline"
            :before-change="() => beforeTabOneSwitch(el)"
          >
            <ComplianceForm
              :element="el"
              :index="i"
              @isComplianceValid="checkCompliancesValidity"
            />
            <div style="margin-left: 38px; margin-right: 38px">
              <p class="note-style">
                <span style="font-weight: 700">Note</span>: Adding notes is
                mandatory in case of any of the compliance responses doesn't
                pass the site's policy (at least 20 characters).
              </p>
              <b-form-textarea
                v-model="compliancesNotes[i]"
                id="flow_description"
                class="textarea-style"
                rows="3"
                placeholder="Compliance Notes"
                :class="{
                  'cursor-stop':
                    compliancesNotes[i] && compliancesNotes[i].length >= 255,
                }"
                maxlength="255"
                no-resize
              ></b-form-textarea>
            </div>
          </tab-content>
          <!-- Step 4  -->
          <tab-content
            v-if="vaccine_pcr.flow_has_vaccien"
            icon="mdi mdi-account-check-outline"
          >
            <div
              class="scan-wrapper"
              style="margin-left: 38px; margin-right: 19px"
            >
              <DocumentForm
                :vaccineComplianceName="vaccineComplianceName"
                :isPcrEnabled="isPcrEnabled"
                :isOptional="isOptional"
                :vaccine_pcr="vaccine_pcr"
                :submitted="submitted"
                :validation="$v"
                :default_walk_in="default_walk_in"
                :isLoading="getLoadingStatus"
                @vaccineProtocolChange="updateVaccineProtocol"
                @updateIsOptional="updateIsOptional"
              />
            </div>
            <div class="document-notes-container">
              <div class="document-notes">
                <p class="document-note-style pt-2">
                  <span style="font-weight: 700">Note</span>: Adding notes is
                  mandatory in case of any of the compliance responses doesn't
                  pass the site's policy (at least 20 characters).
                </p>
                <b-form-textarea
                  id="flow_description"
                  v-model="documentNotes"
                  class="textarea-style"
                  rows="3"
                  :class="{
                    'cursor-stop': documentNotes && documentNotes.length >= 255,
                  }"
                  maxlength="255"
                  placeholder="Compliance Notes"
                  no-resize
                ></b-form-textarea>
              </div>
            </div>
          </tab-content>

          <div slot="footer" slot-scope="props">
            <div style="position: relative; bottom: 0" class="mt-5">
              <div
                class="wizard-footer-left"
                :class="{ 'left-align': props.activeTabIndex > 0 }"
                v-if="
                  complinaces.length ||
                  vaccine_pcr.flow_has_vaccien ||
                  showHostTab ||
                  showReasonTab
                "
              >
                <wizard-button
                  class="back-btn"
                  :disabled="props.activeTabIndex == 0"
                  @click.native="props.prevTab()"
                  >Back</wizard-button
                >
              </div>

              <div
                class="wizard-footer-right"
                :class="{ 'right-align': props.activeTabIndex > 0 }"
                v-if="
                  complinaces.length ||
                  vaccine_pcr.flow_has_vaccien ||
                  showHostTab ||
                  showReasonTab
                "
              >
                <wizard-button
                  class="next-btn"
                  :disabled="
                    props.isLastStep ||
                    (check_mask && checksNote.length < 20 && !mask_check) ||
                    (check_temperature &&
                      checksNote.length < 20 &&
                      !valid_temperature) ||
                    (props.activeTabIndex > 0 &&
                      props.activeTabIndex <= compliancesStatus.length + 1 &&
                      compliancesStatus[
                        props.activeTabIndex - skipTabContent
                      ] &&
                      ((!compliancesStatus[
                        props.activeTabIndex - skipTabContent
                      ].valid &&
                        (compliancesNotes[props.activeTabIndex - skipTabContent]
                          ? compliancesNotes[
                              props.activeTabIndex - skipTabContent
                            ].length < 20
                          : true)) ||
                        compliancesStatus[props.activeTabIndex - skipTabContent]
                          .totalAnswersCount !=
                          compliancesStatus[
                            props.activeTabIndex - skipTabContent
                          ].complianceChecksCount)) ||
                    (getStatusesForArea &&
                      (getStatusesForArea.expected ||
                        getStatusesForArea.flow ||
                        getStatusesForArea.attendanceMode ||
                        getStatusesForArea.attendanceModeDuration) &&
                      checksNote.length < 20) ||
                    (showHostTab &&
                      props.activeTabIndex == 1 &&
                      !host &&
                      !isNoHostSelected) ||
                    ($v.reason.$invalid &&
                      ((!showHostTab && props.activeTabIndex == 1) ||
                        (showHostTab && props.activeTabIndex == 2)))
                  "
                  @click.native="props.nextTab()"
                  >Next</wizard-button
                >
              </div>

              <div
                class="footer-submit-button"
                :class="{ 'main-button-align': props.activeTabIndex > 0 }"
              >
                <wizard-button
                  class="mb-4"
                  :disabled="
                    // $v.$invalid ||
                    getLoadingStatus ||
                    (check_mask && checksNote.length < 20 && !scan.has_mask) ||
                    (check_temperature &&
                      checksNote.length < 20 &&
                      !valid_temperature) ||
                    (complinaces.length > 0 && !isCompliancesValid) ||
                    (getStatusesForArea &&
                      (getStatusesForArea.expected ||
                        getStatusesForArea.flow ||
                        getStatusesForArea.attendanceMode ||
                        getStatusesForArea.attendanceModeDuration) &&
                      checksNote.length < 20) ||
                    (vaccine_pcr.flow_has_vaccien &&
                      $v.$invalid &&
                      ((documentNotes && documentNotes.length < 20) ||
                        !documentNotes) &&
                      !isOptional &&
                      !vaccine_pcr.document) ||
                    (isOptional && !isVaccineRequired && $v.$invalid) ||
                    (showHostTab && !host && !isNoHostSelected) ||
                    $v.reason.$invalid
                  "
                  :style="props.fillButtonStyle"
                  @click.native="onSubmit()"
                >
                  <i
                    v-if="getLoadingStatus"
                    class="bx bx-hourglass bx-spin font-size-16 align-middle mr-2 wizard-submit-button"
                  ></i>
                  {{ buttonValue }}
                </wizard-button>
              </div>
            </div>
          </div>
        </form-wizard>

        <template
          v-if="
            getStatusForArea &&
            !getStatusForArea.signedOut &&
            !getLoader &&
            !isDefaultUser
          "
        >
          <form-wizard
            class="custom-form-wizard form"
            ref="wizard"
            color="#103F5E"
            step-size="xs"
            @on-change="onWizardTabIndexChange"
          >
            <!-- Content 1 -->
            <tab-content>
              <p class="note-style vp-mb-8">
                <span style="font-weight: 700">Note</span>: Adding notes is
                mandatory in case of any of the checks doesn't pass the site's
                policy (at least 20 characters).
              </p>
              <vp-textarea
                v-model="checksNote"
                rows="3"
                maxlength="255"
                label="Notes"
                width="415"
              />
            </tab-content>

            <!-- Content 2 (Reason tab) -->
            <tab-content v-if="showReasonTab">
              <div class="vp-ml-45 site-area-container">
                <p
                  class="vp-color-grey-5 vp-width-378 vp-mb-30 text-center vp-font-size-16 vp-ml-12"
                  style="font-family: lato"
                >
                  Please select the reason for signing out before the end time
                  from below.
                </p>

                <div>
                  <!-- start::reason search icon -->
                  <svg
                    data-v-360da7f5=""
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="search-svg"
                  >
                    <path
                      data-v-360da7f5=""
                      d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z"
                      fill="#787878"
                    />
                  </svg>
                  <!-- end::reason search icon -->

                  <!-- start::reason custom label -->
                  <span class="custom-label" v-if="$v.reason.$model"
                    >Reason</span
                  >
                  <!-- end::reason custom label -->

                  <!-- start::reason multiselect -->
                  <multiselect
                    class="reason-multiselect"
                    style="width: 415px; margin-right: 17px"
                    v-model="$v.reason.$model"
                    :options="attendanceModeReasons"
                    placeholder="Reason"
                    :show-labels="false"
                    label="name"
                    :allowEmpty="false"
                  />
                  <!-- end::reason multiselect -->
                </div>
              </div>
            </tab-content>

            <!-- Wizard footer -->
            <div slot="footer" slot-scope="props">
              <div style="position: relative; bottom: 0" class="mt-5">
                <div
                  class="wizard-footer-left"
                  :class="{ 'left-align': props.activeTabIndex > 0 }"
                  v-if="showReasonTab"
                >
                  <wizard-button
                    class="back-btn"
                    :disabled="props.activeTabIndex == 0"
                    @click.native="props.prevTab()"
                    >Back</wizard-button
                  >
                </div>

                <div
                  class="wizard-footer-right"
                  :class="{ 'right-align': props.activeTabIndex > 0 }"
                  v-if="showReasonTab"
                >
                  <wizard-button
                    class="next-btn"
                    :disabled="
                      props.isLastStep ||
                      ($v.reason.$invalid && props.activeTabIndex == 1)
                    "
                    @click.native="props.nextTab()"
                    >Next</wizard-button
                  >
                </div>

                <div
                  class="footer-submit-button"
                  :class="{ 'main-button-align': props.activeTabIndex > 0 }"
                >
                  <wizard-button
                    class="mb-4"
                    :disabled="
                      $v.reason.$invalid ||
                      getLoadingStatus ||
                      (getStatusesForArea &&
                        (getStatusesForArea.expected ||
                          getStatusesForArea.flow ||
                          getStatusesForArea.attendanceMode ||
                          getStatusesForArea.attendanceModeDuration) &&
                        !checksNote)
                    "
                    :style="props.fillButtonStyle"
                    @click.native="onSubmit()"
                  >
                    <i
                      v-if="getLoadingStatus"
                      class="bx bx-hourglass bx-spin font-size-16 align-middle mr-2 wizard-submit-button"
                    ></i>
                    SIGN OUT
                  </wizard-button>
                </div>
              </div>
            </div>
          </form-wizard>
        </template>
      </div>
    </div>
  </div>
</template>
<style lang="scss">
div#dashboardActionOne {
  div#dashboardActionOne___BV_modal_content_ {
    width: 491px !important;
    div#dashboardActionOne___BV_modal_body_ {
      .site-select,
      .area-select {
        .multiselect__spinner {
          z-index: 20 !important;
        }
        .multiselect__spinner::after,
        .multiselect__spinner::before {
          border-top-color: #103f5e;
        }
      }

      .reason-multiselect {
        .multiselect__content > li {
          border: 1px solid #70707010 !important;
        }
      }
      .site-area-container {
        .multiselect__tags {
          height: 55px !important;
          background: #f2f2f2 !important;
          border-radius: 4px !important;
          border: none !important;
          display: flex;
          align-items: center;
          white-space: nowrap;
          // margin-left: 30px;

          .multiselect__spinner {
            background: #f2f2f2 !important;
            margin-top: 10px;
            opacity: 1;
            color: black;
            z-index: 5;
          }
          .multiselect__single {
            background: #f2f2f2 !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700 !important;
            font-size: 16px !important;
            line-height: 17px !important;
            width: 120px !important;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87);
            margin-top: 20px;
            margin-left: 35px;
            opacity: 0.8;
            overflow: hidden;
            display: inline-block;
          }
          .multiselect__placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400 !important;
            font-size: 16px !important;
            line-height: 17px !important;
            margin-left: 30px;
            letter-spacing: 0.25px;
            opacity: 0.8;
            color: rgba(96, 96, 96, 0.87) !important;
          }
        }
        .invalid .multiselect__tags {
          border: 1px solid #f04124 !important;
        }
        .multiselect__input {
          background-color: #f2f2f2 !important;
          font-size: 16px !important;
          margin-left: 27px;
        }
        .search-svg {
          position: absolute;
          z-index: 55;
          margin: 20px 15px;
        }
        .custom-label {
          position: absolute;
          margin-left: 48px;
          margin-top: 9px;
          z-index: 2;
          color: #103f5e;
          font-size: 12px;
          opacity: 0.8;
          font-family: "Lato";
          font-weight: 700;
          font-style: normal;
          line-height: 17px;
          letter-spacing: 0.25px;
          opacity: 0.8;
        }
        .multiselect__content-wrapper {
          position: relative !important;
          margin-top: 5px !important;
          border-radius: 6px;
          box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
          border-bottom: none !important;
          border-left: none !important;
          border-right: none !important;
          max-height: 205px !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #787878 !important;
        }
        .multiselect__select {
          z-index: 10 !important;
        }
        .multiselect__content-wrapper::-webkit-scrollbar {
          width: 9px;
          height: 30px !important;
        }
        .multiselect__content-wrapper::-webkit-scrollbar-track {
          background: #c7c7c7;
          padding-top: 30px !important;
          border-radius: 8.5px;
          -webkit-box-shadow: #ffff;
          margin-top: 21px !important;
          margin-bottom: 13px !important;
        }
        .multiselect__content-wrapper::-webkit-scrollbar-thumb {
          background: #666666;
          border-radius: 8.5px;
        }
        .disabled-opacity {
          opacity: 0.4;
        }
      }
      padding: 0px !important;
      hr.question-divider {
        opacity: 0.08;
        background: #000000;
        margin-bottom: 19px;
        width: 405px;
        margin-left: -13px;
      }
      .b-slider-track,
      .b-slider-fill {
        width: 388px;
        background-image: linear-gradient(
          89.98deg,
          #ffb545 3.49%,
          #fd7430 43.24%,
          #fc3205 97.7%
        ) !important;
      }
      .main-button-align {
        margin-left: 37px;
      }
      .left-align {
        margin-left: 40px;
        // opacity: 0.08;
        // background: #000000;
        margin-bottom: 19px;
      }
      .right-align {
        margin-right: 30px;
      }
      div#complienceForm {
        margin-left: 38px;
        margin-right: 38px;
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

      label.custom-control-label {
        position: relative;
        padding-left: 20px;
        padding-top: 5px;
        font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        letter-spacing: 0.25px;
        color: rgba(96, 96, 96, 0.87);
        opacity: 0.8;
      }

      .empty-area-site {
        margin-bottom: 40px;
      }
      .custom-line-inside {
        height: 1px;
        margin-bottom: 26px;
        background: #000000;
        opacity: 0.08;
        margin-top: 26px;
        margin-right: 38px;
        margin-left: 38px;
      }
      .modal-header-group {
        width: 100%;
        text-align: center;
        margin: 33px auto 38px auto;
        span.top-header-title {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          text-align: center;
          color: #000000;
          margin-left: 50px;
        }
      }
      .sities-con {
        .host-search-name-input {
          .multiselect__single {
            margin-left: 40px;
            margin-top: 4px;
            width: 100% !important;
          }
          .multiselect__placeholder {
            margin-left: 40px;
          }
        }
      }

      .mt-1.compliance-wizred.header-border {
        margin-right: 38px;
        margin-left: 38px;
      }
      legend#__BVID__410__BV_label_,
      label.label-style,
      legend#__BVID__418__BV_label_ {
        margin-bottom: 25px;
      }
      .form-container {
        width: 90%;
        margin: auto;
      }
    }
  }
}
label.typo__label.form__label.vp-width-199.vp-ml-16.vp-mt-8 {
  color: var(--f-46-a-6-a, #f46a6a);
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 600 !important;
  line-height: normal !important;
  letter-spacing: 0.25px !important;
  width: 168px !important;
}
.host-text-header {
  width: 350px;
  margin: auto;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 155%;
  text-align: center;
  color: #939393;
  margin-bottom: 32px;
}

.host-note-no-users-available {
  margin-top: 8px;
  margin-left: 92px;
  color: var(--939393, #939393);
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 0.25px;
}

.host-error-no-users-available {
  width: 376px !important;
  margin-left: 58px;
  margin-top: 8px;
  color: var(--f-46-a-6-a, #f46a6a);
  text-align: center;
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 19px; /* 135.714% */
  letter-spacing: 0.25px;
}

.is-invalid {
  border: 1.5px solid #f46a6a !important;
  border-radius: 4px;
}

.host-search-name-input {
  width: 415px;
  height: 58px;
  background: #f2f2f2;
  border-radius: 4px;
  margin: auto;
  color: rgba(96, 96, 96, 0.87);
  .multiselect__input {
    background-color: #f2f2f2 !important;
    font-size: 16px !important;
  }
  .multiselect__single {
    width: 100% !important;
  }
  .multiselect__content-wrapper {
    position: relative !important;
    margin-top: 5px !important;
    border-radius: 6px;
    box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
    border-bottom: none !important;
    border-left: none !important;
    border-right: none !important;
    max-height: 200px !important;
    font-size: 16px !important;
    font-weight: 400 !important;
    color: #787878 !important;
  }
  .multiselect__content-wrapper::-webkit-scrollbar-thumb {
    background: #666666;
    border-radius: 8.5px;
  }
  .multiselect__content-wrapper::-webkit-scrollbar-track {
    background: #c7c7c7;
    padding-top: 30px !important;
    border-radius: 8.5px;
    -webkit-box-shadow: #ffff;
    margin-top: 21px !important;
    margin-bottom: 13px !important;
  }
  .multiselect__content-wrapper::-webkit-scrollbar {
    width: 9px;
    height: 10px !important;
  }
}

.host-search-name-input[type="text"] {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  letter-spacing: 0.25px;
  color: rgba(96, 96, 96, 0.87);
  opacity: 0.8;
}

.host-checkbox {
  position: relative;
  top: 28px;
  width: 220px;
  padding-bottom: 45px;
  margin: auto;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.25px;
  color: #666666;
  mix-blend-mode: normal;
  span {
    position: relative;
    bottom: 2px;
    right: 7px;
  }
}

// .header-border {

//   padding-top: 32px;
// }

// .b-slider-track,
// .b-slider-fill {
//   width: 388px;
//   background-image: linear-gradient(
//     89.98deg,
//     #ffb545 3.49%,
//     #fd7430 43.24%,
//     #fc3205 97.7%
//   ) !important;
// }
.custom-form-wizard {
  padding: 0;
  position: relative;
  // overflow-x:hidden;
  // height: 600px;
  .wizard-progress-with-circle {
    display: none;
  }

  .wizard-navigation {
    position: relative;
    bottom: 0;
    right: 10px;
  }

  .wizard-nav {
    flex-wrap: nowrap !important;
    position: absolute !important;
    left: 54%;
    transform: translate(-50%, -50%);
    bottom: -47px;
    margin-bottom: 0 !important;
    li {
      margin-right: 15px;
      margin-top: 0;
      .disabled > .wizard-icon-circle {
        background-color: rgba(0, 0, 0, 6%) !important;
      }
      a {
        .wizard-icon-circle {
          height: 7px;
          width: 7px;
          background-color: #103f5e !important;
          .wizard-icon-container {
            .wizard-icon {
              display: none !important;
            }
          }
          .wizard-icon {
            display: none !important;
          }
        }
      }
    }
  }
  .wizard-tab-content,
  .wizard-card-footer {
    padding: 0 !important;
  }
  .wizard-card-footer {
    .wizard-footer-left,
    .wizard-footer-right {
      transform: translate(-50%, -50%);
      // bottom: 65px;
      // background-color: red;
    }
    .wizard-footer-left {
      button {
        float: left;
        position: relative;
        top: -3px;
        left: 80px;
        background: none;
        border: none;
        padding: 0;
        font-family: "Lato";
        letter-spacing: 0.25px;
        line-height: 17px;
        font-weight: 700;
        font-size: 16px !important;
        color: rgba(96, 96, 96, 0.87);
        margin-bottom: 0;
        margin-right: 10px;
        min-width: 50px;
      }
    }
    .wizard-footer-right {
      position: absolute;
      right: 30px;
      top: -5px;
      button {
        background: none;
        border: none;
        padding: 0;
        font-family: "Lato";
        letter-spacing: 0.25px;
        line-height: 17px;
        font-weight: 700;
        font-size: 16px !important;
        color: rgba(96, 96, 96, 0.87);
        margin-bottom: 0;
        min-width: 50px;
      }
      // .wizard-btn {
      // display: none;
      // }
    }
  }
}
.wizard-btn.next-btn,
.wizard-btn.back-btn {
  color: #103f5e !important;
}
.wizard-btn.next-btn:disabled,
.wizard-btn.back-btn:disabled {
  color: #606060de !important;
}
.footer-submit-button {
  // margin-left: 38px;
  .wizard-btn {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;

    text-align: center;
    letter-spacing: 0.25px;

    color: rgba(255, 255, 255, 0.87);
    height: 44px !important;
    background: #103f5e !important;
    width: 415px !important;
    margin-left: -9px;
    border-radius: 22px !important;
    padding: 0 !important;
    margin-bottom: 38px;
  }
}

.sign-out-button {
  width: 415px;
  margin-top: 51px;
  margin-bottom: 38px;
  border-radius: 22px;
  background-color: #103f5e;
  font-weight: 700;
  font-size: 16px;
  line-height: 17px;
  color: #ffffff;
  height: 44px;
}
.sign-out-button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}
.spinner-border {
  color: #103f5e;
  width: 20px;
  height: 15px;
  margin-right: 15px;
  border-right-color: #d9d9d9;
}
.dashboard-action-wrapper {
  // .input-label {
  //   width: 300px;
  // }
  .input-wrapper {
    border-bottom: 0.5px solid #dddbda;
    // padding-bottom: 10%;
    padding-bottom: 30px;
    margin-top: 30px;
  }
  .title-text {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 19px;
    margin-bottom: 38px;
    margin-left: 10px;
    color: #939393;
  }
  @media only screen and (max-width: 700px) {
    font-size: 0.6rem !important;
  }

  .temperature-label {
    color: #939393;
    background-color: #f2f2f2;
    padding: 15px;
    border-radius: 7px;
    font-family: "Lato";
    font-style: normal;
    font-weight: 900;
    font-size: 20px;
    line-height: 46px;
    // width: 89px;
    height: 44px;
    display: flex;
    align-items: center;
    letter-spacing: 0.25px;
    margin-left: 29px !important;
    color: rgba(96, 96, 96, 0.87);

    opacity: 0.8;
  }
  .label-style {
    color: #939393;
    font-weight: 700;
    font-size: 16px;
    line-height: 19px;
    margin-left: 13px;
  }

  .header-title {
    color: #000000 !important;
    font-weight: 700;
    font-size: 17px;
    line-height: 20px;
  }

  .close-icon {
    position: absolute;
    top: 29px;
    right: 26px;
    color: #f46a6a;
    font-size: 1.7rem;
    cursor: pointer;
  }
  .note-style {
    font-weight: 400;
    font-size: 14px;
    line-height: 22.5px;
    letter-spacing: 0.25px;
    color: #939393;
    margin-top: 20px;
    margin-left: 15px;
  }

  .document-notes-container {
    border-top: 1px solid #dddbda;
    width: 415px;
    margin-left: 46px;
  }
  .document-note-style {
    font-weight: 400;
    font-size: 14px;
    line-height: 22.5px;
    letter-spacing: 0.25px;
    color: #939393;
    margin-top: 12px;
    margin-bottom: 7px;
    width: 380px;
    margin-left: 15px;
  }

  .textarea-style {
    background-color: #f2f2f2;
    border-radius: 4px;
    width: 415px;
    // margin-left :10px;
  }

  .cursor-stop {
    cursor: not-allowed;
  }
}

.hide-wizard-visibility {
  visibility: hidden;
  height: 0px;
  overflow-y: hidden;
}

.unique-wizard-spinner {
  top: 34px;
  left: 145px;
  width: 17.574px;
  height: 17.569px;
  font-size: 12px;
}

.message-wizard-spinner {
  margin-top: 85px;
  margin-left: 226px;
  width: 30px;
  height: 30px;
  font-size: 12px;
}

.modal-spinner {
  width: 30px;
  height: 30px;
  position: relative;
  left: 225px;
  margin-bottom: 60px;
  margin-top: 45px;
}

.checkInSpinnerDiv {
  height: 200px;
}
</style>

<!-- <style lang="scss">


.site-select,
.area-select {
  width: 48%;
}


.cursor-stop {
  cursor: not-allowed;
}
</style> -->
