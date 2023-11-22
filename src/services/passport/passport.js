import Api from "./passportAPI";

export default {
  checkPassportStatus(params) {
    return Api().post("/check-activation-status", params);
  },
  reactivePassportAccount(params) {
    return Api().post("/reactivate-passport-account", params);
  },
  generatePassportToken(id) {
    return Api().post(`/generate-token-by-id`,id);
  },
  acceptDashboardInvitation(payload){
    return Api().post("/accept-invitation-from-cloud", payload);
  },
  rejectDashboardInvitation(payload){
    return Api().post("/reject-invitation-from-cloud", payload);
  },
};
