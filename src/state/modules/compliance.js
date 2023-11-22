import complianceService from "@/services/compliance";
import router from "../../router/index";


const getDefaultState = () => {
  return {
    complianceList: [],
    complianceDetails: [],
    userCompliance: null,
    userOnlineCompliance: null,
    complianceUserDetails: [],
    loading: false,
    visitId: null,
    areaId: null,
    userId: null,
    userTypeId: null,
    entityId: null,
    complianceCreated: null,
    modalClosed: null,
  };
};

export const state = getDefaultState();

export const actions = {
  fetchComplianceList({ commit },) {
    commit("grid/setLoading", true, { root: true });
    return new Promise((resolve, reject) => {
      complianceService
        .getCompliance()
        .then((data) => {
          resolve(data);
          commit("setComplianceList", data.data);
          commit("grid/setLoading", false, { root: true });
        })
        .catch((err) => {
          reject(err);
          commit("grid/setLoading", false, { root: true });
        });
    });
  },
  complianceDetails({ commit }, id) {
    return new Promise((resolve, reject) => {
      complianceService
        .getComplianceDetails(id)
        .then((data) => {
          resolve(data);
          commit("setComplianceDetails", data.data);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  createCompliance({ commit }, payload) {
    commit("setLoading", true);
    return new Promise((resolve, reject) => {
      complianceService
        .createCompliance(payload)
        .then((data) => {
          resolve(data);
          this._vm.$toast.success("Compliance Added");
          router.push('/compliances');
          commit("setLoading", false);
        })
        .catch((err) => {
          reject(err);
          err.status != 401 && this._vm.$toast.error(err.data.message);
          commit("setLoading", false);
        });
    });
  },
  deleteCompliance({ commit, dispatch }, id) {
    commit("grid/setLoading", true, { root: true });
    return new Promise((resolve, reject) => {
      complianceService
        .deleteCompliance(id)
        .then((data) => {
          resolve(data);
          this._vm.$toast.success("Compliance Deleted");
          commit("grid/setLoading", false, { root: true });
          dispatch("fetchComplianceList");
        })
        .catch((err) => {
          reject(err);
          commit("grid/setLoading", false, { root: true });
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
  updateComplianceAction({ commit, dispatch }, params) {
    commit("setLoading", true);
    return new Promise((resolve) => {
      complianceService
        .updateCompliance(params)
        .then((data) => {
          resolve(data);
          this._vm.$toast.success("Compliance Updated");
          router.push('/compliances');
          commit("setLoading", false);
          dispatch("fetchComplianceList");
        })
        .catch((err) => {
          commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },

  selectComplianceCreated({ commit }, payload) {
    commit("setComplianceCreated", payload);
  },

  setModalClosed({ commit }, payload) {
    commit("setModalClosed", payload);
  },

  fetchUserCompliance({ commit }, params) {
    commit("setVisitId", params.visit_id);
    commit("setAreaId", params.area_id);
    commit("setUserId", params.user_id);
    commit("setEntityId", params.entity_id);
    commit("setUserTypeId", params.user_type_id);
    return new Promise((resolve) => {
      complianceService
        .getUserCompliance(params)
        .then((data) => {
          resolve(data);
          console.log('fetchUserCompliance', data);
          // this._vm.$toast.success("Compliance Updated");
          // router.push('/compliances');
          commit("setUserCompliance", data.data);
          commit("setLoading", false);
          // dispatch("fetchComplianceList");
        })
        .catch((err) => {
          // commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
  fetchUserOnlineCompliance({ commit }, id) {
    // commit("setUserCompliance", []);
    return new Promise((resolve) => {
      complianceService
        .getUserOnlineCompliance(id)
        .then((data) => {
          resolve(data);
          // console.log(data.data.data.compliances);
          commit("setUserCompliance", data.data.data.compliances);
          commit("setLoading", false);
          commit("setVisitId", data.data.data.data.visitId);
          commit("setAreaId", data.data.data.data.areaId);
          commit("setUserId", data.data.data.data.userId);
          commit("setEntityId", data.data.data.data.entityId);
          commit("setUserTypeId", data.data.data.data.usertypeId);
          if (data.data.data.data.visitMetadata.is_expired && JSON.parse(data.data.data.data.visitMetadata.is_expired)) {
            let msg = "Your compliance link has expired because ";
            if (data.data.data.data.visitMetadata.reason == "VISIT_REJECTED") msg += "your visit has not been approved. ";
            else if (data.data.data.data.visitMetadata.reason == "VISIT_DELETED") msg += "your visit has been deleted. ";
            else if (data.data.data.data.visitMetadata.reason == "VISIT_EXPIRED" || data.data.data.data.visitMetadata.reason == "SCAN_EXPIRED") msg += "you missed your appointment. ";
            else msg += "you have already arrived at the area. ";
            msg += "Please contact the system admin for further details."
            commit("preRegistration/setExpiryMsg", msg, { root: true });
            let link = "/link-expired";
            if (data.data.data.data.user && data.data.data.data.user.passportId) link += "?userHasPassport=true";
            router.push(link);
            // return;
          }
        })
        .catch((err) => {
          console.log(err);
          commit("preRegistration/setExpiryMsg", "Your compliance link has expired. Please contact the system admin for further details.", { root: true });
          router.push("/link-expired");
          // this._vm.$toast.error(err.data.data);
        });
    });
  },
  checkIfStandalone({ commit }, payload) {
    if (!payload.onlineCompliance) return true;
    return new Promise((resolve) => {
      complianceService
        .getUserOnlineCompliance(payload.id)
        .then((data) => {
          resolve(data);
          // console.log(data.data.data.data);
          if (data.data.data.data.visitMetadata.is_expired && JSON.parse(data.data.data.data.visitMetadata.is_expired)) {
            let msg = "Your compliance link has expired because ";
            if (data.data.data.data.visitMetadata.reason == "VISIT_REJECTED") msg += "your visit has not been approved. ";
            else if (data.data.data.data.visitMetadata.reason == "VISIT_DELETED") msg += "your visit has been deleted. ";
            else if (data.data.data.data.visitMetadata.reason == "VISIT_EXPIRED" || data.data.data.data.visitMetadata.reason == "SCAN_EXPIRED") msg += "you missed your appointment. ";
            else msg += "you have already arrived at the area. ";
            msg += "Please contact the system admin for further details."
            commit("preRegistration/setExpiryMsg", msg, { root: true });
            let link = "/link-expired";
            if (data.data.data.data.user && data.data.data.data.user.passportId) link += "?userHasPassport=true";
            router.push(link);
            // return;
          }
        })
        .catch(() => {
          commit("preRegistration/setExpiryMsg", "Your compliance link has expired. Please contact the system admin for further details.", { root: true });
          // let msg = "Standalone";
            // commit("preRegistration/setExpiryMsg", msg, { root: true });
            router.push("/link-expired");
          // this._vm.$toast.error(err.data.data);
        });
    });
  },

  fetchComplianceUserDetails({ commit }, params) {
    // commit("setVisitId", params.visit_id);
    // commit("setAreaId", params.area_id);
    // commit("setUserId", params.user_id);
    // commit("setEntityId", params.entity_id);
    // commit("setUserTypeId", params.user_type_id);
    console.log('paramssss', params);
    return new Promise((resolve) => {
      complianceService
        .getComplianceUserDetails(params)
        .then((data) => {
          resolve(data);
          console.log('fetchComplianceUserDetails', data);
          commit("setComplianceUserDetails", data.data);
          commit("setLoading", false);
        })
        .catch((err) => {
          // commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },

  checkUserCompliance({ commit }, params) {
    commit("setLoading", false);
    return new Promise((resolve) => {
      complianceService
        .getUserCompliance(params)
        .then((data) => {
          resolve(data);
        })
        .catch((err) => {
          // commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
  resendUserCompliance(undefined, params) {
    return new Promise((resolve) => {
      complianceService
        .resendCompliance(params)
        .then((data) => {
          resolve(data);
        })
        .catch((err) => {
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
  createUserCompliance({ state, commit }, params) {
    commit("setComplianceCreated", false);
    let obj = {};
    let formData = new FormData();
    if (params.vaccine) {
      formData.append("document[complianceId]", params.complianceId);
      formData.append("document[notes]", params.notes);
      formData.append("document[document_id]", params.document_id ? params.document_id : "");
      formData.append("isCompleted", params.isCompleted);
      formData.append("entityId", state.entityId);
      formData.append("userId", state.userId);
      formData.append("scan[areaId]", state.areaId);
      formData.append("scan[userTypeId]", state.userTypeId);
      formData.append("scan[visitId]", state.visitId);
      formData.append("document[fileAttach]", params.uploadedFile);
      // formData.append("document[data][document]",document.id) //#Removed from UI
      formData.append("document[data][entity_id]", state.entityId);
      // formData.append("document[data][input_type]",handleCovidType()) //input_type == ?
      // formData.append("document[data][row_data]",'') //#(Currently <scanned qr code>)Removed from UI
      formData.append("document[data][expiry_date]", params.data.expiry_date);
      formData.append("document[data][metadata][protocol]", params.data.metadata.protocol);
      formData.append("document[data][metadata][certificateModel][extraData]", params.data.metadata.certificateModel.extraData);
      formData.append("document[data][metadata][certificateModel][dateOfBirth]", params.data.metadata.certificateModel.dateOfBirth);
      formData.append("document[data][metadata][certificateModel][kid]", params.data.metadata.certificateModel.kid);
      formData.append("document[data][metadata][certificateModel][person][familyName]", params.data.metadata.certificateModel.person.familyName);
      formData.append("document[data][metadata][certificateModel][person][givenName]", params.data.metadata.certificateModel.person.givenName);
      formData.append("document[data][metadata][certificateModel][person][standardisedFamilyName]", params.data.metadata.certificateModel.person.standardisedFamilyName);
      formData.append("document[data][metadata][certificateModel][person][standardisedGivenName]", params.data.metadata.certificateModel.person.standardisedGivenName);
      formData.append("document[data][metadata][certificateModel][signature]", params.data.metadata.certificateModel.signature);
      formData.append("document[data][metadata][generalVerificationResult]", params.data.metadata.generalVerificationResult);
      formData.append("document[data][metadata][greenCertificatData][expirationTime]", params.data.metadata.greenCertificatData.expirationTime);
      formData.append("document[data][metadata][greenCertificatData][issuedAt]", params.data.metadata.greenCertificatData.issuedAt);
      formData.append("document[data][metadata][greenCertificatData][issuingCountry]", params.data.metadata.greenCertificatData.issuingCountry);
      formData.append("document[data][metadata][type]", params.data.metadata.type);
      formData.append("document[data][metadata][notes]", params.data.metadata.notes ? params.data.metadata.notes : "");
      formData.append("document[data][metadata][fileAttach]", params.uploadedFile);
      if (params.data.type == "covid_vaccine") {
        for (let i = 0; i < params.data.metadata.certificateModel.vaccinations.length; i++) {
          for (let key of Object.keys(params.data.metadata.certificateModel.vaccinations[i])) {
            formData.append(`document[data][metadata][certificateModel][vaccinations][${i}][${key}]`, params.data.metadata.certificateModel.vaccinations[i][key]);
          }
        }
      } else {
        for (let i = 0; i < params.data.metadata.certificateModel.tests.length; i++) {
          for (let key of Object.keys(params.data.metadata.certificateModel.tests[i])) {
            formData.append(`document[data][metadata][certificateModel][tests][${i}][${key}]`, params.data.metadata.certificateModel.tests[i][key]);
          }
        }
      }
      // formData.append("document[data][notes]",'')  //#Removed from UI
      formData.append("document[data][start_date]", params.data.start_date);
      formData.append("document[data][user_id]", params.data.user_id);
      formData.append("document[data][type]", params.data.type);
    }
    obj = params.vaccine ? formData
      // {
      //   document: {
      //     complianceId: params.complianceId,
      //     notes: params.notes,
      //     document_id: params.document_id,
      //     data: params.data,
      //   },
      //   entityId: state.entityId,
      //   userId: state.userId,
      //   isCompleted: params.isCompleted,
      //   isWrong: params.isWrong,
      //   scan: {
      //     visitId: state.visitId,
      //     areaId: state.areaId,
      //     userTypeId: state.userTypeId,
      //   },
      // } 
      : {
        compliances: [{
          answer: params.answer,
          complianceId: params.answer[0].complianceId,
          name: params.name
        }],
        entityId: state.entityId,
        userId: state.userId,
        isCompleted: params.isCompleted,
        isWrong: params.isWrong,
        scan: {
          visitId: state.visitId,
          areaId: state.areaId,
          userTypeId: state.userTypeId,
        }
      }
    return new Promise((resolve) => {
      complianceService
        .createUserCompliance(obj)
        .then((data) => {
          resolve(data);
          console.log('createUserCompliance', data);
          commit("setComplianceCreated", true);
          // this._vm.$toast.success("Compliance Updated");
          // router.push('/compliances');
          // commit("setUserCompliance", data.data);

          // dispatch("fetchComplianceList");
        })
        .catch((err) => {
          // commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
  createUserOnlineCompliance({ state, commit }, params) {
    commit("setComplianceCreated", false);
    let obj = {};
    let formData = new FormData();
    if (params.vaccine) {
      formData.append("document[complianceId]", params.complianceId);
      formData.append("document[notes]", params.notes);
      formData.append("document[document_id]", params.document_id ? params.document_id : "");
      formData.append("isCompleted", params.isCompleted);
      formData.append("entityId", state.entityId);
      formData.append("userId", state.userId);
      formData.append("scan[areaId]", state.areaId);
      formData.append("scan[userTypeId]", state.userTypeId);
      formData.append("scan[visitId]", state.visitId);
      formData.append("document[fileAttach]", params.uploadedFile);
      // formData.append("document[data][document]",document.id) //#Removed from UI
      formData.append("document[data][entity_id]", state.entityId);
      // formData.append("document[data][input_type]",handleCovidType()) //input_type == ?
      // formData.append("document[data][row_data]",'') //#(Currently <scanned qr code>)Removed from UI
      formData.append("document[data][expiry_date]", params.data.expiry_date);
      formData.append("document[data][metadata][protocol]", params.data.metadata.protocol);
      formData.append("document[data][metadata][certificateModel][extraData]", params.data.metadata.certificateModel.extraData);
      formData.append("document[data][metadata][certificateModel][dateOfBirth]", params.data.metadata.certificateModel.dateOfBirth);
      formData.append("document[data][metadata][certificateModel][kid]", params.data.metadata.certificateModel.kid);
      formData.append("document[data][metadata][certificateModel][person][familyName]", params.data.metadata.certificateModel.person.familyName);
      formData.append("document[data][metadata][certificateModel][person][givenName]", params.data.metadata.certificateModel.person.givenName);
      formData.append("document[data][metadata][certificateModel][person][standardisedFamilyName]", params.data.metadata.certificateModel.person.standardisedFamilyName);
      formData.append("document[data][metadata][certificateModel][person][standardisedGivenName]", params.data.metadata.certificateModel.person.standardisedGivenName);
      formData.append("document[data][metadata][certificateModel][signature]", params.data.metadata.certificateModel.signature);
      formData.append("document[data][metadata][generalVerificationResult]", params.data.metadata.generalVerificationResult);
      formData.append("document[data][metadata][greenCertificatData][expirationTime]", params.data.metadata.greenCertificatData.expirationTime);
      formData.append("document[data][metadata][greenCertificatData][issuedAt]", params.data.metadata.greenCertificatData.issuedAt);
      formData.append("document[data][metadata][greenCertificatData][issuingCountry]", params.data.metadata.greenCertificatData.issuingCountry);
      formData.append("document[data][metadata][type]", params.data.metadata.type);
      formData.append("document[data][metadata][notes]", params.data.metadata.notes ? params.data.metadata.notes : "");
      formData.append("document[data][metadata][fileAttach]", params.uploadedFile);
      if (params.data.type == "covid_vaccine") {
        for (let i = 0; i < params.data.metadata.certificateModel.vaccinations.length; i++) {
          for (let key of Object.keys(params.data.metadata.certificateModel.vaccinations[i])) {
            formData.append(`document[data][metadata][certificateModel][vaccinations][${i}][${key}]`, params.data.metadata.certificateModel.vaccinations[i][key]);
          }
        }
      } else {
        for (let i = 0; i < params.data.metadata.certificateModel.tests.length; i++) {
          for (let key of Object.keys(params.data.metadata.certificateModel.tests[i])) {
            formData.append(`document[data][metadata][certificateModel][tests][${i}][${key}]`, params.data.metadata.certificateModel.tests[i][key]);
          }
        }
      }
      // formData.append("document[data][notes]",'')  //#Removed from UI
      formData.append("document[data][start_date]", params.data.start_date);
      formData.append("document[data][user_id]", params.data.user_id);
      formData.append("document[data][type]", params.data.type);
    }
    obj = params.vaccine ? formData
      // {
      //   document: {
      //     complianceId: params.complianceId,
      //     notes: params.notes,
      //     document_id: params.document_id,
      //     data: params.data,
      //   },
      //   entityId: state.entityId,
      //   userId: state.userId,
      //   isCompleted: params.isCompleted,
      //   isWrong: params.isWrong,
      //   scan: {
      //     visitId: state.visitId,
      //     areaId: state.areaId,
      //     userTypeId: state.userTypeId,
      //   },
      // }
      : {
        compliances: [{
          answer: params.answer,
          complianceId: params.answer[0].complianceId,
          name: params.name
        }],
        entityId: state.entityId,
        userId: state.userId,
        isCompleted: params.isCompleted,
        isWrong: params.isWrong,
        scan: {
          visitId: state.visitId,
          areaId: state.areaId,
          userTypeId: state.userTypeId,
        }
      }
    return new Promise((resolve) => {
      complianceService
        .createUserOnlineCompliance(obj)
        .then((data) => {
          resolve(data);
          console.log('createUserOnlineCompliance', data);
          commit("setComplianceCreated", true);
          // this._vm.$toast.success("Compliance Updated");
          // router.push('/compliances');
          // commit("setUserCompliance", data.data);

          // dispatch("fetchComplianceList");
        })
        .catch((err) => {
          // commit("setLoading", false);
          err.status != 401 && this._vm.$toast.error(err.data.message);
        });
    });
  },
};

export const mutations = {
  resetComplianceState(state) {
    // Merge rather than replace so we don't lose observers
    Object.assign(state, getDefaultState())
  },
  setComplianceList(state, payload) {
    state.complianceList = payload;
  },
  setComplianceDetails(state, payload) {
    state.complianceDetails = payload;
  },
  setLoading(state, payload) {
    state.loading = payload;
  },

  setUserCompliance(state, payload) {
    state.userCompliance = payload;
  },

  setComplianceUserDetails(state, payload) {
    state.complianceUserDetails = payload;
  },

  setVisitId(state, payload) {
    state.visitId = payload;
  },

  setAreaId(state, payload) {
    state.areaId = payload;
  },

  setUserId(state, payload) {
    state.userId = payload;
  },

  setUserTypeId(state, payload) {
    state.userTypeId = payload;
  },

  setEntityId(state, payload) {
    state.entityId = payload;
  },

  setComplianceCreated(state, payload) {
    state.complianceCreated = payload;
  },

  setModalClosed(state, payload) {
    state.modalClosed = payload;
  },
};

export const getters = {
  getComplianceList(state) {
    return state.complianceList;
  },
  getComplianceDetails(state) {
    return state.complianceDetails;
  },
  getLoading(state) {
    return state.loading;
  },

  getUserCompliance(state) {
    return state.userCompliance;
  },

  getComplianceUserDetails(state) {
    return state.complianceUserDetails;
  },

  getVisitId(state) {
    return state.visitId;
  },

  getAreaId(state) {
    return state.areaId;
  },

  getUserId(state) {
    return state.userId;
  },

  getUserTypeId(state) {
    return state.userTypeId;
  },

  getEntityId(state) {
    return state.entityId;
  },

  getComplianceCreated(state) {
    return state.complianceCreated;
  },

  getModalClosed(state) {
    return state.modalClosed;
  },
};
