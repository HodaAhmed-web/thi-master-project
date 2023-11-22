<template>
  <div v-if="siteDetails">
    <p class="signedin-modal-header">
      User
      {{
        siteDetails && siteDetails.areaMode == "checked in"
          ? "Checked in"
          : "Signed in"
      }}
    </p>
    <p class="signedin-modal-body">
      {{ user_name }} has
      {{
        siteDetails.areaMode == "checked in" ? "checked into" : "signed in"
      }}
      “{{ siteDetails.siteName }} - {{ siteDetails.areaName }}” at
      {{ formattedVisitDate }}.
    </p>

    <hr class="btn-divider" />

    <button
      @click="onCheckedInConfirm(), $bvModal.hide('dashboardActionOne')"
      class="signedin-confirm-btn"
    >
      Okay
    </button>
  </div>
</template>

<script>
import moment from "moment";

export default {
  props: ["user_name", "siteDetails"],
  data() {
    return {
      formattedVisitDate: null,
    };
  },
  beforeMount() {
    this.formattedVisitDate = moment.utc(this.siteDetails.checkInTime)
    this.formattedVisitDate = moment(this.formattedVisitDate).local().format("DD/MM/YYYY - hh:mm A");
  },
  methods: {
    onCheckedInConfirm() {
      this.$emit("refreshGrid");
    },
  },
};
</script>

<style lang="scss" scoped>
.signedin-modal-header {
  margin-top: 50px;
  font-family: "Lato";
  font-size: 17px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0em;
  margin-left: 30px;
}
.signedin-modal-body {
  font-family: Lato;
  font-size: 20px;
  font-weight: 400;
  line-height: 35px;
  letter-spacing: 0em;
  text-align: center;
  color: #787878;
  margin-left: 30px;
  margin-top: 20px;
  padding-right: 45px;
  overflow: hidden;
}
.signedin-confirm-btn {
  height: 33px;
  width: 111px;
  border-radius: 20px;
  margin-top: 30px;
  margin-bottom: 15px;
  margin-left: 200px;
  color: #ffffff;
  background: #103f5e;
  font-family: "Lato";
  font-size: 16px;
  font-weight: 400;
  line-height: 19px;
  letter-spacing: 0em;
  text-align: center;
}
.btn-divider {
  color: #707070;
  width: 340px;
  margin: 35px auto 0px auto;
}
</style>
