import Api from "./Api";
import store from "../state/store";

export default {
    getEntityAreas() {
        return Api().get(`/areas/filter/${store.getters["authfack/currentEntity"].id}`);
    },
};