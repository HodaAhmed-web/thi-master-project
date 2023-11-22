import axios from "axios";
import Api from "./Api";
import store from "../state/store";

export default {
  checkSubdomain(subdomain) {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    return axios.get(
      `${process.env.VUE_APP_BASE_URL}/api/check_subdomain?subdomain=${subdomain}`,
      [],
      {
        headers: headers,
      }
    );
  },
  createEntity(params) {
    return Api().post("/entity ", params);
  },
  updateEntity(params) {
    return Api().post(`/entity/${params.id}`, params.params);
  },
  getEntities() {
    return Api().get(`/users_entities/${store.getters["authfack/userDetails"].user_id}`);
  },
  getEntityById() {
    return Api().get(`/get-entity/${store.getters["authfack/currentEntity"].id}`);
  },
  checkEntitySubdomain(subdomain) {
    return Api().get(`/check_subdomain?subdomain=${subdomain}`);
  },
  createClientToken() {
    return Api().post("/client_token", { entity_id: store.getters["authfack/currentEntity"].id });
  },
  deleteClientToken() {
    return Api().delete("/client_token", { params: { entity_id: store.getters["authfack/currentEntity"].id } });
  }
};
